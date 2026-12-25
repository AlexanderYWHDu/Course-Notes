---
title: "16 · Principal component analysis"
order: 16
section: "Module 9 · Clustering & PCA"
---

*Module 9 · pp. 30–41 · connections to Modules 1, 5 and 7* · [Contents](/courses/ese4170/module-guide/#contents)

## What PCA preserves

In the iris table on p. 32, feature 5 equals 100 for every row. Its mean is large but its variance is zero. Subtracting its mean turns the column into zeros. Removing it loses no information about differences between observations.

Dropping columns is feature selection. Principal component analysis (PCA) constructs new features as linear combinations of the old ones. This matters when two measurements vary together. If every point satisfies $x_2=x_1$, each original coordinate varies, but one diagonal coordinate represents all variation. PCA finds such directions without using labels.

Dimensionality reduction can make high-dimensional data easier to visualize, reduce computation and lessen some distance problems in KNN. The quantity PCA preserves is projected variance. A low-variance direction can still be important for classifying rare examples.

## Center first and keep track of dimensions

Use $n$ observations with $d$ features. Treat $\mathbf x_i$ as a column and stack transposed observations as rows of $\mathbf X_{\rm raw}$. Compute the feature means and centered matrix,

$$
\bar{\mathbf x}=\frac1n\sum_i\mathbf x_i,\qquad
\mathbf X=\mathbf X_{\rm raw}-\mathbf 1_n\bar{\mathbf x}^{T}.
$$

The columns of $\mathbf X$ have mean zero. Centering subtracts each column mean. Standardization additionally divides by the corresponding standard deviation. Different feature units can change PCA directions, so choose scaling based on what variation should count. Remove constant columns before dividing by their standard deviations.

| Object | Shape | Meaning |
|---|---|---|
| $\mathbf X$ | $n\times d$ | Centered observations |
| $\mathbf X^T\mathbf X$ | $d\times d$ | Feature scatter matrix |
| $\mathbf v_j$ | $d\times1$ | Loading vector, a direction in the original feature space |
| $\mathbf V_k$ | $d\times k$ | First $k$ orthonormal loading vectors as columns |
| $\mathbf Z=\mathbf X\mathbf V_k$ | $n\times k$ | Scores of all observations in the new coordinates |

For centered $\mathbf u$ and unit vector $\mathbf v$, the scalar projection is $z=\mathbf u^T\mathbf v=\|\mathbf u\|\cos\theta$. The corresponding vector projection is $z\mathbf v$. The scalar records a coordinate, while the vector lives back in the original space.

## Deriving the first principal direction

The scores on one direction are $\mathbf X\mathbf v$. Their mean is zero because the data are centered. The variance with the slides’ divisor $n$ is

$$
\begin{aligned}
\operatorname{Var}(z)
&=\frac1n\sum_{i=1}^n[(\mathbf x_i-\bar{\mathbf x})^T\mathbf v]^2\\
&=\frac1n\|\mathbf X\mathbf v\|_2^2
=\frac1n\mathbf v^T\mathbf X^T\mathbf X\mathbf v.
\end{aligned}
$$

Why require $\|\mathbf v\|=1$? Doubling $\mathbf v$ quadruples the variance while preserving the direction. A norm constraint makes directions comparable. Dropping the positive constant $1/n$ leaves the optimizer unchanged.

Set $A=\mathbf X^T\mathbf X$. Following the equality-constrained method from Module 5,

$$
\begin{aligned}
\max_{\mathbf v}\quad &\mathbf v^TA\mathbf v
\quad\text{subject to}\quad \mathbf v^T\mathbf v=1,\\
\mathcal L(\mathbf v,\lambda)&=\mathbf v^TA\mathbf v-\lambda(\mathbf v^T\mathbf v-1),\\
\nabla_{\mathbf v}\mathcal L&=2A\mathbf v-2\lambda\mathbf v=0
\quad\Longrightarrow\quad A\mathbf v=\lambda\mathbf v.
\end{aligned}
$$

The derivative uses symmetry of $A$. Multiplying the final equation on the left by $\mathbf v^T$ gives $\mathbf v^TA\mathbf v=\lambda$. Stationarity supplies several possible directions. Which one is the maximum?

Write an arbitrary unit vector as $\mathbf v=\sum_j a_j\mathbf q_j$ in an orthonormal eigenbasis of $A$, ordered by $\lambda_1\ge\cdots\ge\lambda_d\ge0$. Then

$$
\mathbf v^TA\mathbf v=\sum_j a_j^2\lambda_j
\le\lambda_1\sum_j a_j^2=\lambda_1.
$$

Choosing $\mathbf v_1=\mathbf q_1$ attains that upper bound. The largest possible variance under the slide convention is $\lambda_1/n$. This proves global optimality even though the unit sphere itself is not convex.

**Normalization check.** The slides sometimes call $\mathbf X^T\mathbf X$ the covariance matrix. For centered rows it is the unscaled scatter matrix. Dividing by $n$ gives the empirical covariance with the lecture convention. Dividing by $n-1$ gives the usual unbiased sample covariance for independent identically distributed observations. Eigenvectors and explained-variance fractions stay the same. Eigenvalues scale with the divisor.

## Subsequent directions and SVD

For the second direction impose $\mathbf v^T\mathbf v_1=0$. In the eigenbasis argument this forces $a_1=0$, so the largest remaining value is $\lambda_2$. Repeating gives orthogonal directions in descending order. If eigenvalues tie, an orthonormal basis within the tied eigenspace is not unique. Reversing a loading vector flips the signs of its scores and preserves its reconstruction.

For $\mathbf X=U\Sigma V^T$,

$$
\mathbf X^T\mathbf X=V\Sigma^T\Sigma V^T,\qquad
\lambda_j=\sigma_j^2,\qquad
\mathbf Z=\mathbf X\mathbf V_k=U_k\Sigma_k.
$$

The loadings are the **right** singular vectors, since they have one entry per feature. The scores have zero cross-covariances because $\mathbf Z^T\mathbf Z$ is diagonal. Uncorrelated coordinates need not be independent.

The fraction of variance retained by the first $k$ directions, for nonconstant data, is

$$
R_k=\frac{\sum_{j=1}^k\lambda_j}{\sum_{j=1}^d\lambda_j}.
$$

Centering gives a rank of at most $\min(d,n-1)$. Additional components beyond this rank cannot supply positive variance.

## A complete two-dimensional calculation

Use the four rows $(5,4),(1,0),(4,1),(2,3)$. The mean is $(3,2)^T$. After centering,

$$
\mathbf X=\begin{bmatrix}2&2\\-2&-2\\1&-1\\-1&1\end{bmatrix},\qquad
A=\mathbf X^T\mathbf X=\begin{bmatrix}10&6\\6&10\end{bmatrix}.
$$

Solve $(10-\lambda)^2-36=0$ to obtain eigenvalues 16 and 4. For $\lambda=16$, the two entries of the eigenvector must agree. For $\lambda=4$, they have opposite signs. Normalize to get

$$
\mathbf v_1=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},
\qquad
\mathbf v_2=\frac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}.
$$

| Raw point | Centered point | PC1 score | PC2 score | Reconstruction from PC1 |
|---|---|---:|---:|---|
| $(5,4)$ | $(2,2)$ | $2\sqrt2$ | 0 | $(5,4)$ |
| $(1,0)$ | $(-2,-2)$ | $-2\sqrt2$ | 0 | $(1,0)$ |
| $(4,1)$ | $(1,-1)$ | 0 | $\sqrt2$ | $(3,2)$ |
| $(2,3)$ | $(-1,1)$ | 0 | $-\sqrt2$ | $(3,2)$ |

The PC1 scores have variance $(8+8)/4=4$ and PC2 has variance $(2+2)/4=1$. This matches the eigenvalues divided by $n=4$. Retaining one component preserves $16/(16+4)=80\%$ of the variance. If the requirement is at least 90%, keep both.

For a new point $(6,3)^T$, subtract the training mean to get $(3,1)^T$. Its first score is $4/\sqrt2=2\sqrt2$. Project back along $\mathbf v_1$ and restore the mean to obtain $(2,2)^T+(3,2)^T=(5,4)^T$.

## Why maximum variance also minimizes reconstruction error

With $k$ retained coordinates, reconstruct all observations using

$$
\hat{\mathbf X}_{\rm raw}=\mathbf Z\mathbf V_k^T+\mathbf 1_n\bar{\mathbf x}^T.
$$

For each centered point the retained projection and discarded residual are perpendicular. Pythagoras summed over the rows gives

$$
\|\mathbf X-\mathbf X\mathbf V_k\mathbf V_k^T\|_F^2
=\|\mathbf X\|_F^2-\|\mathbf X\mathbf V_k\|_F^2
=\sum_{j>k}\lambda_j
$$

for the leading PCA directions, with eigenvalues of the scatter matrix. Total centered energy is fixed. Maximizing retained energy minimizes squared reconstruction error. In the example, the last two points each lose squared length 2. The total error 4 matches the discarded eigenvalue.

## Reading the iris plot on p. 41

Each plotted point has two scores computed from the four original measurements. Setosa appears separated along PC1, whereas versicolor and virginica overlap. The species labels color the plot after fitting. They never enter the variance objective. A mirrored axis could show an equally valid PCA result.

**Practical check.** In a classification pipeline, fit the means, optional scales and loading vectors using only the training portion of each fold. Apply that same transformation to validation observations. Choose $k$ using validation performance when prediction is the actual goal. A high variance fraction alone does not certify good classification.
