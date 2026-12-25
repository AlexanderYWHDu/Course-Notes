---
title: "Module guide and notation"
order: 0
section: "Start here"
---

*Study notes · Modules 1–9*

A useful way to connect the course is to ask three questions about each method. What can it represent? What quantity does training optimize? How do we know whether it generalizes?

[Contents](#contents) · [Notation](#notation-across-modules) · [Calculation guide](/courses/ese4170/quick-reference/)

## Reading guide

- **For the mathematics**, start with 01–04, then work through 08 and 09 together.
- **For training algorithms**, compare the OR trace in 06, the logistic update in 07 and the two backward passes in 10.
- **For classification by hand**, review the confusion matrix in 06, then solve the neighborhood, probability and split calculations in 11–13.
- **For unsupervised learning**, work through the ten-point example in 14, trace density and linkage in 15, then use the eigenvalue and Lagrangian methods from 01 and 08 to derive PCA in 16.
- **For review**, use the calculation guide at the end. It compares four updates on the same observation and includes fourteen questions with answers.

## Contents

| Note | Topic | Source pages |
|---|---|---|
| 01 | [Learning problems and linear algebra](/courses/ese4170/learning-and-linear-algebra/) | Module 1 · pp. 1–48 |
| 02 | [Convexity and gradient descent](/courses/ese4170/gradient-descent/) | Module 1 · pp. 49–96 |
| 03 | [Least squares, feature maps and regularization](/courses/ese4170/least-squares/) | Module 2 · pp. 1–43 |
| 04 | [Likelihood, Bayes’ rule and MAP estimation](/courses/ese4170/likelihood-and-bayes/) | Module 2 · pp. 44–67 · connection to Module 7 |
| 05 | [Model selection, prediction error and bias–variance](/courses/ese4170/generalization/) | Module 3 · pp. 1–54 |
| 06 | [Classification, metrics and the perceptron](/courses/ese4170/linear-classifiers/) | Module 4 · pp. 1–68 |
| 07 | [Logistic regression and cross-entropy](/courses/ese4170/logistic-regression/) | Module 4 · pp. 69–91 · reading section |
| 08 | [Constrained optimization, KKT and duality](/courses/ese4170/lagrangian-and-kkt/) | Module 5 · pp. 15–43 · foundation for the SVM dual |
| 09 | [Support vector machines, margins and kernels](/courses/ese4170/support-vector-machines/) | Module 5 · pp. 1–14 and 44–73 |
| 10 | [Multilayer perceptrons and backpropagation](/courses/ese4170/neural-networks/) | Module 6 · pp. 1–48 · operations and training algorithms |
| 11 | [Nearest neighbors and the curse of dimensionality](/courses/ese4170/nearest-neighbors/) | Module 7 · pp. 1–23 |
| 12 | [Naïve Bayes, smoothing and text classification](/courses/ese4170/naive-bayes/) | Module 7 · pp. 24–43 |
| 13 | [Decision trees, information gain and random forests](/courses/ese4170/trees-and-forests/) | Module 8 · pp. 1–39 |
| 14 | [Clustering and K-means](/courses/ese4170/k-means/) | Module 9 · pp. 1–16 |
| 15 | [DBSCAN and hierarchical clustering](/courses/ese4170/density-and-hierarchical-clustering/) | Module 9 · pp. 17–29 |
| 16 | [Principal component analysis](/courses/ese4170/principal-component-analysis/) | Module 9 · pp. 30–41 · connections to Modules 1, 5 and 7 |
| Review | [Calculation guide](/courses/ese4170/quick-reference/) | Modules 1–9 |

## Notation across modules

| Symbol | Usual meaning | Watch for |
|---|---|---|
| $N,d$ | Observations and raw input dimension | An intercept adds one column |
| $\mathbf x_i,\mathbf X$ | Column input and design matrix with examples as rows | SVM keeps $b$ separate |
| $y_i,\hat y_i$ | Observed target and prediction | MLP uses $t_k$ for the target and $y_k$ for output |
| $\eta,\lambda$ | Step size and regularization strength | In KKT, $\lambda_i$ is a constraint multiplier |
| $K,C$ | Context-dependent counts or constants | $K$ counts neighbors in KNN or centers in K-means, and $C$ prices slack in SVM |
| $\ln,\log_2$ | Natural log and base-two log | Cross-entropy uses natural logs here and tree entropy uses bits |

Page references follow the PDF page order of the nine course slide decks. Worked problems combine the slides, earlier explanations, mock-midterm solutions and reconstructed practice. The reconstructed examples are study exercises. Their original exam wording was unavailable. Extra calculations make assumptions and rounding explicit. Keep full precision until the final step.
