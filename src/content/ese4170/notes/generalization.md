---
title: "05 · Model selection, prediction error and bias–variance"
order: 5
section: "Module 3 · Generalization"
---

*Module 3 · pp. 1–54* · [Contents](/courses/ese4170/module-guide/#contents)

## Why the best fit can lose

A polynomial of degree 20 can reproduce any degree-five fit by setting its extra coefficients to zero. If both minimize unpenalized training SSE exactly, the higher degree cannot have larger optimal training SSE. A contest decided entirely on training error therefore rewards extra flexibility even when it only fits random fluctuations.

For a fixed fitted predictor, the target is the risk on a fresh observation,

$$
R(h)=\mathbb E_{X,Y}[\ell(h(X),Y)],\qquad
\hat R_{\mathrm{train}}(h)=\frac1N\sum_i\ell(h(\mathbf x_i),y_i).
$$

The same observations influenced the fitted model and its training score. A separate sample tests what carries over. Overfitting means fitting accidental details of the training set so closely that performance on new examples suffers. A large training error can instead indicate underfitting, optimization failure or substantial noise.

## Which data decide what?

| Split | Decision it informs | Example |
|---|---|---|
| Training | Fitted parameters and preprocessing statistics | Coefficients, means and scales |
| Validation | Hyperparameters and choice of model | Degree $m$, Ridge $\lambda$, number of neighbors, stopping epoch |
| Test | Performance estimate after choices are fixed | Final MSE or classification score |

A validation set becomes part of the selection process when it is consulted repeatedly. Choosing whichever model scored best on the test set gives that set the role of validation data.

### A reproducible cross-validation calculation

Reserve the test set. Divide the remaining development data into five folds. For each candidate $(m,\lambda)$, fit on four folds and evaluate on the fifth. Rotate the held-out fold. With equal sizes,

$$
\hat R_{\mathrm{CV}}(m,\lambda)=\frac15\sum_{r=1}^5\hat R_{\mathrm{val}}^{(r)}(m,\lambda).
$$

For unequal sizes, weighting fold means by their sizes yields the mean over all held-out observations. Compare candidates on the same folds. The following illustrative values show why one favorable fold can be misleading.

| Model | Training MSE | Five held-out MSEs | Mean |
|---|---:|---|---:|
| A, degree 1 | 4.00 | 4.1, 4.0, 4.4, 4.2, 4.3 | 4.20 |
| B, degree 5 | 0.80 | 1.0, 1.2, 1.3, 1.1, 1.4 | 1.20 |
| C, degree 20 | 0.05 | 0.8, 4.0, 3.2, 4.5, 3.5 | 3.20 |

C wins the first fold. B wins on average. Refit B on all development data and evaluate once on the test set. With five degrees and four penalties, five-fold CV requires $5\times4\times5=100$ fits, plus the final refit.

**Leakage check.** Learn scales, imputation values, PCA directions and feature selections within each training fold. Use those same fitted transformations for that fold’s validation data. A fixed polynomial expansion has no fitted statistics. If rows are repeated measurements from the same person, keep a person’s rows together when the goal is generalization to new people.

### Grid search and random search

Grid search enumerates the Cartesian product of chosen values. Random search samples combinations and can explore more distinct values of an influential parameter with the same budget. If the useful region has sampling probability $p$, independent trials hit it at least once with probability $1-(1-p)^n$.

For $p=0.05$ and a desired probability above 0.95,

$$
0.95^n<0.05
\iff n>\frac{\ln 0.05}{\ln 0.95}\approx58.404.
$$

The inequality reverses because the denominator is negative. **59** is the smallest integer. The slides’ recommendation of 60 is sufficient. The calculation requires a 5% probability mass under the sampling distribution, which can differ from 5% of the geometric volume.

## Regression metrics

For residuals $e_i=y_i-\hat y_i$,

$$
\mathrm{MSE}=\frac1N\sum_i e_i^2,\quad
\mathrm{RMSE}=\sqrt{\mathrm{MSE}},\quad
\mathrm{MAE}=\frac1N\sum_i|e_i|.
$$

With residuals $1,-2,3$, MSE is $14/3$, RMSE is about $2.16$, and MAE is 2. MAE and RMSE have the original target units. RMSE places more weight on the largest errors.

$$
R^2=1-\frac{\sum_i(y_i-\hat y_i)^2}{\sum_i(y_i-\bar y)^2}.
$$

The denominator measures the error from predicting the evaluation-set mean. For $y=(1,2,3)$ and $\hat y=(0,0,0)$, SSE is 14 and total variation is 2. Thus $R^2=-6$. An OLS fit with an intercept evaluated on its own nonconstant training targets can always match the mean baseline, giving $0\le R^2\le1$. Held-out predictions can do worse. For constant targets the displayed ratio is undefined.

## Deriving the bias–variance decomposition

Fix the test input $\mathbf x$. Imagine drawing a new training set $\mathcal D$ many times, fitting the same learning algorithm each time and recording its prediction $H=h(\mathbf x,\mathcal D)$. Let $\bar h=\mathbb E_{\mathcal D}H$ and write the new target as $Y=f(\mathbf x)+Z$, with zero-mean test noise of variance $\sigma^2$ independent of training. Then

$$
Y-H=(f(\mathbf x)-\bar h)+(\bar h-H)+Z.
$$

The first term is constant, the second has mean zero and the third has mean zero. The product of the last two has expectation zero by independence. Squaring and taking expectations leaves

$$
\boxed{\mathbb E[(Y-H)^2]=
(\bar h-f(\mathbf x))^2+\mathbb E[(H-\bar h)^2]+\sigma^2}.
$$

Bias is the signed difference $\bar h-f(\mathbf x)$. Its **square** enters MSE. Variance describes movement of predictions across training sets at the same input.

**Numerical check.** Suppose two equally likely training sets produce predictions 2 and 6, the true mean is 5, and noise variance is 1. The average prediction is 4. Bias squared is 1 and variance is 4. Expected MSE is $1+4+1=6$. Directly, averaging the noiseless squared errors gives $(9+1)/2=5$, then noise adds 1.

## Diagnosing the examples in the slides

The following classification gaps are practical clues. They do not measure the exact terms in the squared-error identity.

| Train / held-out error | Assumed attainable error | Interpretation | Useful next experiment |
|---|---:|---|---|
| 1% / 11% | Near 0% | Large generalization gap | More representative data or stronger regularization |
| 15% / 16% | Near 0% | High error already on training | Increase capacity or improve optimization |
| 15% / 30% | Near 0% | Both problems are plausible | Address fit and check generalization again |
| 0.5% / 1% | Near 0% | Both errors small | Check remaining mistakes and their cost |
| 15% / 30% | 14% | Only 1 point above the training benchmark, 15-point gap | Focus on generalization first |

Raising $\lambda$, limiting tree depth, increasing $K$ in KNN or stopping a network earlier can reduce sensitivity to training noise. Too much smoothing can hide real structure. Cross-validation helps locate that tradeoff.
