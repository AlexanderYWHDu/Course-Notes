---
title: "07 · Logistic regression and cross-entropy"
order: 7
section: "Module 4 · Classification"
---

*Module 4 · pp. 69–91 · reading section* · [Contents](/courses/ese4170/module-guide/#contents)

## From a score to a probability

Use labels $y_i\in\{0,1\}$. Define $a_i=\mathbf w^T\mathbf x_i$ and $p_i=P(y_i=1\mid\mathbf x_i)=\sigma(a_i)$, where

$$
\sigma(a)=\frac1{1+e^{-a}},\qquad
\frac{p}{1-p}=e^a,\qquad \ln\frac p{1-p}=\mathbf w^T\mathbf x.
$$

The model is linear in the log odds. Increasing coordinate $x_j$ by one with other features fixed multiplies the odds by $e^{w_j}$. The probability change depends on the starting point. The sigmoid is steepest near zero and flat near either extreme.

For threshold $\tau$, predict 1 when $\mathbf w^T\mathbf x\ge\ln[\tau/(1-\tau)]$. At $\tau=0.5$, score zero predicts 1. The perceptron’s strict positive convention handles zero differently. Raising $\tau$ can only decrease or preserve the set of predicted positives.

## Why the loss takes this form

The Bernoulli likelihood for one example is $p_i^{y_i}(1-p_i)^{1-y_i}$. With $y_i=1$ only the first factor survives. With $y_i=0$ only the second survives. Assuming conditionally independent labels, multiply across rows and take negative logs,

$$
E(\mathbf w)=-\sum_i[y_i\ln p_i+(1-y_i)\ln(1-p_i)].
$$

A true positive with predicted probability 0.9 contributes $-\ln0.9\approx0.105$. With probability 0.01 the same point contributes $4.605$. This loss penalizes confidently wrong predictions heavily.

## Why the sigmoid derivative disappears

For one observation, use the chain $E_i\to p_i\to a_i\to\mathbf w$ in reverse differentiation,

$$
\begin{aligned}
\frac{\partial E_i}{\partial p_i}
&=-\frac{y_i}{p_i}+\frac{1-y_i}{1-p_i}
=\frac{p_i-y_i}{p_i(1-p_i)},\\
\frac{dp_i}{da_i}
&=\frac{e^{-a_i}}{(1+e^{-a_i})^2}=p_i(1-p_i),\\
\nabla_{\mathbf w}a_i&=\mathbf x_i.
\end{aligned}
$$

The first two factors cancel down to $p_i-y_i$. Therefore

$$
\nabla E=\mathbf X^T(\mathbf p-\mathbf y),\qquad
\boxed{\mathbf w_{\mathrm{new}}=\mathbf w+\eta\sum_i(y_i-p_i)\mathbf x_i}.
$$

Sequential training uses one term and recomputes the next probability. The formula above uses the summed loss. A mean loss also divides the gradient by $N$.

The Hessian is $\mathbf X^T D\mathbf X$ with $D_{ii}=p_i(1-p_i)\ge0$. It is PSD, so the objective is convex. Unlike OLS, the stationarity equation involves probabilities that depend nonlinearly on the unknown weights. On strictly separable data, scaling a separating vector can send cross-entropy toward zero without a finite minimizer.

## One batch update from the practice set

Take $(\mathbf x_1,y_1)=((1,0)^T,0)$ and $(\mathbf x_2,y_2)=((1,2)^T,1)$. Start at zero with $\eta=0.4$. Both probabilities are $0.5$, and $E=2\ln2$.

$$
\begin{aligned}
\nabla E&=0.5(1,0)^T-0.5(1,2)^T=(0,-1)^T,\\
\mathbf w_{\mathrm{new}}&=(0,0)^T-0.4(0,-1)^T=(0,0.4)^T.
\end{aligned}
$$

The intercept contributions cancel. The slope contributions do not. At $\mathbf x=(1,1)^T$ the new probability is $\sigma(0.4)\approx0.5987$, giving class 1.

**Sequential comparison.** The first observation alone moves the weights to $(-0.2,0)^T$. The second now has probability $\sigma(-0.2)\approx0.450166$. Adding $0.4(1-0.450166)(1,2)^T$ yields $(0.019934,0.439867)^T$. Changing the update timing changes the predictions used to calculate the gradients.

## Regularization and multiclass reading

Adding $\lambda\|\mathbf w\|^2$ adds $2\lambda\mathbf w$ to the gradient. When the slides write $C=1/\lambda$, increasing $C$ weakens this penalty. Check the exact normalization and whether the intercept is exempt. A nonlinear map can curve the decision boundary while keeping the score linear in the fitted coefficients.

The final pages introduce multinomial logistic regression. For $K$ mutually exclusive classes, assign one score per class and normalize them jointly,

$$
z_k=\mathbf w_k^T\mathbf x,\quad p_k=\frac{e^{z_k}}{\sum_j e^{z_j}},\quad
E=-\sum_i\sum_k y_{ik}\ln p_{ik}.
$$

A one-hot target selects just the negative log probability of the true class. For scores $(0,\ln2,\ln3)$ the probabilities are $(1/6,2/6,3/6)$. If the target is class 2, the loss is $\ln3$. Subtracting the largest score from every score leaves all probabilities unchanged and avoids large exponentials.

For one example with true class $c$, write $E_i=-z_c+\ln\sum_j e^{z_j}$. Differentiating gives $p_k-y_{ik}$, so the class-$k$ weight gradient is $\sum_i(p_{ik}-y_{ik})\mathbf x_i$. The slides include this extension as reading. The binary algorithm alone produces one probability for two classes.

**Check.** A correctly classified positive with $p=0.8$ still contributes $0.2\eta\mathbf x$ to the update. A correctly classified perceptron example contributes zero. A sigmoid network trained with half squared error keeps a further factor $p(1-p)$.
