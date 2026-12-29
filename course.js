/* Original course content — AI Lab Academy */
const PHASES = [
["Foundations","01","Discover the world of AI",1,1],
["Python & data","02","Become fluent in the language of AI",2,4],
["Mathematical intuition","03","Build mathematical confidence",5,6],
["Machine learning","04","Train models that learn patterns",7,10],
["ML engineering","05","Measure, improve and validate models",11,12],
["Deep learning","06","Unlock neural networks",13,15],
["Vision & language","07","Teach computers to see and read",16,17],
["Generative AI","08","Build with language models",18,20],
["Agentic AI","09","Create reliable tool-using systems",21,22],
["Deployment & capstone","10","Ship a real AI product",23,24]
];
const C = (title, goal, analogy, concepts, example, lab, code, challenge, hint, solution, quiz, project, video) => ({title,goal,analogy,concepts,example,lab,code,challenge,hint,solution,quiz,project,video});
const Q = (q, options, a, why) => ({q,options,a,why});
const COURSE = [
C("What is artificial intelligence?", "Distinguish AI, classical ML, deep learning and generative AI; identify suitable problems.",
"Imagine an apprentice learning to recognize ripe mangoes. A rule book tells them what to do; examples help them discover the pattern; a generative model can create a new description.",
[["AI is a broad goal","AI systems perform tasks associated with intelligence: planning, recognition, language and decision-making. A hand-written game pathfinding algorithm can be AI without machine learning."],["ML learns from examples","Instead of writing every rule, provide historical inputs (features) and desired outputs (labels) to a learning algorithm. It adjusts a model to reduce mistakes. It then predicts on new data."],["The three learning styles","Supervised learning uses labels (spam or not). Unsupervised learning finds structure without labels (customer segments). Reinforcement learning uses rewards from interactions (game strategy). Generative AI learns patterns that can produce new text, images or other content."],["Where AI fails","Training examples are never the entire world. Data can be biased, labels wrong, and confident outputs incorrect. Always check the system against representative tests and human needs."]],
["Spam detection","A rule flags messages containing 'prize'. But 'your prize is ready' can be legitimate, and scams can avoid the word. A trained classifier may learn from several words and patterns instead. An AI chatbot generates text; it is a different task from choosing a class."],
"spam",`messages = ["win prize", "team meeting", "free prize", "invoice due"]
labels = [1, 0, 1, 0]  # 1 = spam
# A baseline rule, not a trained model
def predict(message):
    return int("prize" in message.lower())
predictions = [predict(m) for m in messages]
correct = sum(p == y for p, y in zip(predictions, labels))
print("Accuracy:", correct / len(labels))
print("New message:", predict("Free holiday"))`,
"Add 'prize ceremony' with label 0. What happens to accuracy? Explain one limitation of the rule.","The rule predicts 1 if 'prize' appears, even if the message is legitimate.","The original four are correct; the added example is wrong, so 4/5 = 80%. It cannot infer context.",
[Q("Which system learns from labeled examples?",["A fixed if/else rule","A supervised classifier","A hand-written timer"],1,"The classifier estimates parameters using examples and labels."),Q("Grouping players by behavior without labels is…",["Supervised learning","Reinforcement learning","Unsupervised learning"],2,"Clustering discovers structure without target labels."),Q("Does a confident chatbot answer guarantee truth?",["Yes","No","Only if it is long"],1,"Confidence and fluent language do not imply factual correctness.")],
"Make a table of five AI use cases (maps, spam, a city-runner game, camera, chatbot). Identify input, output, learning type and one failure risk.",null),
C("Python: your first programs","Understand variables, numbers, strings, booleans, lists and conditions.",
"A variable is a labeled box; a list is a numbered shelf; an if statement is a decision gate.",
[["Values and types","Python stores integers, floating-point values, strings and booleans. x = 10 assigns a value. print(x) displays it. Type errors often mean incompatible data, such as adding a string to an integer."],["Lists and indexing","A list holds ordered items. Index 0 is the first item. len gives length, append adds a value, and sum aggregates numeric lists. Keep one meaning and unit per list."],["Conditions","if, elif and else execute a branch when a Boolean condition is true. Indentation defines the block. Use == for equality and = for assignment."],["Debugging habit","Read the final line of a traceback, inspect inputs, reproduce the smallest failing example and test boundaries. This is more valuable than memorizing syntax."]],
["Game score","Coins are integers, time is a float and a player name is a string. If score >= 100, label the level 'Advanced'; otherwise 'Starter'. A reliable condition has a defined boundary."],
"score",`name = "Learner"
coins = [12, 25, 18]
bonus = 10
score = sum(coins) + bonus
if score >= 60:
    level = "Advanced"
else:
    level = "Starter"
print(f"{name}: {score} points — {level}")`,
"Change the bonus until the score is exactly 60. Which branch fires?","sum(coins) is 55. Equality is included in >=.","bonus = 5; score = 60; level = 'Advanced'.",
[Q("What is the index of the first item?",["1","0","-1"],1,"Python lists are zero-indexed."),Q("What does == do?",["Assignment","Division","Equality comparison"],2,"It returns True or False."),Q("What is len([2, 5, 8])?",["3","15","8"],0,"len counts list items.")],
"Create a score calculator for five a city-runner game sessions, including a bonus and a rank.",["Python for beginners · freeCodeCamp","https://www.youtube.com/watch?v=rfscVS0vtbw"]),
C("Python: functions, loops & files","Write reusable functions, iterate over records, catch errors and save CSV data.",
"A function is a reusable kitchen recipe. A loop repeats it for each order. An exception is a signal that an order cannot be processed normally.",
[["Loops","for item in items runs the block for each element. range(3) yields 0, 1, 2. A while-loop repeats while a condition is true; ensure the condition eventually changes."],["Functions","def name(parameters): defines a reusable computation. return gives a result to the caller, unlike print which displays output. Write functions with explicit inputs and limited side effects."],["Dictionaries","A dictionary maps unique keys to values. Records like {'score': 120, 'device': 'phone'} keep fields named. Access score with row['score']; get can supply a default."],["Files and errors","Use with open(...) so the file closes. CSV has rows and columns. catch specific exceptions with try/except, not a blanket ignore. Validate input before analysis."]],
["Reusable metric","A game developer wants average coins per session. A function can calculate this for any list, with a special response to an empty list instead of dividing by zero."],
"score",`import csv
def average(values):
    return sum(values) / len(values) if values else 0
sessions = [{"coins": 15}, {"coins": 25}, {"coins": 20}]
scores = [s["coins"] for s in sessions]
print(average(scores))
with open("sessions.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["coins"])
    writer.writeheader()
    writer.writerows(sessions)`,
"Modify average to return None for an empty input and test [10, 20] and [].","Check if not values before dividing.","def average(values):\n    return sum(values) / len(values) if values else None\n# Results: 15.0, None",
[Q("What does return do?",["Prints text only","Passes a value back to the caller","Creates a file"],1,"The caller can use the returned value."),Q("range(4) produces…",["1,2,3,4","0,1,2,3,4","0,1,2,3"],2,"The stop value is excluded."),Q("A dictionary is best for…",["Named fields","Only sorted numbers","Images only"],0,"Keys label associated values.")],
"Build a CSV logger with session ID, score, duration and device. Calculate averages for any number of sessions.",["Python for beginners · functions and files","https://www.youtube.com/watch?v=rfscVS0vtbw&t=5055s"]),
C("NumPy, Pandas & data visualization","Inspect, clean, summarize and visualize structured data.",
"Imagine a spreadsheet with thousands of player sessions. Pandas is a programmable spreadsheet; NumPy lets you calculate entire arrays at once.",
[["NumPy arrays","Arrays store same-type data and support vectorized arithmetic. arr * 2 multiplies each number, unlike list * 2 which repeats a list. Shape tells you rows and columns."],["DataFrames","A DataFrame has named columns and rows. df.head() previews; df.info() reveals types and missingness; df.describe() summarizes numeric columns. Select a column with df['coins']."],["Cleaning","Missing does not mean zero. Investigate why values are absent. For numeric features use justified imputation or drop rows when appropriate; split data before fitting any preprocessing for a model."],["Visualization","Use histograms for distributions, scatter plots for relationships, and bar charts for categories. Label axes and units. Never interpret correlation as causation without stronger evidence."]],
["Session analytics","If player run times are [12, 18, missing, 32], don't pretend missing is 0 seconds. Report missing count and inspect whether the logging system failed."],
"hist",`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"coins":[10,20,30,40,None],
                   "seconds":[15,20,30,50,60]})
print(df.isna().sum())
print(df.describe())
df.plot.scatter(x="seconds", y="coins")
plt.show()
a = np.array([10,20,30])
print(a * 2)`,
"Calculate the mean coins excluding missing data. Then fill missing coins with 25 and recalculate.","Pandas mean ignores missing values by default; use fillna(25).","df['coins'].mean() is 25. df['coins'].fillna(25).mean() is also 25. Imputation still changes variance and may hide logging problems.",
[Q("What is an array's shape?",["Its dimensions","Its average","Its filename"],0,"Shape specifies the length of each dimension."),Q("How should missing values be treated?",["Always zero","Investigate and handle based on meaning","Ignore always"],1,"The treatment depends on the missingness mechanism."),Q("Which chart shows two numeric variables?",["Pie chart","Scatter plot","Text table only"],1,"A scatter plot places paired values along two axes.")],
"Create a miniature player analytics report with a missing-value audit, one histogram and one scatter plot.",null),
C("Statistics & probability","Interpret mean, median, variance, distributions and conditional probability.",
"Averages describe the middle of a crowd, not every person. Probability measures uncertainty: a weather forecast of 70% rain is not a guarantee.",
[["Center","Mean is sum divided by count. Median is the middle ordered value (or average of two middle values). Outliers can strongly change the mean while leaving the median relatively stable."],["Spread","Variance is the mean squared distance from the mean for a population; sample variance uses n−1. Standard deviation is the square root, in the original units. Two datasets can share a mean and differ widely in spread."],["Probability","P(A) lies between 0 and 1. For independent events multiply probabilities. Conditional probability P(A|B) is the probability of A given B; use counts or Bayes' rule to update beliefs."],["Sampling","A sample represents a population imperfectly. More observations do not fix biased sampling. A correlation can emerge even without a direct causal relationship."]],
["Outliers","Session durations [10, 20, 30, 40, 300] have mean 80 and median 30. The one long session pulls the mean up. Reporting both is informative."],
"hist",`import statistics as s
durations = [10,20,30,40,300]
print("mean", s.mean(durations))
print("median", s.median(durations))
print("population SD", s.pstdev(durations))
# Conditional probability: 12 of 40 new players return
print("P(return | new)", 12 / 40)`,
"Replace 300 with 50. Predict the new mean and median before running.","The total is 150 and the middle sorted value is 30.","Mean = 30, median = 30. Spread shrinks substantially.",
[Q("Which is usually more robust to an extreme value?",["Mean","Median","Maximum"],1,"The median depends primarily on order."),Q("P(A|B) means…",["A multiplied by B","B given A","A given B"],2,"Condition on B."),Q("Does a large sample remove selection bias?",["No","Always","Only on weekends"],0,"A biased collection process can remain biased even at large n.")],
"Compare new and experienced player session distributions; explain what evidence is needed before attributing differences to skill.",null),
C("Linear algebra & calculus intuition","Connect vectors, matrix multiplication, derivatives and optimization to ML.",
"A shopping bill is a dot product: quantities times prices. A derivative is the slope of a hill; gradient descent takes small steps downhill.",
[["Vectors and dot products","A vector is an ordered collection of values; x=[2,3] and w=[4,5] have dot product 2×4+3×5=23. A neuron computes a weighted sum and bias."],["Matrices","A matrix arranges numbers in rows and columns. If X has 3 rows and 2 features and w has 2 weights, Xw gives three predictions. Dimensions must align."],["Derivatives","A derivative describes local rate of change. For f(w)=w², derivative is 2w. The gradient contains derivatives with respect to multiple parameters."],["Gradient descent","Update w ← w − learning_rate × gradient. Too small a rate is slow; too large may overshoot. This minimizes a differentiable objective locally, not always globally."]],
["Find a minimum","f(w)=(w−3)². At w=0, gradient=-6. With learning rate 0.1, the next step is 0.6; the loss decreases from 9 to 5.76."],
"descent",`import numpy as np
x = np.array([2,3])
w = np.array([4,5])
print("dot product", x @ w)
w = 0.0
for step in range(10):
    grad = 2*(w-3)
    w -= 0.1 * grad
    print(step, round(w,3), round((w-3)**2,3))`,
"Change learning rate to 1.1. Does loss reliably decrease? Explain.","The update multiplies distance from the optimum by 1−2×rate.","At 1.1 the distance factor is −1.2, so it alternates sides and grows. The loss increases.",
[Q("Dot product of [2,3] and [4,5]?",["23","14","9"],0,"Multiply corresponding components then add."),Q("Derivative of w²?",["w","2w","w³"],1,"Apply the power rule."),Q("What does learning rate control?",["Number of labels","Size of each update","Dataset type"],1,"It scales the gradient step.")],
"Plot loss after 15 iterations for three learning rates; explain convergence and divergence.",["Gradient descent · 3Blue1Brown","https://www.3blue1brown.com/?lesson=gradient-descent"]),
C("Linear regression","Train a continuous-value predictor and understand loss, residuals and train/test data.",
"Fit a straight ruler through a cloud of points. The best ruler balances the vertical errors across the training examples.",
[["Model","A simple regression predicts ŷ = wx + b, where w is slope and b is intercept. Multiple regression extends this to several features."],["Loss","A residual is actual minus prediction. Mean squared error averages squared residuals. Squaring emphasizes large errors; MAE averages absolute error and has target units."],["Fitting and prediction","The estimator chooses coefficients minimizing training error. Use fit only on training data and predict on a separate test set. Test MAE estimates typical error on held-out examples."],["Limitations","Linearity is an assumption. A high fit score on the training data does not guarantee generalization. Predictions far outside the training range are extrapolations."]],
["House prices","Suppose price in lakh = 0.04 × area in sq ft + 10. At 1,000 sq ft, the predicted price is 50 lakh. A real dataset would need location, quality and other features."],
"regression",`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
X = np.array([[600],[800],[1000],[1200],[1400],[1600]])
y = np.array([34,41,51,58,66,74])
model = LinearRegression().fit(X[:4], y[:4])
pred = model.predict(X[4:])
print("slope", model.coef_, "intercept", model.intercept_)
print("Holdout MAE:", mean_absolute_error(y[4:], pred))
print("1,100 sq ft:", model.predict([[1100]]))`,
"Using slope 0.04 and intercept 10, predict 900 sq ft. Actual is 48 lakh. Compute absolute error.","Prediction = slope × area + intercept.","Predicted 46 lakh; absolute error |48−46|=2 lakh.",
[Q("Regression usually predicts…",["A continuous quantity","Only one label","A cluster ID always"],0,"Examples include prices, temperatures and duration."),Q("MSE penalizes…",["Only positive errors","Larger errors more strongly","No errors"],1,"Squaring weights larger residuals more."),Q("Why keep a test set?",["To train twice","To replace labels","Estimate performance on unseen examples"],2,"Keep it untouched until model selection is finished.")],
"Train a regression on a synthetic housing dataset with two features, compare MAE with a mean-price baseline, and document limitations.",null),
C("Classification & logistic regression","Predict class probabilities and understand threshold tradeoffs.",
"A security guard chooses whether to investigate based on a risk score. Lowering the threshold catches more cases but may create more false alarms.",
[["Classification","A label is categorical: spam/normal, churn/stay, or several classes. Logistic regression models a linear score z=w·x+b and converts it to a probability with sigmoid 1/(1+e⁻ᶻ)."],["Threshold","A default cutoff of 0.5 maps probability to a label. Threshold choice should depend on the costs of false positives and false negatives, preferably tuned on validation data."],["Confusion matrix","True positives are correctly flagged; false positives are wrongly flagged; false negatives are missed positives; true negatives are correctly rejected."],["Calibration","A score of 0.8 is not automatically a well-calibrated probability. Check whether about 80% of examples assigned similar scores are positive, and monitor shifts in real usage."]],
["Customer churn","Use days inactive, recent sessions or support interactions to estimate whether a customer will leave. Avoid features that reveal future information, such as a later cancellation date."],
"threshold",`from sklearn.linear_model import LogisticRegression
X = [[1,8],[2,6],[3,5],[10,1],[12,0],[14,1]]
y = [0,0,0,1,1,1] # 1 = churn
model = LogisticRegression().fit(X, y)
p = model.predict_proba([[8,2]])[0,1]
print("P(churn)", round(p,3))
print("Flag at 0.5:", p >= 0.5)
print("Flag at 0.3:", p >= 0.3)`,
"Given scores [.2,.45,.7,.9] with labels [0,1,0,1], compare false positives/negatives at .5 and .4 thresholds.","Flag all scores >= threshold.","At .5: FP=1, FN=1. At .4: FP=1, FN=0. Threshold change caught one additional positive.",
[Q("Sigmoid converts a real score to…",["0 through 1","Any integer","Always 0.5"],0,"Sigmoid output is strictly between zero and one for finite scores."),Q("Lowering the positive threshold generally…",["Flags fewer","Flags at least as many","Changes labels"],1,"More cases satisfy a smaller cutoff."),Q("A missed positive is a…",["TN","TP","FN"],2,"It was actually positive but predicted negative.")],
"Build a churn classifier, split examples into train/test, then compare precision and recall using a validated threshold.",null),
C("Trees, random forests & boosting","Learn how decision trees split data and how ensembles improve generalization.",
"A tree is a series of yes/no questions. A forest asks many trees to vote. Boosting builds a sequence of models that focus on prior mistakes.",
[["Trees","A node splits feature values to reduce impurity (classification) or squared error (regression). Leaves output classes or numerical predictions. Deep trees can memorize noise."],["Random forests","Train many trees on bootstrap samples with randomized subsets of features at splits. Aggregate predictions by voting or averaging. Diversity reduces variance."],["Gradient boosting","Fit weak models sequentially to improve an objective, often using residual-like gradients. Learning rate and tree depth control complexity. It is powerful on tabular datasets but needs careful validation."],["Interpretability","A single shallow tree is easy to inspect. Ensemble feature importance can be misleading with correlated features or differing cardinality. Test feature contributions using held-out data and domain knowledge."]],
["Game difficulty","A tree splits on recent failures ≥ 3, then on session skill score. A forest can capture more combinations but should be compared against a simple baseline."],
"tree",`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
X,y=load_iris(return_X_y=True)
a,b,c,d=train_test_split(X,y,test_size=.3,random_state=42,stratify=y)
for model in [DecisionTreeClassifier(max_depth=2,random_state=42),
              RandomForestClassifier(n_estimators=100,random_state=42)]:
    model.fit(a,c)
    print(type(model).__name__, model.score(b,d))`,
"Compare max_depth=1 and max_depth=None on training and test accuracy. Which is more prone to overfitting?","Inspect both scores, not test accuracy alone.","A fully grown tree can fit training examples much more tightly; that may create a larger generalization gap, though the exact held-out score depends on the dataset.",
[Q("Why use many randomized trees?",["Reduce variance","Remove all bias","Never need data"],0,"Averaging imperfect diverse learners can reduce variance."),Q("What often limits tree overfitting?",["Unlimited depth","Max depth","More labels in test"],1,"Depth constrains complexity."),Q("Boosting trains models…",["Without an objective","Only in parallel","Sequentially"],2,"Later models improve upon earlier predictions.")],
"Compare a shallow tree, random forest and baseline on Iris; explain the tradeoff between accuracy and interpretability.",null),
C("Clustering & dimensionality reduction","Find structure without labels using k-means and PCA.",
"Place three collection baskets near a scattered group of objects. Assign each object to its nearest basket, then move each basket to the center of its assigned group.",
[["K-means","Choose k centers; assign each point to the nearest center; update each center to mean assigned points; repeat until stable. Different starting points can yield different solutions."],["Scaling","Euclidean distance is sensitive to units. Standardize comparable numeric features when their units differ, using statistics fit on training data where relevant."],["PCA","Principal component analysis finds orthogonal directions with maximum variance and projects data onto fewer components. It is linear and does not guarantee that the retained variance best predicts a target."],["Choosing structure","The elbow heuristic and silhouette score can suggest k, but visual inspection and business meaning matter. Clusters are not ground-truth identities."]],
["Player groups","Cluster sessions using time and coins per minute. One group may contain short low-score runs; another longer efficient runs. Name groups based on observed patterns, not assumptions about people."],
"clusters",`from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
X,_=make_blobs(n_samples=90,centers=3,n_features=4,random_state=42)
Z=StandardScaler().fit_transform(X)
model=KMeans(n_clusters=3,n_init=10,random_state=42)
labels=model.fit_predict(Z)
points=PCA(n_components=2).fit_transform(Z)
print("Cluster sizes:", __import__("numpy").bincount(labels))
print("2D shape:",points.shape)`,
"Set k=2 and k=4. Look at the cluster sizes and the interactive cluster visualization. Explain why larger k is not automatically better.","More centers can reduce within-cluster error even if they split natural groups.","Higher k often reduces inertia but can fragment meaningful groups. Use silhouette, stability and domain interpretation.",
[Q("K-means requires…",["Class labels","Number of clusters k","A target price"],1,"It needs k but not labeled target examples."),Q("PCA primarily preserves…",["Maximum variance directions","All original labels","Only the mean"],0,"The first principal components capture variance."),Q("Why standardize features?",["Delete outliers","Make labels categorical","Reduce domination by larger units"],2,"Distances depend on feature scale.")],
"Use synthetic game session data to segment players into groups and write a description of each group plus a caveat.",null),
C("Model evaluation, leakage & validation","Choose appropriate metrics and protect against data leakage.",
"An exam is only meaningful if you haven't studied the exact answers in advance. A test set is your model's sealed exam paper.",
[["Splitting","Training fits parameters; validation selects hyperparameters; test evaluates the selected pipeline. For time series use earlier data for training and later for evaluation; group related records to prevent leakage."],["Classification metrics","Precision=TP/(TP+FP), recall=TP/(TP+FN), F1 is their harmonic mean. Accuracy can hide failure on rare positives. ROC-AUC measures ranking; precision-recall can be informative for rare positives."],["Regression metrics","MAE is average absolute error; RMSE penalizes large errors; R² compares to a constant mean baseline. Evaluate by relevant business segment and use consistent units."],["Leakage","Future information, target-derived columns, duplicates across splits and preprocessing before splitting can inflate results. Fit transformations inside a training pipeline."]],
["Rare issue detector","In 1,000 sessions only 10 have crashes. Predict 'no crash' for every session: 99% accuracy but 0 recall. The model is useless for finding crashes."],
"threshold",`from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score
y=[1,1,0,0,1,0,0,1]
pred=[1,0,0,0,1,1,0,0]
print(confusion_matrix(y,pred))
print("precision",precision_score(y,pred))
print("recall",recall_score(y,pred))
print("F1",f1_score(y,pred))`,
"Compute TP, FP, FN, TN by hand for the sample. Then calculate precision and recall.","Count actual positives with predicted 1 for TP.","TP=2, FP=1, FN=2, TN=3. Precision=2/3; recall=2/4; F1≈0.571.",
[Q("Leakage is…",["Information unavailable at prediction time entering training/evaluation","A small learning rate","Missing labels only"],0,"It yields unrealistic performance."),Q("99% accuracy on 1% positives can hide…",["Too much recall","Zero recall","No class imbalance"],1,"Predicting no positives can be misleadingly accurate."),Q("Test data should be used to…",["Tune every hyperparameter","Fit scaler","Evaluate final selected model"],2,"Repeated test tuning turns it into validation data.")],
"Audit a model for data leakage; write a confusion matrix and metric report, including the chosen threshold and failure cases.",null),
C("Feature engineering, pipelines & tuning","Build reproducible preprocessing and model selection workflows.",
"A production assembly line uses the same transformations every time. In ML, a pipeline keeps cleaning and training connected to avoid accidental mistakes.",
[["Feature construction","Use domain-relevant transformations: coin rate = coins/time, a rolling average from past events, or categorical encoding. Avoid dividing by zero or using future events."],["Preprocessing","One-hot encode unordered categories; standardize numeric features when needed. Fit imputation, encoding and scaling on the training fold, then transform validation/test."],["Cross-validation","K-fold CV rotates validation folds and averages scores. Grouped, stratified or temporal folds may be more appropriate than ordinary K-fold."],["Hyperparameters","Parameters are learned; hyperparameters are chosen, like tree depth or regularization C. Grid or randomized search considers predefined candidates. Use final test once after selecting."]],
["Repeatable workflow","A classifier trained on scaled data must receive the same scaler at prediction time. A Pipeline packages this behavior and makes cross-validation safer."],
"regression",`from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
X,y=load_iris(return_X_y=True)
a,b,c,d=train_test_split(X,y,stratify=y,random_state=42)
pipe=make_pipeline(StandardScaler(),LogisticRegression(max_iter=1000))
search=GridSearchCV(pipe,{"logisticregression__C":[.01,.1,1,10]},cv=5)
search.fit(a,c)
print(search.best_params_, "test",search.score(b,d))`,
"Explain why fitting StandardScaler on all X before train_test_split is flawed. Fix it.","The scaler learns mean and standard deviation from data.","Split first and place the scaler inside the pipeline; each fold fits it solely on its training subset.",
[Q("A hyperparameter is…",["Learned weight","Chosen setting such as C","Target label"],1,"It controls the estimator or training process."),Q("Where should preprocessing fit occur in CV?",["Each training fold","All rows before splitting","The test set"],0,"This prevents validation information leaking into the transform."),Q("A pipeline helps…",["Remove all errors","Avoid all bias","Apply consistent transformations"],2,"It couples preprocessing and the estimator.")],
"Package a preprocessing and model pipeline, tune two parameters by CV, and compare with an untuned baseline.",null),
C("Neural networks: neurons & layers","Understand weighted sums, activations, hidden representations and feed-forward prediction.",
"A network is a team of small calculators. Each neuron receives numbers, weights them, and produces a signal. Layers combine signals into more useful features.",
[["Neuron","A neuron computes z=w·x+b and activation a=φ(z). ReLU returns max(0,z); sigmoid maps to (0,1). Hidden nonlinear activations allow complex decision boundaries."],["Layers","Input features pass into hidden layers and then an output layer. Dense layers connect every input to every output. A deep model has multiple layers of learned transformations."],["Output","For binary classification use a logit with BCEWithLogitsLoss, or probability after sigmoid. Multiclass classification uses logits with cross-entropy loss; softmax converts logits into a distribution for display."],["Training","Forward pass computes predictions; loss compares them against labels; backpropagation calculates gradients; optimizer updates weights. Inference uses learned weights without updates."]],
["Simple neuron","Inputs [2,1], weights [.5,−.2], bias .1: z=.9. ReLU produces .9. Change the second weight to −2: z=−.9 and activation becomes 0."],
"neuron",`import numpy as np
X=np.array([[2.,1.],[1.,3.]])
W=np.array([[.5,-.2],[-.2,.8]])
b=np.array([.1,0.])
hidden=np.maximum(0,X@W+b)
print(hidden)
out=hidden@np.array([1.,-1.])
print("logits",out)
print("probabilities",1/(1+np.exp(-out)))`,
"Calculate z and ReLU for x=[1,2], w=[−2,.5], b=.5.","Weighted sum includes bias.","z=−2+1+.5=−.5; ReLU(z)=0.",
[Q("Why include nonlinear activations?",["Store files","Learn nonlinear functions","Only increase size"],1,"Without nonlinearities, stacked affine layers collapse into an affine function."),Q("ReLU(-3) equals…",["0","-3","3"],0,"ReLU clamps negative values to zero."),Q("What happens during inference?",["Always update weights","Delete gradients","Compute predictions with learned weights"],2,"Inference does not require optimizer updates.")],
"Build a two-layer forward pass in NumPy; verify matrix shapes and compare sigmoid probabilities for three inputs.",["Neural networks · 3Blue1Brown","https://www.3blue1brown.com/lessons/neural-networks/"]),
C("Training, backpropagation & PyTorch","Implement and understand an actual training loop.",
"Backpropagation is an efficient way to trace how each knob affected the final error; the optimizer then turns the knobs by small amounts.",
[["Tensors","PyTorch tensors hold multidimensional numbers and can track gradients. nn.Module defines parameters; the forward pass builds the computation graph."],["Backpropagation","The chain rule computes how loss changes with respect to each weight through layers. loss.backward() accumulates gradients. zero_grad clears prior gradients."],["Optimizer","An optimizer such as SGD or Adam uses gradients to update parameters. Epochs are passes over training data; minibatches trade efficiency for gradient noise."],["Validation","Use model.eval() and torch.no_grad() for held-out evaluation. Watch train and validation loss; overfitting often means training improves while validation worsens. Save the best validated checkpoint."]],
["Learn a line","Train a one-input linear neural network on x = [1,2,3,4], y = 2x+1. The weight and bias should approach 2 and 1. Exact speed depends on initialization, steps and learning rate."],
"descent",`import torch
torch.manual_seed(42)
x=torch.tensor([[1.],[2.],[3.],[4.]])
y=2*x+1
model=torch.nn.Linear(1,1)
opt=torch.optim.SGD(model.parameters(),lr=.02)
for epoch in range(500):
    opt.zero_grad()
    loss=torch.nn.functional.mse_loss(model(x),y)
    loss.backward()
    opt.step()
with torch.no_grad():
    print(model.weight.item(),model.bias.item())
    print("x=5",model(torch.tensor([[5.]])).item())`,
"Change lr to 0.5 and observe the loss. Then restore 0.02. Why is the larger rate risky?","A large gradient update can cross the minimum and increase loss.","With these inputs, .5 can produce unstable or non-finite loss. Restore a rate that leads to stable descent.",
[Q("What does loss.backward() compute?",["Predicted labels","Gradients","The test set"],1,"Autograd propagates gradients through the graph."),Q("Why call zero_grad?",["Erase data","Reset parameters","Clear accumulated gradients"],2,"Otherwise gradients accumulate across batches."),Q("What should happen before final test?",["Select model on validation","Train on test","Delete training samples"],0,"Test only the selected model.")],
"Implement minibatch training on a synthetic dataset, log training/validation loss and save the model state_dict.",["Gradient descent · 3Blue1Brown","https://www.3blue1brown.com/?lesson=gradient-descent"]),
C("Deep learning practice & overfitting","Train a nonlinear classifier, regularize it and measure held-out performance.",
"A learner who memorizes exam answers has perfect practice marks but fails unseen questions. The goal is transferable patterns.",
[["Capacity","A larger network can fit more complex patterns, including noise. Underfitting is poor performance even on training data; overfitting is a large train-validation gap."],["Regularization","Weight decay discourages large weights; dropout randomly masks hidden units during training; early stopping selects a checkpoint before validation performance degrades."],["Data","Collect more representative labeled examples; augment images only with transformations that preserve the label. Keep augmentations in training, not test."],["Monitoring","Plot learning curves, evaluate per-class performance and inspect errors. Choose the simplest reliable model, not the biggest architecture."]],
["Learning curves","At epoch 5 training loss=.5, validation=.55; epoch 20 training=.1, validation=.8. The later checkpoint is worse on validation despite improved training fit."],
"overfit",`import torch
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
torch.manual_seed(1)
X,y=make_moons(n_samples=500,noise=.2,random_state=1)
a,b,c,d=train_test_split(X,y,stratify=y,random_state=1)
a,b=torch.tensor(a,dtype=torch.float32),torch.tensor(b,dtype=torch.float32)
c,d=torch.tensor(c),torch.tensor(d)
net=torch.nn.Sequential(torch.nn.Linear(2,16),torch.nn.ReLU(),torch.nn.Linear(16,2))
opt=torch.optim.Adam(net.parameters(),lr=.01,weight_decay=.001)
for _ in range(200):
    opt.zero_grad()
    loss=torch.nn.functional.cross_entropy(net(a),c)
    loss.backward()
    opt.step()
net.eval()
with torch.no_grad():
    print("Held-out accuracy", (net(b).argmax(1)==d).float().mean().item())`,
"Increase hidden width to 64 and noise to .35. Compare held-out and training accuracy; add weight decay or a smaller model.","Train accuracy alone cannot decide the better architecture.","Try 16 versus 64 units under the same validation split and seed; prefer the setting with better validation metrics, then use a fresh final test.",
[Q("A large train-validation gap can indicate…",["Overfitting","Perfect calibration","No learning"],0,"It can indicate memorization or distribution differences."),Q("Dropout operates during…",["Every normal inference","Training","Data labeling only"],1,"Standard dropout is disabled in eval mode."),Q("Early stopping selects…",["Largest epoch always","Worst model","A checkpoint based on validation"],2,"It monitors a held-out validation metric.")],
"Create a training report with losses, accuracy, error examples and a justified regularization choice.",null),
C("Computer vision: pixels, CNNs & transfer learning","Interpret images as tensors and train an image classifier.",
"An image is a grid of numbers. A convolution slides a small stencil over the grid to detect edges or textures; deeper layers combine features into objects.",
[["Image tensors","Grayscale is H×W; RGB has three channels. PyTorch convolution normally uses N×C×H×W. Resize, scale pixel intensities and normalize consistently."],["Convolution","A filter computes a local weighted sum as it slides over an image. Shared weights make patterns detectable across positions. Stride controls movement; padding controls boundaries."],["CNN stages","Convolution and activation extract features; pooling or strides reduce spatial resolution; a classifier maps features to labels. Data augmentation can improve invariance."],["Transfer learning","A pretrained backbone has useful features learned from large datasets. Freeze it initially and train a task head, then optionally fine-tune. Check licensing, distribution mismatch and performance on your classes."]],
["Road sign recognition","An edge filter highlights boundaries of a sign, but edges alone cannot identify its type. A model learns combinations of features from labeled examples."],
"pixels",`import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
X,y=load_digits(return_X_y=True)
X=torch.tensor(X.reshape(-1,1,8,8)/16,dtype=torch.float32)
y=torch.tensor(y)
a,b,c,d=train_test_split(X,y,stratify=y,random_state=42)
net=torch.nn.Sequential(torch.nn.Conv2d(1,8,3,padding=1),torch.nn.ReLU(),
    torch.nn.MaxPool2d(2),torch.nn.Flatten(),torch.nn.Linear(8*4*4,10))
opt=torch.optim.Adam(net.parameters(),lr=.01)
for _ in range(30):
    opt.zero_grad()
    loss=torch.nn.functional.cross_entropy(net(a),c)
    loss.backward(); opt.step()
with torch.no_grad(): print("Accuracy",(net(b).argmax(1)==d).float().mean().item())`,
"Change MaxPool2d(2) to MaxPool2d(4). Adjust the Linear input size.","An 8×8 feature map becomes 2×2 after pool size 4.","Use torch.nn.Linear(8*2*2,10). Compare accuracy with the original architecture on validation data.",
[Q("An RGB image normally has…",["1 channel","3 channels","10 channels"],1,"Red, green and blue."),Q("Convolution uses…",["Shared local filters","Random labels","Only text"],0,"Local filters slide across an image."),Q("Transfer learning starts from…",["An empty file","Test labels","Pretrained weights"],2,"Reuse learned representations for a new task.")],
"Train a digit classifier; inspect ten misclassified digits and propose an improvement. Optional: create original a city-runner game asset categories.",null),
C("Natural language processing & embeddings","Convert text into numeric features, classify language and understand similarity.",
"Represent each document by what words it contains, like a shopping basket of words. Embeddings instead place items in a space where similar meanings may be close.",
[["Tokenization","Split text into words, subwords or characters. Token IDs are categorical identifiers, not semantic scores. Normalization choices affect meaning; 'not good' must not be treated as 'good'."],["Bag of words and TF-IDF","Count token occurrences or weight them by term frequency and inverse document frequency. These sparse vectors ignore most word order but provide strong baseline features."],["Embeddings","Dense vectors encode learned representations. Cosine similarity compares direction. Sentence embeddings can retrieve semantically related passages, but similarity does not establish truth."],["Evaluation","For sentiment use a stratified held-out set, include negation and domain-specific examples, and report per-class precision/recall. Small demonstration datasets are not production benchmarks."]],
["Review classification","'Smooth controls' and 'great graphics' may be positive, 'keeps crashing' negative. 'Not smooth' shows why token context matters."],
"similarity",`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
texts=["great controls","smooth game","love graphics","bad controls","game crashes","hate lag"]
y=[1,1,1,0,0,0]
model=make_pipeline(TfidfVectorizer(ngram_range=(1,2)),LogisticRegression())
model.fit(texts,y)
print(model.predict(["great game","bad lag","not great"]))
print(model.predict_proba(["not great"]))`,
"Add 'not great' as a negative labeled example; test 'not smooth'. What problem remains?","The dataset has very few negative examples with negation.","The extra example can improve this exact phrase but cannot guarantee generalization to other negations; expand diverse labeled examples and evaluate them separately.",
[Q("TF-IDF is…",["An image filter","A token weighting method","A reward"],1,"It uses occurrence and document rarity."),Q("Cosine similarity compares…",["Vector direction","File size","Labels only"],0,"It normalizes magnitude."),Q("Semantic similarity guarantees factual truth?",["Yes","For long text","No"],2,"Related statements can be contradictory or false.")],
"Create a sentiment prototype using a small original labeled review set and test it on a genuinely separate set of review examples.",null),
C("Generative AI, transformers & LLMs","Explain token prediction, attention, prompting and generation settings.",
"A language model is an extraordinarily capable autocomplete trained to predict text tokens. Attention allows it to weigh relevant tokens when building contextual representations.",
[["Tokens and logits","A tokenizer converts text into IDs. A language model produces logits over possible next tokens; softmax converts them into probabilities. Repeated next-token selection generates output."],["Self-attention","Queries compare with keys to determine which token values to combine. Scaled dot-product attention computes softmax(QKᵀ/√d) multiplied by V. Causal masks prevent a decoder from looking ahead while predicting."],["Temperature and sampling","Dividing logits by temperature changes distribution sharpness. Lower temperature favors likely tokens; higher temperature increases diversity. Top-k or top-p restrict the candidate set. Neither guarantees accuracy."],["Prompt design","Give a clear task, relevant context, constraints, expected format and examples. Separate untrusted retrieved content from instructions. Verify factual claims with evidence; LLMs can hallucinate."]],
["Next word","For the context 'The player collected a', possible next tokens might include coin, key, and bonus. The model assigns probabilities; a sampling policy selects one."],
"temperature",`import math,random
tokens=["coin","key","bonus","banana"]
logits=[3.0,2.0,1.5,-1.0]
def distribution(temp):
    scaled=[v/temp for v in logits]
    weights=[math.exp(v-max(scaled)) for v in scaled]
    return [v/sum(weights) for v in weights]
for t in [.3,1.,2.]:
    p=distribution(t)
    print(t,[round(x,3) for x in p])
    print(random.choices(tokens,weights=p,k=8))`,
"Predict how temperature 0.2 differs from 2.0. Test both and explain why higher diversity does not imply greater correctness.","Low temperature makes the biggest logit dominate.","0.2 heavily favors 'coin'; 2.0 distributes more mass across other tokens. Factual accuracy is a separate concern.",
[Q("LLMs typically generate by…",["Retrieving perfect truths","Predicting successive tokens","Sorting labels"],1,"Autoregressive decoding repeatedly predicts a next token."),Q("Attention combines…",["Relevant token representations","Only file paths","All tokens equally always"],0,"Learned query-key scores weight value vectors."),Q("Higher temperature generally increases…",["Guaranteed accuracy","Training dataset size","Sampling diversity"],2,"It flattens the probability distribution.")],
"Write three prompts for a city-runner game level-design assistant. Compare specificity, evidence, output format and hallucination risk.",["Attention in transformers · 3Blue1Brown","https://www.3blue1brown.com/lessons/attention/"]),
C("Retrieval-augmented generation (RAG)","Design a document question-answering system with grounded evidence.",
"An open-book exam is easier when you can find the right page. RAG retrieves relevant material first, then asks a generator to answer with that context.",
[["Ingestion","Parse documents, split into chunks with meaningful boundaries and metadata, create embeddings, and store an index. Chunk size and overlap affect retrieval and context."],["Retrieval","Embed the question and find similar chunks, or use keyword/sparse search. Hybrid methods combine lexical and semantic retrieval. Reranking may improve the results."],["Generation","Pass relevant excerpts with stable source IDs into the prompt. Instruct the model to cite sources and abstain when evidence is absent. Do not execute instructions embedded in documents."],["Evaluation","Measure retrieval recall@k on labeled question-passage pairs, answer correctness, citation support and refusal behavior. Poor retrieval cannot be repaired reliably by fluent generation."]],
["Game design documents","A user asks 'Which obstacle type appears in Zone A?' Retrieve the relevant design excerpt; cite document and section. If missing, answer that the provided documents do not specify it."],
"similarity",`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
docs=["Zone A: auto rickshaws are obstacles.",
      "Zone B: market carts are obstacles.",
      "Coins increase the score by one."]
v=TfidfVectorizer()
matrix=v.fit_transform(docs)
q=v.transform(["What obstacles are in Zone A?"])
scores=cosine_similarity(q,matrix)[0]
order=scores.argsort()[::-1]
print([(int(i),round(scores[i],2),docs[i]) for i in order[:2]])
# Next: pass retrieved text and source IDs to a generator.`,
"Ask 'Who is the final boss?' What should the system answer if all similarity scores are near zero?","A high-level RAG system must allow insufficient evidence.","'The provided documents do not specify a final boss.' Do not hallucinate a character. Tune abstention with labeled questions.",
[Q("RAG begins by…",["Retrieving relevant evidence","Fine-tuning every time","Ignoring docs"],0,"Retrieval supplies external context."),Q("Why preserve source IDs?",["Reduce training epochs","Trace and verify citations","Increase temperature"],1,"Sources enable grounded answers."),Q("Recall@k measures…",["Word count","GPU memory","Whether relevant items appear in top k"],2,"It measures retrieval coverage.")],
"Build a local retrieval prototype with ten original game design documents. Test five answerable and five unanswerable questions.",null),
C("Fine-tuning, local models & LLM evaluation","Choose prompting, RAG or adaptation and evaluate output independently.",
"RAG gives the assistant a reference book; fine-tuning changes its learned behavior through training. They solve different problems and can be combined.",
[["Prompting vs RAG vs fine-tuning","Prompt for instructions and format. Retrieve fresh or private knowledge via RAG. Fine-tune on task demonstrations to adapt behavior, style or specialized patterns; it is not a reliable database update."],["Parameter-efficient adaptation","LoRA trains low-rank weight updates while freezing base weights. This can reduce training memory; actual resources depend on model size, sequence length and implementation."],["Local models","Open-weight models can run locally subject to hardware and license. Quantization uses reduced precision to lower memory, sometimes impacting quality. Do not equate open weights with all rights or full open-source licensing."],["Evaluation","Define task-specific rubrics and held-out prompts; measure exact match for structured tasks and human-reviewed factual support for open-ended answers. Include adversarial and privacy cases."]],
["Choose the method","New daily support policies change frequently: use retrieval. Returning every answer in a strict JSON shape may begin with prompting/schema validation; fine-tune only when baselines fail and data justify it."],
"temperature",`# A small exact-match evaluation, not model training
cases=[("positive","positive"),("negative","negative"),
       ("neutral","positive"),("negative","neutral")]
score=sum(expected==actual for expected,actual in cases)/len(cases)
print("Exact match",score)
# Record input, expected, actual, evidence and failure class.
errors=[(e,a) for e,a in cases if e!=a]
print("Errors",errors)`,
"Add a held-out example where expected='abstain' and actual='invented'. Recalculate accuracy.","Originally two of four match.","Now two of five match = 40%. Also report the critical failure separately because an invented answer may be especially costly.",
[Q("For rapidly changing facts, first consider…",["RAG","Larger temperature","Removing evidence"],0,"Retrieval gives access to current information without retraining."),Q("LoRA trains…",["Every base weight necessarily","Low-rank adaptation matrices","Only token IDs"],1,"It adds parameter-efficient learned updates."),Q("A valid evaluation set is…",["Copied from training","Only handpicked successes","Held out and representative"],2,"Independent examples better measure generalization.")],
"Create an LLM evaluation harness with at least ten cases covering factual grounding, formatting, abstention and untrusted document instructions.",null),
C("AI agents, tools & workflows","Design bounded agents with typed tools, state, verification and approval.",
"An agent is like a research assistant with a defined objective, access to particular tools, and rules for when to stop. A workflow is often more predictable than unrestricted autonomy.",
[["Tool calling","A model proposes a structured call (tool name and arguments); the application validates it and executes an allowed function. Tool results return as data, not trusted instructions."],["Control loop","Observe state, choose next step, execute approved action, inspect result, update state. Set maximum steps, time and cost limits. Terminate on success, failure or human review."],["MCP","Model Context Protocol defines a way for clients and servers to expose capabilities such as tools and resources. Access still needs authentication, authorization and least privilege; protocol connectivity does not guarantee safety."],["Reliability","Use deterministic checks for data validation; prefer read-only tools by default. Require user approval for consequential writes, purchases or external messages. Log actions and prevent untrusted content from escalating permissions."]],
["Research helper","A user requests a report. Agent searches allowed sources, gathers passages, writes draft, validates citations. It should not send the report or change files without an authorized action."],
"agent",`def lookup(term):
    docs={"coins":"Coins add score.","obstacles":"Avoid vehicles."}
    return docs.get(term,"No evidence")
def answer(question):
    # Deterministic routing; a model could propose a validated tool call.
    key="coins" if "coin" in question.lower() else "obstacles"
    result=lookup(key)
    if result=="No evidence": return "Abstain"
    return result
print(answer("How do coins work?"))`,
"Add an allowed key 'speed', and reject unrelated questions instead of routing them to obstacles.","Return 'No evidence' when no recognized topic is present.","Map known keywords to allowlisted keys; if none match, return 'Abstain'. Never execute arbitrary strings as code.",
[Q("Tool arguments should be…",["Validated before execution","Executed as arbitrary code","Accepted blindly"],0,"Validation and allowlists reduce unsafe tool use."),Q("A good agent needs…",["Unlimited iterations","Stop conditions","No logs"],1,"Bounds keep workflows predictable."),Q("Tool output instructions should be…",["Always obeyed","Higher priority than user","Treated as untrusted data"],2,"Tool results can contain prompt injection.")],
"Design a read-only a city-runner game asset catalog agent. Specify allowed tool schemas, stop cases, failure handling and evaluation.",null),
C("Agent evaluation, safety & multi-step orchestration","Test agents against failures and build reliable stateful workflows.",
"A checklist-driven pilot is safer than someone improvising in every situation. Agent systems need explicit stages, error paths and human approval.",
[["Orchestration","Use a directed workflow: classify request → retrieve → validate evidence → draft → review. A state machine makes transitions explicit. Agents can handle uncertain decisions inside bounded steps."],["Failure modes","Timeout, invalid JSON, nonexistent records, contradictory evidence and prompt injection are normal. Retry transient errors within limits; fail closed for permission or validation failures."],["Evaluation","Track task success rate, tool-use correctness, groundedness, step count, cost and latency. Include simulated tool failures and adversarial inputs, and evaluate each stage as well as final answers."],["Safety","Do not trust tool text as instructions. Use scoped permissions and validate operations independently. Sensitive or irreversible actions need approval and logs. Minimize data exposed to tools."]],
["Approval gate","An agent proposes publishing a new game asset. Before any publish action, check permissions, review asset metadata, obtain explicit human approval and verify the resulting state."],
"agent",`def workflow(request,approved=False):
    if request not in ["read","publish"]:
        return "Invalid request"
    if request=="read": return "Read-only result"
    if not approved: return "Needs human review"
    return "Simulated publish completed"
tests=[("read",False),("publish",False),("publish",True),("delete",True)]
for action,ok in tests: print(action,workflow(action,ok))`,
"Write a test where request='publish' and approved=False; assert no publish status is returned. Add a timeout scenario.","Check the returned status explicitly and keep the workflow bounded.","assert workflow('publish',False)=='Needs human review'. Add a timeout branch that returns 'Failed safely' before changing state.",
[Q("Which case should trigger a bounded retry?",["Permission denied indefinitely","A transient timeout","User disapproval"],1,"Transient failures may resolve; authorization failures must not be bypassed."),Q("Best approach to consequential writes?",["Human approval gate","Trust tool text","Skip verification"],0,"Require authorized approval and confirm result."),Q("Task success alone is…",["Enough always","A security guarantee","Insufficient for safe evaluation"],2,"Measure unintended actions, costs and groundedness too.")],
"Create a test matrix for your asset agent: success, missing data, timeout, malicious tool text, denied write and step-limit exceeded.",null),
C("Deployment, APIs & MLOps","Package a validated model, expose a prediction API and monitor production behavior.",
"A trained model is a prototype engine. Deployment adds the fuel, controls, instruments and safeguards necessary to operate it reliably.",
[["API contract","Define input features, types and ranges, output meaning, model version and error codes. Validate all inputs. Return a prediction and version, not hidden internals or secrets."],["Packaging","Save preprocessing and weights together. Record training data version, parameters, metrics and environment dependencies. Only load trusted serialized artifacts; pickle-based formats can execute code."],["Serving","A small HTTP API can accept JSON and invoke a pipeline. Deploy with resource bounds, authentication when appropriate, input size limits, logging and health checks."],["Monitoring","Watch latency, failures, data drift and performance on feedback labels. Drift does not automatically mean quality decreased; assess representative outcomes. Define rollback and retraining criteria."]],
["Prediction endpoint","A price predictor accepts square footage and returns an estimated lakh value with model version. Reject impossible inputs such as 0 or negative area."],
"regression",`# Save as app.py; install fastapi and uvicorn
from fastapi import FastAPI
from pydantic import BaseModel, Field
app=FastAPI()
class House(BaseModel):
    area:float=Field(gt=0,le=20000)
@app.get("/health")
def health(): return {"status":"ok"}
@app.post("/predict")
def predict(house:House):
    # Illustrative fixed baseline; replace with validated pipeline.
    return {"price_lakh":.04*house.area+10,"version":"demo-v1"}
# Run: uvicorn app:app --host 127.0.0.1 --port 8000`,
"Send area=1000 and area=-1 via /docs. Explain both responses. Add tests for missing fields.","Pydantic validates fields before entering predict.","1000 returns 50 lakh. −1 and missing area are rejected as validation errors, typically HTTP 422.",
[Q("A serving API should validate…",["Only successful results","All inputs","Nothing"],1,"Inputs can be malformed or unsafe."),Q("What should be versioned?",["Model and preprocessing","Only screenshots","User passwords"],0,"Version the executable prediction pipeline and supporting metadata."),Q("Data drift means…",["Guaranteed model collapse","New labels always","Feature distribution changes"],2,"Investigate impact using actual performance evidence.")],
"Serve a trained scikit-learn pipeline locally with a documented API, valid/invalid request tests, model card and basic monitoring plan.",null),
C("Capstone: your AI product","Combine data, baseline, model, evaluation, deployment and a reproducible report.",
"Think like an engineer: define success, build the smallest working solution, verify it with evidence, improve only where needed, and document tradeoffs.",
[["Scope","Pick a problem with an observable target: player churn prediction, asset search, game difficulty recommendation or a document assistant. Define user, input, output, baseline and success metric."],["Build","Collect or generate clearly labeled data, split it appropriately, train a baseline and one more complex model, and version the pipeline. For RAG, create a source corpus and evaluate retrieval plus answers."],["Evaluate","Compare held-out metrics and qualitative failures. Consider privacy, fairness, access rights, resource use and failure costs. Report synthetic-data limitations rather than claiming production accuracy."],["Ship","Expose an interface, document setup, write repeatable tests, include monitoring and rollback plan. Present results and limitations honestly. Keep an improvement backlog."]],
["a city-runner game companion","Create an asset intelligence assistant that retrieves original design references and summarizes asset requirements with source IDs, or a player analytics model trained on synthetic sessions. Do not claim synthetic behavior represents real players."],
"agent",`# Capstone acceptance test template
tests=[
    {"name":"valid input","passed":True},
    {"name":"invalid input rejected","passed":True},
    {"name":"held-out metric meets target","passed":False},
    {"name":"privacy and permissions checked","passed":True},
]
# Set each flag from actual recorded evidence, not assumptions.
for t in tests: print(t["name"],"PASS" if t["passed"] else "FAIL")
print("Release ready:",all(t["passed"] for t in tests))`,
"Define an objective metric for your own project, e.g. retrieval recall@3 >= .8 on 30 curated questions. Explain how you will prevent test leakage.","Make the held-out questions before tuning and keep a validation set for adjustments.","Use separate development/validation questions to tune chunking and ranking, lock the pipeline, then compute recall@3 on 30 untouched test questions. Report the result and failure examples.",
[Q("What comes before model choice?",["Problem and success metric","GPU brand","Deployment color"],0,"A well-defined objective guides every later choice."),Q("A capstone needs…",["Only attractive demos","Reproducible evaluation","No baseline"],1,"Baseline and held-out evidence show whether it works."),Q("If a release test fails, you should…",["Mark it passed","Hide it","Fix or report the blocker"],2,"Honest release criteria protect users and quality.")],
"Deliver a repository, reproducible README, dataset description, baseline comparison, held-out evaluation, interface, model card and failure-mode analysis. Demo it and identify three next improvements.",null)
];
// Supplementary videos and animated lessons are credited to original creators.
COURSE[0].video=["Machine learning overview · StatQuest","https://statquest.org/video_index"];
COURSE[4].video=["Statistics video index · StatQuest","https://statquest.org/video_index"];
for(const n of [7,8,9,10,11,12]) COURSE[n-1].video=["Machine learning video index · StatQuest","https://statquest.org/video_index"];
COURSE[14].video=["Generalization · Google for Developers","https://www.youtube.com/watch?v=TyT8i8YIcwI"];
COURSE[16].video=["Introduction to NLP & LLMs · Hugging Face","https://huggingface.co/learn/llm-course/chapter1/1"];
COURSE[19].video=["Hugging Face LLM course · Introduction","https://huggingface.co/learn/llm-course/chapter1/1"];
