---
title: "14 · Clustering and K-means"
order: 14
section: "Module 9 · Clustering & PCA"
---

*Module 9 · pp. 1–16* · [Contents](/courses/ese4170/module-guide/#contents)

## What replaces a target label?

Suppose an image contains thousands of pixels, each represented by red, green and blue intensities. If the task is to group pixels by color, we can start with the measurements alone. We have no training labels telling us which pixels belong together. This is **unsupervised learning**. Adding pixel coordinates to the feature vector changes the meaning of similarity, favoring pixels that are also close together in the image.

A hard partition of $X=\{\mathbf x_1,\ldots,\mathbf x_N\}$ into $K$ nonempty clusters satisfies

$$
\bigcup_{k=1}^K C_k=X,\qquad C_j\cap C_k=\varnothing\quad(j\ne k).
$$

Every observation belongs to exactly one group. The symbol $C_k$ denotes a set of observations. Its centroid $\mathbf c_k$ is a vector in $\mathbb R^d$. Relabeling the groups changes neither the partition nor its quality. Cluster 1 has no inherent interpretation as a particular class.

A useful clustering has high within-group similarity and low between-group similarity. The distance, scaling and model determine what counts as similar. K-means measures compactness around centers. DBSCAN instead uses dense paths and allows observations to remain unassigned as noise.

## The objective and the two easy subproblems

Lloyd’s K-means algorithm seeks a small within-cluster sum of **squared** Euclidean distances, also called inertia,

$$
J(C_1,\ldots,C_K,\mathbf c_1,\ldots,\mathbf c_K)
=\sum_{k=1}^K\sum_{\mathbf x_i\in C_k}\|\mathbf x_i-\mathbf c_k\|_2^2.
$$

The norm on p. 7 describes distance to a center. The mean update on pp. 8–9 corresponds specifically to **squared** distances. Squaring preserves which center is closest to one point, but can change the optimal center of a whole group. For $0,0,9$, the mean 3 minimizes squared error. The median 0 minimizes total absolute distance.

**Fix the centers.** Each point contributes one term. Minimize it independently by choosing

$$
a_i=\arg\min_{1\le k\le K}\|\mathbf x_i-\mathbf c_k\|_2^2,\qquad C_k=\{\mathbf x_i:a_i=k\}.
$$

The argmin returns a cluster index. The minimum returns a squared distance. Keep centers fixed until every assignment is recorded.

**Fix the memberships.** For a nonempty cluster of size $n_k$, differentiate only the terms involving its center,

$$
\begin{aligned}
\nabla_{\mathbf c_k}J
&=2\sum_{\mathbf x_i\in C_k}(\mathbf c_k-\mathbf x_i)
=2n_k\mathbf c_k-2\sum_{\mathbf x_i\in C_k}\mathbf x_i,\\
\mathbf c_k^*&=\frac1{n_k}\sum_{\mathbf x_i\in C_k}\mathbf x_i.
\end{aligned}
$$

The Hessian of this subproblem is $2n_kI\succ0$. The mean is the unique minimizer for fixed memberships. This is the same least-squares calculation as fitting an intercept alone, carried out separately for every coordinate of a cluster.

**Alternate.** Initialize $K$ centers, assign all observations, recompute all means and repeat until assignments stabilize or the objective improvement is negligible. Each exact step can only maintain or decrease $J$. Since $J\ge0$, its values converge. Finding the best joint assignment and centers is hard in general, and different starts can give different final partitions. Use a consistent rule for ties. If a cluster is empty, its mean is undefined and a center must be reinitialized or otherwise handled.

## The ten observations from pp. 10–15

Take $K=2$ with initial centers $\mathbf c_1=(1,3)$ and $\mathbf c_2=(9,4)$. To avoid rounding, compare squared distances. For row 1, $(3-1)^2+(8-3)^2=29$ and $(3-9)^2+(8-4)^2=52$, so the first center wins.

| Row | Point | Initial $d_1^2$ | Initial $d_2^2$ | Round 1 | Round 2 |
|---:|---|---:|---:|---:|---:|
| 1 | $(3,8)$ | 29 | 52 | 1 | 1 |
| 2 | $(4,7)$ | 25 | 34 | 1 | 1 |
| 3 | $(3,6)$ | 13 | 40 | 1 | 1 |
| 4 | $(4,5)$ | 13 | 26 | 1 | 1 |
| 5 | $(5,5)$ | 20 | 17 | 2 | 1 |
| 6 | $(7,5)$ | 40 | 5 | 2 | 2 |
| 7 | $(8,5)$ | 53 | 2 | 2 | 2 |
| 8 | $(3,4)$ | 5 | 36 | 1 | 1 |
| 9 | $(7,3)$ | 36 | 5 | 2 | 2 |
| 10 | $(5,1)$ | 20 | 25 | 1 | 2 |

**Distance check.** On p. 11 the first-center distances for rows 5 and 10 are printed as 4.24. Both points differ from $(1,3)$ by $(4,\pm2)$, giving $\sqrt{20}\approx4.47$. The correction leaves both first-round assignments unchanged.

### First update

Cluster 1 contains rows $1,2,3,4,8,10$. Cluster 2 contains $5,6,7,9$. Sum each coordinate and divide by the size of its own cluster,

$$
\mathbf c_1^{(1)}=\left(\frac{22}{6},\frac{31}{6}\right),\qquad
\mathbf c_2^{(1)}=\left(\frac{27}{4},\frac{18}{4}\right).
$$

These are approximately $(3.67,5.17)$ and $(6.75,4.50)$. Keep the fractions for subsequent calculations.

### Second assignment and update

Only two points move. Row 5 has new squared distances $65/36\approx1.806$ and $53/16=3.3125$. It moves to cluster 1. Row 10 has squared distances $689/36\approx19.139$ and $245/16=15.3125$. It moves to cluster 2.

These points share their first coordinate and differ by four in their second coordinate. The horizontal means stay fixed. The first cluster gains four units in its vertical sum, and the second loses four.

$$
\mathbf c_1^{(2)}=\left(\frac{22}{6},\frac{35}{6}\right),\qquad
\mathbf c_2^{(2)}=\left(\frac{27}{4},\frac{14}{4}\right).
$$

One more assignment with these centers leaves the groups unchanged. The slides show the second partition. Completing the updates gives the following check.

| Stage | $J$ |
|---|---:|
| Assign to initial centers | 134.0000 |
| Recompute first means | 41.9167 |
| Reassign rows 5 and 10 | 36.5833 |
| Recompute second means | 29.9167 |
| Reassign once more | 29.9167 |

## Why K-means can miss a visible cluster

For two centers, setting equal squared distances cancels $\mathbf x^T\mathbf x$ on both sides,

$$
2(\mathbf c_2-\mathbf c_1)^T\mathbf x=\|\mathbf c_2\|^2-\|\mathbf c_1\|^2.
$$

The boundary is a hyperplane perpendicular to the line joining the centers. A nearest-center region is an intersection of half-spaces. This geometry works well for compact groups but has trouble separating concentric rings or interlocking crescents. An outlier can pull a mean far from the main group, and a feature measured on a much larger numerical scale can dominate the distances.

**Check.** Why can training inertia alone never tell us the best $K$? Splitting a group and refitting its centers cannot increase the best achievable fit. With one center per observation, $J=0$. A meaningful choice also needs a reason for the desired resolution, stability or usefulness of the groups.

**Connection to KNN.** Both methods use distances. KNN’s $K$ counts labeled neighbors voting on a query. K-means’ $K$ counts the unlabeled groups to be learned.
