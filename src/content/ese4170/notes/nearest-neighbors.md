---
title: "11 · Nearest neighbors and the curse of dimensionality"
order: 11
section: "Module 7 · KNN & Bayes"
---

*Module 7 · pp. 1–23* · [Contents](/courses/ese4170/module-guide/#contents)

## Why a local vote estimates a posterior

K-nearest neighbors (KNN) retains the training examples. For a query $\mathbf x$, compute every distance, sort the pairs of distance and label, keep the nearest $K$, then choose the most frequent class. With more than two classes, the winner may have fewer than half of the votes. Most computation happens at prediction time.

A one-dimensional histogram with $n_i$ observations in a bin of width $\Delta_i$ estimates probability mass by $n_i/N$ and density by $n_i/(N\Delta_i)$. Multiplying density by width recovers mass. KNN adapts the size of the region to contain a fixed count instead of fixing the width.

Let a neighborhood of volume $V$ contain $K$ of the $N$ observations. Of the $N_k$ training examples in class $\mathcal C_k$, let $K_k$ fall in this neighborhood. Assuming local density is approximately constant,

$$
\hat p(\mathbf x\mid\mathcal C_k)=\frac{K_k}{N_kV},\qquad
\hat p(\mathbf x)=\frac K{NV},\qquad
\hat P(\mathcal C_k)=\frac{N_k}{N}.
$$

Bayes’ rule gives

$$
\hat P(\mathcal C_k\mid\mathbf x)
=\frac{[K_k/(N_kV)](N_k/N)}{K/(NV)}=\frac{K_k}{K}.
$$

The volume cancels. Using neighborhood masses directly, as in the slides, gives the same vote. Under equal misclassification costs the largest posterior minimizes estimated error.

## Choosing the distance

For $p\ge1$ the Minkowski distance is $d_p(\mathbf x,\mathbf u)=(\sum_j|x_j-u_j|^p)^{1/p}$. The following example uses $\mathbf x=(1,2,3)$ and $\mathbf u=(4,2,-1)$.

| Metric | Operation | Result |
|---|---|---:|
| Manhattan, $p=1$ | Sum the absolute changes | 7 |
| Euclidean, $p=2$ | Square, sum and take the root | 5 |
| Chebyshev, $p\to\infty$ | Largest absolute change | 4 |
| Hamming | Count mismatched coordinates | 2 |

Squaring nonnegative Euclidean distances preserves ranking. This shortcut works for an unweighted vote. Changing a distance to its square changes inverse-distance weights. Hamming distance respects equality of categories without imposing a numerical ordering.

**Units matter.** For a query at $(0,0)$, compare A at $(2,0)$ with B at $(0,1)$. Euclidean distance favors B. Express the second coordinate in units 100 times smaller, so B becomes $(0,100)$. A now wins. Scaling fitted on training data is part of the model.

## A complete three-neighbor calculation

At query $(1,1)$, the practice set gives

| Row | Point | Class | Squared distance |
|---|---|---|---:|
| A | $(0,1)$ | 1 | 1 |
| B | $(1,2)$ | 2 | 1 |
| C | $(2,2)$ | 2 | 2 |
| D | $(3,1)$ | 1 | 4 |
| E | $(4,4)$ | 1 | 18 |

At $K=3$ the selected rows A, B and C give class 2 with estimated probability $2/3$. At $K=5$ class 1 wins. A and B tie in distance, but both are included when $K=3$.

The reconstructed categorical exercise illustrates a different tie. For query $(B,Z)$, row 7 had distance zero. Rows 3, 5, 6, 9, 12 and 13 all had distance one. With two remaining slots and a row-index tie rule, the selection is 7, 3, 5. Their recorded labels No, No, Yes predict **No**. The original table and tie policy were incomplete. This answer is conditional on the stated rule.

An odd $K$ avoids an equal binary vote among exactly $K$ selected rows. It cannot resolve a distance tie crossing the cutoff or a three-way class tie.

## Why high dimension destroys locality

Assume approximately uniform data on a unit hypercube and ignore boundary effects. A small axis-aligned cube of side $l$ has volume $l^d$ and expected count $Nl^d$. Setting this equal to $K$ gives

$$
l=(K/N)^{1/d},\qquad N=K/l^d.
$$

For $N=1000,K=10$ the neighborhood contains just 1% of the data.

| Dimension | Side length needed |
|---:|---:|
| 1 | 0.010 |
| 2 | 0.100 |
| 10 | 0.631 |
| 100 | 0.955 |

By 100 dimensions the neighborhood spans nearly the entire range along each coordinate. Conversely, keeping $l=0.1$ and $K=10$ in ten dimensions requires about $10^{11}$ uniformly distributed samples. This volume approximation assumes uniformity. Other distributions can give different nearest-neighbor radii.

Small $K$ lets individual noisy labels dominate. Larger $K$ smooths predictions and may blur real boundaries. Select $K$ and the distance using validation. Irrelevant dimensions can overwhelm useful distances. Feature selection or PCA fitted inside each training fold can help, though a low-variance direction may still matter for classification.

**Check.** At $K/N=1/16$, the required side length grows from $1/4$ in two dimensions to $1/2$ in four. The probability mass stays fixed while the coordinate range changes.
