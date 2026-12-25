---
title: "06 · Classification, metrics and the perceptron"
order: 6
section: "Module 4 · Classification"
---

*Module 4 · pp. 1–68* · [Contents](/courses/ese4170/module-guide/#contents)

## Scores, decisions and boundaries

A discriminant $g_k(\mathbf x)$ assigns a score to class $\mathcal C_k$. The prediction is the index $\arg\max_k g_k(\mathbf x)$. The maximum itself is a score. A decision region contains all inputs assigned to one class, and adjacent regions meet where winning scores tie. With two classes, compare $g_1-g_2$ to zero.

A generative classifier such as Naïve Bayes models $P(\mathcal C_k)$ and $p(\mathbf x\mid\mathcal C_k)$. A discriminative classifier learns a decision rule or posterior directly. A perceptron produces a signed score. Logistic regression gives a probability.

For $K$ classes, one-vs-rest trains $K$ binary classifiers and compares their scores. One-vs-one trains $K(K-1)/2$ pairwise models and typically combines votes. Both counts happen to equal three for three classes. For five classes they are five and ten.

## Reading the confusion matrix

In these slides **rows are predictions** and **columns are actual labels**. Check the axis labels before using a table from another source.

| Prediction | Actual positive | Actual negative |
|---|---:|---:|
| Positive | TP | FP |
| Negative | FN | TN |

$$
\mathrm{Accuracy}=\frac{TP+TN}{N},\quad
P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN}.
$$

Precision conditions on predicted positives. Recall, or sensitivity, conditions on actual positives. Specificity is $TN/(TN+FP)$. Error rate is one minus accuracy.

$$
F_1=\frac{2PR}{P+R}=\frac{2TP}{2TP+FP+FN},\qquad
F_\beta=\frac{(1+\beta^2)PR}{\beta^2P+R}.
$$

Increasing $\beta$ above one emphasizes recall. When a denominator vanishes, state the reporting convention.

**Same accuracy, different behavior.** Using the slide counts,

| TP, FP, FN, TN | Accuracy | Precision | Recall | F1 |
|---|---:|---:|---:|---:|
| 90, 10, 10, 90 | 90% | 90% | 90% | 90% |
| 10, 10, 10, 170 | 90% | 50% | 50% | 50% |
| 20, 20, 0, 160 | 90% | 50% | 100% | 66.7% |

The last two rows concern the same number of positives. The final classifier catches ten more and introduces ten additional false alarms. Accuracy hides that exchange.

**Multiclass extension from project review.** Treat each class as positive in turn. Macro-F1 averages the resulting class F1 scores equally. With class scores $0.9,0.8,0.1$, macro-F1 is $0.6$. Weighted F1 weights by class counts. Micro-F1 pools counts first and equals accuracy in ordinary single-label multiclass classification over all classes. Macro-F1 makes failure on a rare class easier to see.

## Perceptron prediction and loss

With $\mathbf x=[1,x_1,\ldots,x_d]^T$ and $y\in\{-1,+1\}$, the slides predict $+1$ when $s=\mathbf w^T\mathbf x>0$ and $-1$ otherwise. The boundary is $w_0+\sum_j w_jx_j=0$. In two dimensions its slope is $-w_1/w_2$ when $w_2\ne0$.

A wrong positive example has $s\le0$. A wrong negative example has $s>0$. Both imply $ys\le0$. The converse has a tie exception. A negative example with score zero is correct under this convention. Build the mistake set $M$ by comparing predictions with labels.

$$
E_p(\mathbf w)=-\sum_{i\in M}y_i\mathbf w^T\mathbf x_i,\qquad
\nabla E_p=-\sum_{i\in M}y_i\mathbf x_i
$$

The derivative applies within a region where the mistake set is fixed. At zero margin the piecewise-linear loss has a kink. The training rule chooses a subgradient according to the tie convention. In particular, at $\mathbf w=0$ the criterion can be zero even while positives are misclassified. Stop after a mistake-free pass when seeking perfect separation.

## Why the update points the right way

For one mistake, take $\mathbf w'=\mathbf w+\eta y_i\mathbf x_i$. The signed score of that same example becomes

$$
y_i\mathbf w'^T\mathbf x_i=y_i\mathbf w^T\mathbf x_i+\eta\|\mathbf x_i\|^2.
$$

It always improves for a nonzero example and positive learning rate. A different example can move the wrong way because the cross term uses $\mathbf x_i^T\mathbf x_j$. This explains why several passes may be needed.

- **Sequential training** updates immediately after each mistake. The next prediction uses the new weights.
- **Batch training** forms $M$ with one frozen vector and then takes $\mathbf w'=\mathbf w+\eta\sum_{i\in M}y_i\mathbf x_i$.
- An **epoch** is a complete pass through the observations. Its number of updates depends on the protocol.

## The OR trace from class

Use the order $(0,0),(0,1),(1,0),(1,1)$ with labels $-1,+1,+1,+1$, zero initial weights and $\eta=0.1$. Each weight tuple below includes the intercept.

| Pass | Input | Score before update | Action | Weights after |
|---:|---|---:|---|---|
| 1 | 00 | 0 | Correct negative | $(0,0,0)$ |
| 1 | 01 | 0 | Add $(0.1,0,0.1)$ | $(0.1,0,0.1)$ |
| 1 | 10 | 0.1 | Correct | $(0.1,0,0.1)$ |
| 1 | 11 | 0.2 | Correct | $(0.1,0,0.1)$ |
| 2 | 00 | 0.1 | Subtract $(0.1,0,0)$ | $(0,0,0.1)$ |
| 2 | 01 | 0.1 | Correct | $(0,0,0.1)$ |
| 2 | 10 | 0 | Add $(0.1,0.1,0)$ | $(0.1,0.1,0.1)$ |
| 2 | 11 | 0.3 | Correct | $(0.1,0.1,0.1)$ |
| 3 | 00 | 0.1 | Subtract $(0.1,0,0)$ | $(0,0.1,0.1)$ |

The remaining scores in pass 3 are $0.1,0.1,0.2$. Pass 4 makes no mistakes. Restarting from zero in **batch** mode gives three initial mistakes and the first update $0.1[(1,0,1)+(1,1,0)+(1,1,1)]=(0.3,0.2,0.2)$. The next three passes each correct only the intercept by $-0.1$, yielding $(0,0.2,0.2)$. The two fits classify all four inputs identically.

## Separability and XOR

For XOR on $\{0,1\}^2$, the positive points require $w_0+w_1>0$ and $w_0+w_2>0$. Adding gives $2w_0+w_1+w_2>0$. The negatives require $w_0\le0$ and $w_0+w_1+w_2\le0$. Their sum contradicts the first pair. A single affine score cannot solve XOR.

For strictly separable finite data the sequential perceptron converges after finitely many mistakes. To see why, start at zero and let a unit separator $\mathbf u$ achieve signed scores at least $\gamma>0$ with $\|\mathbf x_i\|\le R$. After $M$ mistakes, $\mathbf u^T\mathbf w\ge M\eta\gamma$. Each mistake adds at most $\eta^2R^2$ to the squared norm because the cross term is nonpositive. Thus $M\eta\gamma\le\eta R\sqrt M$, giving $M\le(R/\gamma)^2$.

Without separation, the algorithm can cycle. A voted perceptron combines the signs of past predictors weighted by their survival times. An averaged perceptron averages weight vectors before taking a sign. A nonlinear feature map or an MLP can change what is separable.
