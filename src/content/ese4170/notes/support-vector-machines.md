---
title: "09 · Support vector machines, margins and kernels"
order: 9
section: "Module 5 · SVMs"
---

*Module 5 · pp. 1–14 and 44–73* · [Contents](/courses/ese4170/module-guide/#contents)

## Why the distance needs a denominator

Write $s(\mathbf x)=\mathbf w^T\boldsymbol\phi(\mathbf x)+b$, denoted $y(\mathbf x)$ in the slides. Use labels $y_i\in\{-1,+1\}$. The intercept $b$ is separate, so the length of the normal is $\|\mathbf w\|$.

Let $\mathbf u=\boldsymbol\phi(\mathbf x)$. Move a signed distance $r$ along the unit normal toward the boundary. Substituting $\mathbf u-r\mathbf w/\|\mathbf w\|$ into the plane equation yields $s(\mathbf x)-r\|\mathbf w\|=0$. Therefore

$$
r=\frac{s(\mathbf x)}{\|\mathbf w\|},\qquad
\gamma=\min_i\frac{y_i s(\mathbf x_i)}{\|\mathbf w\|}.
$$

Multiplying $\mathbf w,b$ by the same positive constant leaves the boundary and geometric distances unchanged. On separable data, scale so that the smallest functional margin $y_i s_i$ is one. Then the nearest distance from the center plane is $1/\lVert\mathbf w\rVert$ and the full width between the two supporting planes is $2/\|\mathbf w\|$. With normal $(3,4)^T$ these are 0.2 and 0.4.

## From the hard-margin primal to the dual

Maximizing the nearest distance under this scaling is equivalent to

$$
\min_{\mathbf w,b}\frac12\|\mathbf w\|^2
\quad\text{subject to}\quad y_i(\mathbf w^T\boldsymbol\phi_i+b)-1\ge0
$$

for every $i$, with $\boldsymbol\phi_i=\boldsymbol\phi(\mathbf x_i)$. One constraint gives one multiplier $a_i\ge0$,

$$
L_P=\frac12\mathbf w^T\mathbf w-
\sum_i a_i[y_i(\mathbf w^T\boldsymbol\phi_i+b)-1].
$$

The two stationarity equations are

$$
\mathbf w=\sum_i a_i y_i\boldsymbol\phi_i,\qquad
\sum_i a_i y_i=0.
$$

The second arises because $b$ is free and unpenalized. Define $\mathbf v=\sum_i a_i y_i\boldsymbol\phi_i$. After the $b$ term vanishes, the remaining expression is $\tfrac12\|\mathbf w\|^2-\mathbf w^T\mathbf v+\sum_i a_i$. At $\mathbf w=\mathbf v$ the first two terms combine to $-\tfrac12\|\mathbf v\|^2$. Expanding that square gives

$$
\boxed{L_D(\mathbf a)=\sum_i a_i-\frac12\sum_{i,j}a_i a_j y_i y_j k(\mathbf x_i,\mathbf x_j)}.
$$

Maximize this subject to $\mathbf a\ge0$ and $\sum_i a_i y_i=0$. The kernel is $k(\mathbf x_i,\mathbf x_j)=\boldsymbol\phi_i^T\boldsymbol\phi_j$.

## Recovering a classifier

Complementary slackness gives $a_i(y_i s_i-1)=0$. A point strictly outside the margin has $a_i=0$. A nonzero multiplier identifies a support vector on the hard margin. A redundant point can lie on the margin with zero multiplier.

For a hard-margin support vector $s$, $y_s s(\mathbf x_s)=1$ implies $s(\mathbf x_s)=y_s$ because $y_s=\pm1$. Thus

$$
b=y_s-\sum_j a_j y_j k(\mathbf x_j,\mathbf x_s),\qquad
s(\mathbf x)=\sum_j a_j y_j k(\mathbf x_j,\mathbf x)+b.
$$

Average valid estimates of $b$ to reduce numerical error. Classify by the sign of the final score.

### Full two-point solution

Take $(-2,-1)$ and $(2,+1)$ as scalar-input, label pairs. The constraints are $2w-b\ge1$ and $2w+b\ge1$. Adding them gives $w\ge1/2$, and the smallest norm occurs at $w=1/2,b=0$.

In the dual, $-a_1+a_2=0$ gives $a_1=a_2=a$. The stationarity expression for $w$ gives $4a$. Therefore

$$
L_D=2a-\tfrac12(4a)^2=2a-8a^2,\qquad
L_D'=2-16a.
$$

The optimum is $a=1/8$. Both observations support the boundary. The primal and dual values are $1/8$, the geometric margin is 2, and the full width is 4. At $x=-1$, $s=-0.5$, so the point is on the negative side even though it lies inside the margin band.

## Soft margins and the meaning of C

For overlapping data, introduce one slack per point,

$$
\min_{\mathbf w,b,\boldsymbol\xi}
\frac12\|\mathbf w\|^2+C\sum_i\xi_i,\quad
y_is_i\ge1-\xi_i,\quad \xi_i\ge0.
$$

For $C>0$ the least costly feasible slack is $\xi_i=\max(0,1-y_i s_i)$. This is hinge loss.

| Signed score $y_i s_i$ | Slack | Interpretation |
|---|---:|---|
| 1.4 | 0 | Correct, outside margin |
| 1 | 0 | On a supporting plane |
| 0.4 | 0.6 | Correct, inside margin |
| 0 | 1 | On decision boundary |
| −0.3 | 1.3 | Wrong side |

Use $a_i$ for the relaxed margin and $\mu_i$ for $\xi_i\ge0$. Differentiating with respect to $\xi_i$ gives $C-a_i-\mu_i=0$. Since both multipliers are nonnegative, the dual now has $0\le a_i\le C$. Its quadratic objective stays the same.

- $a_i=0$ implies zero slack and $y_i s_i\ge1$.
- $0<a_i<C$ implies $\mu_i>0$, so $\xi_i=0$ and $y_i s_i=1$. Use these free support vectors for the simple bias formula.
- $a_i=C$ allows $y_i s_i\le1$. A capped multiplier alone does not prove misclassification.

Larger $C$ makes violations expensive relative to the norm penalty. Dividing the objective by $C$ reveals a norm coefficient $1/(2C)$. This accounts for the opposite directions of $C$ and a direct regularization coefficient $\lambda$.

## The kernel trick by expansion

For $\mathbf x=(x_1,x_2)^T$, choose $\boldsymbol\phi(\mathbf x)=(x_1^2,\sqrt2x_1x_2,x_2^2)^T$. Then

$$
\boldsymbol\phi(\mathbf x)^T\boldsymbol\phi(\mathbf u)
=x_1^2u_1^2+2x_1x_2u_1u_2+x_2^2u_2^2
=(\mathbf x^T\mathbf u)^2.
$$

The $\sqrt2$ appears twice in the dot product. For $(1,2)$ and $(3,-1)$ the kernel is $(3-2)^2=1$. The expanded calculation gives $9-12+4=1$. Both training and prediction can use the cheaper expression.

| Kernel | Form | Effect |
|---|---|---|
| Linear | $\mathbf x^T\mathbf u$ | Affine separation in input space |
| Polynomial | $(\mathbf x^T\mathbf u+c)^m$ | Interactions up to degree $m$ for $c>0$ and positive integer $m$ |
| Gaussian RBF | $\exp(-\gamma\lVert\mathbf x-\mathbf u\rVert^2)$ | Larger positive $\gamma$ gives narrower neighborhoods |

A valid real inner-product kernel is symmetric and produces a PSD Gram matrix for every finite sample, since $\mathbf c^TK\mathbf c=\|\sum_i c_i\boldsymbol\phi_i\|^2$. Nonnegative multiples, sums, pointwise products and common input transformations preserve validity. So do polynomials with nonnegative coefficients applied to a valid kernel. The sigmoid expression $\tanh(\eta\mathbf x^T\mathbf u+\theta)$ needs care because arbitrary parameter choices need not produce PSD matrices.

**Check.** For $\mathbf w=(3,4)$ and a point with score 10 and label $-1$, the signed distance is 2, the class-corrected distance is $-2$, and the optimal slack is 11. Slack uses the functional score before distance normalization.
