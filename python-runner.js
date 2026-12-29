/* Browser execution via Pyodide, in a disposable module worker. */
function pythonWorkerMain() {
  const CDN = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
  let runtime, busy=false, activeId=null, outputCount=0, truncated=false;
  function emit(type, value) {self.postMessage({id:activeId,type,value})}
  function write(channel, text){
    if(outputCount>=65000){if(!truncated){truncated=true;emit("stdout","[Output truncated after 65,000 characters]");}return;}
    const chunk=String(text).slice(0,65000-outputCount);
    outputCount+=chunk.length; emit(channel,chunk);
  }
  async function getRuntime(){
    if(!runtime){
      emit("status","Downloading Python runtime. First use may take a minute…");
      const mod=await import(CDN+"pyodide.mjs");
      runtime=await mod.loadPyodide({indexURL:CDN});
    }
    return runtime;
  }
  self.onmessage=async event=>{
    if(busy||event.data?.type!=="run")return;
    busy=true;activeId=event.data.id;outputCount=0;truncated=false;
    const code=String(event.data.code||""), supplied=String(event.data.stdin||""), lines=supplied?supplied.split(/\r?\n/):[];
    let py, globals;
    try{
      py=await getRuntime();
      py.setStdout({batched:s=>write("stdout",s)});
      py.setStderr({batched:s=>write("stderr",s)});
      py.setStdin({stdin:()=>lines.length?lines.shift()+"\n":null,autoEOF:false});
      emit("status","Checking imports and loading required Python packages…");
      // Built-in, wheel-backed scientific Python packages are lazily fetched.
      await py.loadPackagesFromImports(code,{messageCallback:s=>emit("status",s),errorCallback:s=>write("stderr",s+"\n")});
      const usesPlot=/\bmatplotlib\b/.test(code)||/\bplt\b/.test(code);
      if(usesPlot){
        await py.loadPackage("matplotlib");
        py.runPython("import matplotlib; matplotlib.use('Agg', force=True)\nimport matplotlib.pyplot as _lab_plt\n_lab_plt.close('all')\n_lab_plt.show = lambda *a, **k: None");
      }else{
        py.runPython("import sys\nif 'matplotlib.pyplot' in sys.modules: sys.modules['matplotlib.pyplot'].close('all')");
      }
      // Isolated Python namespace for each execution; package cache persists.
      const dict=py.globals.get("dict");
      globals=dict();dict.destroy();
      globals.set("__name__","__main__");
      emit("status","Running Python…");
      const result=await py.runPythonAsync(code,{globals});
      if(result!==undefined&&result!==null){
        if(typeof result==="object"&&typeof result.toString==="function"){write("stdout",result.toString()+"\n");if(typeof result.destroy==="function")result.destroy()}
        else write("stdout",String(result)+"\n");
      }
      if(usesPlot){
        emit("status","Rendering chart output…");
        const images=py.runPython(`
import io as _lab_io, base64 as _lab_b64
import matplotlib.pyplot as _lab_plt
_lab_figures=[]
for _lab_num in _lab_plt.get_fignums()[:6]:
    _lab_fig=_lab_plt.figure(_lab_num)
    _lab_buf=_lab_io.BytesIO()
    _lab_fig.savefig(_lab_buf, format="png", dpi=105, bbox_inches="tight")
    _lab_figures.append(_lab_b64.b64encode(_lab_buf.getvalue()).decode("ascii"))
_lab_plt.close("all")
_lab_figures
`);
        const rendered=images.toJs();images.destroy();
        for(const png of rendered)if(png.length<=5000000)emit("plot",png);else emit("stderr","Chart skipped: rendered image is too large.");
      }
      emit("done","Completed");
    }catch(err){
      const msg=String(err?.message||err);
      emit("error",msg.includes("Failed to fetch")||msg.includes("network")||msg.includes("dynamically imported module")?"The Python runtime or a package could not download. Check your connection and whether cdn.jsdelivr.net is allowed, then retry.\n"+msg:msg);
    }finally{
      if(globals)globals.destroy();
      busy=false;activeId=null;
    }
  };
}
const PYTHON_ALTERNATIVES={
14:{
 title:"Manual gradient descent (NumPy)",description:"Same linear model and mean-square loss as the PyTorch exercise. Calculate the gradients explicitly to understand what autograd does.",
 code:`import numpy as np
x = np.array([1., 2., 3., 4.])
y = 2*x + 1
w, b = .2, .3
lr = .02
for epoch in range(500):
    error = w*x + b - y
    loss = np.mean(error**2)
    dw = 2*np.mean(error*x)
    db = 2*np.mean(error)
    w -= lr*dw
    b -= lr*db
    if epoch % 100 == 0:
        print("Epoch", epoch, "loss", round(loss, 4))
print("Weight", round(w, 4), "bias", round(b, 4))
print("Prediction for x=5:", round(w*5+b, 4))`,
 challenge:"Try lr = 0.5 for 20 epochs, observe loss, then restore 0.02. Why can a very large step make optimization unstable?",hint:"The derivatives of the mean squared error with respect to the weight and bias are dw and db. A large learning rate can overshoot the minimum.",solution:"At 0.02 the loss falls and w, b approach 2 and 1. At 0.5 the loss grows rapidly. Reduce the learning rate."
},
15:{
 title:"Neural-network classifier (scikit-learn)",description:"Train a small multilayer perceptron on two moons and compare training with validation accuracy. This demonstrates neural-network capacity and L2 regularization; the PyTorch implementation remains available.",
 code:`from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
X, y = make_moons(n_samples=500, noise=.2, random_state=1)
X_train, X_val, y_train, y_val = train_test_split(
    X, y, stratify=y, random_state=1)
for width in [16, 64]:
    net = MLPClassifier(hidden_layer_sizes=(width,),
        activation="relu", alpha=.001, max_iter=400,
        learning_rate_init=.01, random_state=1)
    net.fit(X_train, y_train)
    print("Hidden width:", width)
    print("Training accuracy:", round(net.score(X_train, y_train), 3))
    print("Validation accuracy:", round(net.score(X_val, y_val), 3))
    print("Final training loss:", round(net.loss_, 4))`,
 challenge:"Increase noise to 0.35; compare model widths and change alpha to .1. What happens to the training-validation gap?",hint:"Choose the architecture using validation performance, not training accuracy alone.",solution:"Higher noise can reduce validation accuracy. Increasing alpha applies stronger L2 regularization. Compare both scores under the same split; exact results may vary."
},
16:{
 title:"Convolution, pooling & digit recognition (NumPy / scikit-learn)",description:"Use two fixed edge filters and max pooling as visual feature extractors, then train a classifier. This demonstrates convolution and pooling; unlike a CNN, these filters are hand-designed rather than learned.",
 code:`import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
digits = load_digits()
images = digits.images / 16.0
# Two 3x3 directional edge filters
filters = np.array([[[1,0,-1],[2,0,-2],[1,0,-1]],
                    [[1,2,1],[0,0,0],[-1,-2,-1]]])
padded = np.pad(images, ((0,0),(1,1),(1,1)))
windows = np.lib.stride_tricks.sliding_window_view(
    padded, (3,3), axis=(1,2))
features = np.einsum("nhwij,fij->nfhw", windows, filters)
features = np.abs(features)
pool = 2
pooled = features.reshape(-1,2,8//pool,pool,8//pool,pool).max(axis=(3,5))
X = pooled.reshape(len(images), -1)
a,b,c,d = train_test_split(X,digits.target,stratify=digits.target,random_state=42)
model = LogisticRegression(max_iter=500).fit(a,c)
print("Input shape:", images.shape)
print("Convolution shape:", features.shape)
print("Pooled shape:", pooled.shape)
print("Held-out accuracy:", round(model.score(b,d), 3))`,
 challenge:"Change pool = 2 to pool = 4. How many features remain per image? Compare the two validation accuracies.",hint:"Two feature maps become 2×2 after pooling with size 4, reducing the input to 8 features.",solution:"The pooled shape is (1797, 2, 2, 2), or 8 features per image. Stronger pooling discards spatial detail, so compare measured accuracy."
},
23:{
 title:"Prediction API contract (simulated locally)",description:"Practice validating an API request and producing a structured response in Python. This runs the model logic directly, not an HTTP server. Use the full FastAPI example externally to test an actual endpoint.",
 code:`import json
def predict(payload):
    area = payload.get("area")
    if (isinstance(area, bool) or
        not isinstance(area, (int, float)) or
        not 0 < area <= 20000):
        return 422, {"error": "area must be a number from 0 to 20000"}
    return 200, {"price_lakh": .04*area + 10,
                 "version": "demo-v1"}
for request in [{"area": 1000}, {"area": -1}, {},
                {"area": "large"}, {"area": 20000}]:
    status, response = predict(request)
    print("Request:", json.dumps(request))
    print("Status:", status, "Response:", json.dumps(response))
    print()`,
 challenge:"Add tests for 0, a value over 20,000, and a boolean. Verify the response status, price, and model version.",hint:"A valid numeric area must be strictly greater than zero and at most 20,000; booleans should not count as numeric area.",solution:"0, 20,001 and True all return 422. A valid area of 1,000 returns 200 with price_lakh=50 and version=demo-v1."
}
};
let pyWorker=null,pyWorkerUrl=null,pyRunSeq=0,pyActive=null,pyTimer=null;
function stopPython(reason="Execution stopped. Python will restart on the next run."){
  if(pyWorker)pyWorker.terminate();
  pyWorker=null;
  if(pyWorkerUrl)URL.revokeObjectURL(pyWorkerUrl);
  pyWorkerUrl=null;
  if(pyTimer)clearTimeout(pyTimer);
  pyTimer=null;
  if(pyActive){
    let a=pyActive;pyActive=null;
    if(a.root.isConnected){a.status.textContent=reason;a.status.dataset.state="stopped";a.run.disabled=false;a.stop.disabled=true}
  }
}
function ensurePythonWorker(){
  if(pyWorker)return;
  const source="("+pythonWorkerMain.toString()+")();";
  pyWorkerUrl=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));
  pyWorker=new Worker(pyWorkerUrl,{type:"module"});
  pyWorker.onmessage=({data:m})=>{
    const a=pyActive;if(!a||m.id!==a.id)return;
    if(!a.root.isConnected){stopPython();return}
    if(m.type==="status"){a.status.textContent=m.value;return}
    if(m.type==="stdout"||m.type==="stderr"){
      a.output.textContent+=m.value;
      a.output.scrollTop=a.output.scrollHeight;return;
    }
    if(m.type==="plot"){
      if(typeof m.value!=="string"||!/^[a-zA-Z0-9+/=]+$/.test(m.value)||m.value.length>5000000)return;
      const image=document.createElement("img");image.alt="Matplotlib chart from your Python execution";image.src="data:image/png;base64,"+m.value;a.plots.append(image);return;
    }
    if(m.type==="done"||m.type==="error"){
      if(m.type==="error"){a.output.textContent+=(a.output.textContent?"\n\n":"")+m.value;a.status.textContent="Python error — inspect the traceback and try again.";a.status.dataset.state="error"}
      else{if(!a.output.textContent&&!a.plots.children.length)a.output.textContent="Code executed successfully (no printed output).";a.status.textContent="Completed · "+((performance.now()-a.started)/1000).toFixed(1)+" s";a.status.dataset.state="success"}
      a.run.disabled=false;a.stop.disabled=true;clearTimeout(pyTimer);pyTimer=null;pyActive=null;
    }
  };
  pyWorker.onerror=e=>{let a=pyActive;if(a){a.output.textContent+="\nPython worker could not start. Check your connection and browser console, then retry.";stopPython("Runtime failed to initialize.")}};
}
function attachPython(root,codeEditor){
  const run=root.querySelector("#run-python"),stop=root.querySelector("#stop-python"),
    clear=root.querySelector("#clear-output"),output=root.querySelector("#python-output"),
    plots=root.querySelector("#python-plots"),status=root.querySelector("#runtime-status"),stdin=root.querySelector("#python-stdin");
  run.onclick=()=>{
    if(pyActive)stopPython();
    try{ensurePythonWorker()}catch(e){status.textContent="This browser cannot start a Python Worker. Open the hosted page in a modern browser.";status.dataset.state="error";return}
    const id=++pyRunSeq;output.textContent="";plots.replaceChildren();status.dataset.state="running";status.textContent="Starting Python…";run.disabled=true;stop.disabled=false;
    pyActive={id,root,output,plots,status,run,stop,started:performance.now()};
    pyWorker.postMessage({type:"run",id,code:codeEditor.value,stdin:stdin.value});
    pyTimer=setTimeout(()=>stopPython("Execution timed out after 3 minutes. Try a smaller dataset or run again."),180000);
  };
  stop.onclick=()=>stopPython();clear.onclick=()=>{output.textContent="";plots.replaceChildren()};
  codeEditor.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();if(!run.disabled)run.click()}});
}
