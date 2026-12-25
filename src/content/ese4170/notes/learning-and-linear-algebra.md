---
title: "01 · Learning problems and linear algebra"
order: 1
section: "Module 1 · Foundations"
---

*Module 1 · pp. 1–48* · [Contents](/courses/ese4170/module-guide/#contents)

## What exactly is being learned?

In the rectangle game, an unknown axis-aligned rectangle assigns $+1$ to points inside it and $-1$ to points outside it. Suppose the observed positives are $(1,2)$ and $(3,4)$, and the negatives are $(0,0)$ and $(6,6)$. Both $[1,3]\times[2,4]$ and $[1,5]\times[1,5]$ fit every observation. They disagree at $(4,3)$.

This is the central difficulty of supervised learning. Training labels constrain a rule only at the points we have seen. Choosing axis-aligned rectangles already encodes an assumption about what will happen elsewhere. A learning algorithm can then choose, for instance, the smallest rectangle containing all positives. In the noiseless game this rule never extends beyond the target rectangle, but it can miss future positives near the edges.

The same pieces appear in loan approval and iris classification. An example has measured features $\mathbf x$, a target $y$, and a predicted value $\hat y$. Replacing a four-feature iris measurement by its species name is classification. Predicting a petal length from the other measurements is regression. The problem changes when the target changes, even with the same table.

| Symbol | Meaning | Rectangle game |
|---|---|---|
| $\mathcal D=\{(\mathbf x_i,y_i)\}_{i=1}^N$ | Labeled observations | Points with signs |
| $f$ | Unknown target rule in a noiseless setting | Membership in the true rectangle |
| $\mathcal H$ | Hypotheses allowed by the model | Axis-aligned rectangles |
| $h_{\mathbf w}$ | One candidate predictor | Four specific edge locations |
| $\ell(\hat y,y)$ | Cost for one prediction | One for a wrong sign, zero otherwise |
| $L(\mathbf w)$ | Training objective | Total mistakes, possibly with a penalty |

A common fitting rule is empirical risk minimization,

$$
\hat{\mathbf w}\in\arg\min_{\mathbf w}
\frac1N\sum_{i=1}^N\ell(h_{\mathbf w}(\mathbf x_i),y_i).
$$

The **minimum** is a number. The **argmin** gives the parameter choices achieving that number. The set can contain several elements, as the rectangles illustrate. With noise, samples at the same input can have different labels. Under squared loss the ideal prediction is the conditional mean.

## What feedback is available?

- **Supervised learning** uses known targets. These may be continuous, categorical or encoded as vectors.
- **Unsupervised learning** uses inputs alone. Clustering groups examples, density estimation models where they occur, and dimensionality reduction finds a lower-dimensional representation.
- **Semi-supervised learning** combines a labeled subset with unlabeled observations, relying on some relationship between input structure and labels.
- **Reinforcement learning** chooses actions and learns from rewards that may arrive later. An action can affect future observations.

AI includes learning as well as methods based on explicit rules. Deep learning uses multiple learned layers. Architecture and feedback answer different questions, so a deep network can be used in several of these settings.

## Shapes before arithmetic

Treat vectors as columns. For $d$ raw features, an affine predictor can absorb its intercept into the feature vector,

$$
\mathbf x_i=[1,x_{i1},\ldots,x_{id}]^T,\quad
\mathbf w=[w_0,w_1,\ldots,w_d]^T,\quad
h_{\mathbf w}(\mathbf x_i)=\mathbf x_i^T\mathbf w.
$$

Stack the transposed examples as **rows**. Then $\mathbf X$ is $N\times(d+1)$, $\mathbf X\mathbf w$ is $N\times1$, and $\mathbf X^T\mathbf X$ is $(d+1)\times(d+1)$. The inner product $\mathbf x^T\mathbf y$ is a scalar. The outer product $\mathbf x\mathbf y^T$ is a matrix. Transposing reverses multiplication order, $(AB)^T=B^TA^T$.

The dot product is $\|\mathbf x\|_2\|\mathbf y\|_2\cos\theta$. A zero dot product means orthogonality. For nonzero $\mathbf u$, projecting $\mathbf x$ onto its direction gives $\mathbf u(\mathbf u^T\mathbf x)/(\mathbf u^T\mathbf u)$. This is the one-column version of least squares.

A norm is nonnegative, vanishes only at zero, scales by the absolute value of a scalar, and satisfies the triangle inequality. For $[3,-4]^T$ the $L^1$, $L^2$ and $L^\infty$ norms are $7,5,4$. Applying a norm to the difference of two vectors gives a distance. The squared Euclidean norm is convenient for optimization but fails the triangle inequality, as $4>1+1$ for the squared distances from 0 to 2 via 1.

## Eigenvalues, definiteness and curvature

For a square matrix, $A\mathbf v=\lambda\mathbf v$ with $\mathbf v\ne0$ means that the direction is preserved up to scale. A nonzero solution of $(A-\lambda I)\mathbf v=0$ exists precisely when the matrix is singular. This explains the determinant equation.

For $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$, the two-by-two determinant rule gives

$$
\det(A-\lambda I)=(2-\lambda)^2-1=(\lambda-1)(\lambda-3).
$$

At $\lambda=1$ the equations reduce to $v_1+v_2=0$. At $\lambda=3$ they give $v_1=v_2$. Normalize to get $\mathbf q_1=(1,-1)^T/\sqrt2$ and $\mathbf q_2=(1,1)^T/\sqrt2$. With $Q=[\mathbf q_1,\mathbf q_2]$, orthogonality gives $Q^{-1}=Q^T$ and

$$
A=Q\operatorname{diag}(1,3)Q^T,\qquad
\mathbf v^TA\mathbf v=u_1^2+3u_2^2,\quad \mathbf u=Q^T\mathbf v.
$$

The last identity explains why signs of eigenvalues settle definiteness for real symmetric matrices. A positive definite matrix has positive quadratic form for every nonzero vector. Positive semidefinite (PSD) allows zero. Mixed signs give an indefinite form. A diagonal Hessian already displays its eigenvalues. For a general symmetric matrix, positive diagonal entries alone do not suffice. The matrix with diagonal entries 1 and off-diagonal entries 2 has eigenvalues 3 and $-1$.

For a larger determinant, expand along row $i$ using $\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$, where $A_{ij}$ deletes row $i$ and column $j$. A row containing zeros saves arithmetic. Also $\det(AB)=\det A\det B$ and $\det A^T=\det A$.

## Why singular values appear in regression

A rectangular design matrix has an SVD $\mathbf X=U\Sigma V^T$ with orthogonal factors and nonnegative singular values. Consequently,

$$
\mathbf X^T\mathbf X=V\Sigma^T\Sigma V^T,\qquad
\mathbf X\mathbf X^T=U\Sigma\Sigma^TU^T.
$$

Both products have the same nonzero eigenvalues $\sigma_j^2$. If $\mathbf X\mathbf v=0$ for a nonzero vector, adding it to the weights changes no fitted value. A very small singular value gives nearly the same effect, so a small change in the data can move the estimated weights a long way.

**Check.** Can a $4\times6$ design matrix give a unique unconstrained OLS weight vector? Its rank is at most four. At least two independent directions leave predictions unchanged.
