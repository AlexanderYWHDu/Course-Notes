---
title: "03 · Least squares, feature maps and regularization"
order: 3
section: "Module 2 · Regression"
---

*Module 2 · pp. 1–43* · [Contents](/courses/ese4170/module-guide/#contents)

## From residuals to a matrix problem

For numerical targets, the prediction of a linear model is $\hat y_i=w_0+\sum_{j=1}^d w_jx_{ij}$. Add a leading one to each input. The prediction vector is $\hat{\mathbf y}=\mathbf X\mathbf w$. The ordinary least squares (OLS) objective is the sum of squared errors,

$$
L(\mathbf w)=\sum_i(\mathbf x_i^T\mathbf w-y_i)^2
=\|\mathbf X\mathbf w-\mathbf y\|_2^2.
$$

Squaring prevents positive and negative residuals from canceling. It also makes a residual of ten cost as much as one hundred residuals of one. This explains sensitivity to outliers.

Expand the product before differentiating,

$$
\begin{aligned}
L&=(\mathbf X\mathbf w-\mathbf y)^T(\mathbf X\mathbf w-\mathbf y)\\
&=\mathbf w^T\mathbf X^T\mathbf X\mathbf w
-2\mathbf w^T\mathbf X^T\mathbf y+\mathbf y^T\mathbf y.
\end{aligned}
$$

The cross terms are transposes of the same scalar. For any constant matrix $A$, differentiating $\sum_{ij}w_iA_{ij}w_j$ with respect to $w_k$ collects contributions from both $i=k$ and $j=k$. Thus the gradient is $(A+A^T)\mathbf w$. Here $A=\mathbf X^T\mathbf X$ is symmetric.

$$
\begin{aligned}
\nabla L&=2\mathbf X^T(\mathbf X\mathbf w-\mathbf y),\\
\nabla^2 L&=2\mathbf X^T\mathbf X,\\
\nabla L=0&\iff\mathbf X^T\mathbf X\mathbf w=\mathbf X^T\mathbf y.
\end{aligned}
$$

These are the **normal equations**. When the columns of $\mathbf X$ are independent,

$$
\boxed{\hat{\mathbf w}=(\mathbf X^T\mathbf X)^{-1}\mathbf X^T\mathbf y}.
$$

## Why this is a global minimum

For every direction $\mathbf v$, $\mathbf v^T\nabla^2L\,\mathbf v=2\|\mathbf X\mathbf v\|^2\ge0$. OLS is convex even when the inverse fails to exist. Full column rank makes this expression strictly positive for every nonzero direction and gives a unique weight vector.

Geometrically, the residual $\mathbf r=\mathbf y-\mathbf X\hat{\mathbf w}$ satisfies $\mathbf X^T\mathbf r=0$. Every available prediction lies in the column space of $\mathbf X$. Moving within that space adds a perpendicular component to the residual,

$$
L(\hat{\mathbf w}+\mathbf v)=\|\mathbf r\|^2+\|\mathbf X\mathbf v\|^2.
$$

This also proves optimality. With an intercept, the column of ones implies $\sum_i r_i=0$. Duplicate columns can give different optimal coefficients with identical fitted values. The pseudoinverse picks the minimum-norm solution. Numerical implementations generally solve a least-squares system directly using QR or SVD.

## Two hand calculations

**A line through three points.** For $(0,1),(1,3),(2,5)$,

$$
\mathbf X=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\quad
\mathbf X^T\mathbf X=\begin{bmatrix}3&3\\3&5\end{bmatrix},\quad
\mathbf X^T\mathbf y=\begin{bmatrix}9\\13\end{bmatrix}.
$$

Subtract $3w_0+3w_1=9$ from $3w_0+5w_1=13$. This gives $w_1=2$ and $w_0=1$. The prediction at $x=3$ is 7. Here the residual vanishes.

**A line that misses every point.** Keep the inputs and change the targets to $(1,4,5)^T$. Now $\mathbf X^T\mathbf y=(10,14)^T$, so $w_1=2$ and $w_0=4/3$. The residual is $(-1/3,2/3,-1/3)^T$. Its entries sum to zero, its inner product with $(0,1,2)^T$ is zero, and SSE is $2/3$. The normal equations require orthogonality even when exact interpolation is impossible.

## Nonlinear input, linear coefficients

Choose basis functions in advance and set $h_{\mathbf w}(\mathbf x)=\boldsymbol\phi(\mathbf x)^T\mathbf w$. The mapped design matrix $\Phi$ has rows $\boldsymbol\phi(\mathbf x_i)^T$. All the OLS calculations survive with $\mathbf X$ replaced by $\Phi$. Module 2 also uses $\mathbf X$ for the expanded matrix.

- In one variable, degree $m$ gives $(1,x,x^2,\ldots,x^m)^T$. A quadratic through $(0,1),(1,4),(2,5)$ satisfies $w_0=1$, $w_1+w_2=3$ and $2w_1+4w_2=4$. Thus $h(x)=1+4x-x^2$. It achieves zero training error on the preceding data.
- In two variables a full degree-two map is $(1,x_1,x_2,x_1^2,x_1x_2,x_2^2)^T$. At $(2,-1)$ the row becomes $[1,2,-1,4,-2,1]$. The interaction term matters.
- A fixed basis such as $\sin x$ still gives a linear model in its coefficient. A learned frequency inside $\sin(wx)$ changes the optimization problem.

The quadratic predicts 4 at $x=3$, while the fitted line predicts $22/3$. Training fit alone cannot settle which extrapolation is better.

## Ridge and Lasso

The course Ridge objective penalizes every coordinate when it writes $\|\mathbf w\|_2^2$,

$$
L_\lambda=\|\mathbf X\mathbf w-\mathbf y\|^2+\lambda\|\mathbf w\|^2,\qquad
(\mathbf X^T\mathbf X+\lambda I)\hat{\mathbf w}_\lambda=\mathbf X^T\mathbf y.
$$

The extra gradient is $2\lambda\mathbf w$. For $\lambda>0$, the Hessian quadratic form is $2\|\mathbf X\mathbf v\|^2+2\lambda\|\mathbf v\|^2>0$ for $\mathbf v\ne0$. Along singular direction $j$ the inverse factor $1/\sigma_j$ becomes $\sigma_j/(\sigma_j^2+\lambda)$. The most unstable directions receive the strongest relative shrinkage.

**Intercept check from practice.** With $x=(-1,0,1)$ and $y=(0,2,4)$, the columns are orthogonal. Then $\mathbf X^T\mathbf X=\operatorname{diag}(3,2)$ and $\mathbf X^T\mathbf y=(6,4)^T$. OLS gives $(2,2)^T$. With $\lambda=1$ and both weights penalized, Ridge gives $(6/4,4/3)^T$. Exempting the intercept replaces $I$ by $\operatorname{diag}(0,1)$ and gives $(2,4/3)^T$.

Lasso uses $\lambda\sum_j|w_j|$. Its corner at zero permits exact zeros. In the scalar problem $(w-a)^2+\lambda|w|$, solving on each side of zero and checking the corner gives $w^*=\operatorname{sign}(a)\max(|a|-\lambda/2,0)$. Ridge gives $a/(1+\lambda)$. For $a=0.4,\lambda=1$, Lasso gives zero and Ridge gives 0.2.

**Scaling check.** Changing feature units changes the coefficient required for the same prediction. Standardize comparable features before penalizing them. Replacing SSE by MSE keeps the unpenalized optimum but changes the relative strength of a fixed penalty. Divide the entire objective by $N$ to preserve the same solution.
