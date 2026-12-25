---
title: "15 · DBSCAN and hierarchical clustering"
order: 15
section: "Module 9 · Clustering & PCA"
---

*Module 9 · pp. 17–29* · [Contents](/courses/ese4170/module-guide/#contents)

## Clusters as dense regions

Consider two crescent-shaped groups. Points at opposite ends of one crescent can be far apart, yet a chain of short steps through a dense region connects them. DBSCAN uses this idea. Its two inputs are a neighborhood radius $\epsilon$ and a minimum count $\mathrm{MinPts}$. The number of clusters emerges from the data.

For a specified distance $d$, the closed neighborhood of $q$ is

$$
N_\epsilon(q)=\{p\in D:d(p,q)\le\epsilon\}.
$$

Count the point itself, and include points exactly at the radius.

| Role | Test | Can expand the search? |
|---|---|---|
| Core | At least $\mathrm{MinPts}$ observations in its neighborhood | Yes |
| Border | Below that count but within $\epsilon$ of a core point | No |
| Noise | Neither core nor adjacent to any core point | No |

The definition on p. 20 includes equality. Use $\ge\mathrm{MinPts}$ consistently even though one expansion line on p. 23 has a strict inequality. A core point with exactly the threshold count can extend a cluster.

## Reading the arrows on p. 21

**Direct density reachability.** Write $q\to p$ when $q$ is core and $p\in N_\epsilon(q)$. The source must be core. If $p$ is a border point then $q\to p$ holds but $p\to q$ fails, despite symmetric distance.

**Density reachability.** A chain $q=p_0\to p_1\to\cdots\to p_m=p$ lets us reach $p$ from $q$. Every point used to continue the chain must be core. The final point may be border.

**Density connection.** Two points are density-connected if some common starting point can reach both. This relation is symmetric. Two border points can belong to the same cluster even when neither can expand a search toward the other.

The slide definition combines connectivity and maximality. Members must be density-connected, and the cluster must include the points reachable from its members. To compute the result by hand, connect adjacent core points, find their connected components and attach nearby border points. A border point touching two separate components can be assigned according to traversal order. It cannot merge the core components by itself.

## A complete one-dimensional DBSCAN run

Use points $A=0,B=1,C=2,D=3,E=6,F=7,G=8,H=12$ with $d(x,y)=|x-y|$, $\epsilon=1$ and $\mathrm{MinPts}=3$.

| Point | Neighborhood, including itself | Count | Final role |
|---|---|---:|---|
| A | A, B | 2 | Border |
| B | A, B, C | 3 | Core |
| C | B, C, D | 3 | Core |
| D | C, D | 2 | Border |
| E | E, F | 2 | Border |
| F | E, F, G | 3 | Core |
| G | F, G | 2 | Border |
| H | H | 1 | Noise |

1. If A is visited first, its own neighborhood is too small to start a cluster. It receives a provisional noise label.
2. B is core. Begin a cluster with A, B and C. A becomes a border member even though it was already visited.
3. C is core, so expanding C adds D. D is border and stops expansion at that end.
4. F starts the second dense component and includes E and G. H remains isolated.

The final groups are $\{A,B,C,D\}$ and $\{E,F,G\}$, with noise set $\{H\}$. The path $B\to C\to D$ exists. The reverse cannot start from D. Both A and D are reachable from B.

**Parameter check.** Holding $\epsilon=1$ and raising $\mathrm{MinPts}$ to four makes every point noise. Keeping $\mathrm{MinPts}=3$ and raising $\epsilon$ to three makes D and E adjacent core points, joining the two groups. H remains isolated. One global radius can be too small for a sparse region and too large for a dense one.

## Hierarchical clustering and the dendrogram

Agglomerative clustering starts with one cluster per observation and merges the closest pair repeatedly. Divisive clustering starts with all observations together and recursively splits groups. The result is a nested family of partitions. A dendrogram records which groups joined and the dissimilarity at which they joined.

In the slide on p. 26, $b,c$ form one pair and $d,e$ form another. Then $f$ joins $\{d,e\}$. At that stage the three groups are $\{a\}$, $\{b,c\}$ and $\{d,e,f\}$. The last two merge before $a$ joins. A cut through three active branches therefore gives three clusters. The figure draws leaves at the top. Follow the merges toward the root regardless of orientation.

### Distance between points versus linkage between groups

Choose a point distance $d(a,b)$ first. To compare two sets $A,B$, choose how to aggregate their cross-group distances,

$$
\begin{aligned}
D_{\rm single}(A,B)&=\min_{a\in A,b\in B}d(a,b),\\
D_{\rm complete}(A,B)&=\max_{a\in A,b\in B}d(a,b),\\
D_{\rm average}(A,B)&=\frac1{|A||B|}\sum_{a\in A}\sum_{b\in B}d(a,b).
\end{aligned}
$$

Single linkage lets the closest pair join groups, so a thin chain of observations can bridge them. Complete linkage uses the farthest pair and favors compact groups. Average linkage (UPGMA) gives every cross-pair equal weight.

### One distance matrix, three merge histories

Let $a=0,b=2,c=5,d=9$ on the real line. The initial proximity matrix is

$$
\begin{array}{c|rrrr}
 &a&b&c&d\\\hline
a&0&2&5&9\\
b&2&0&3&7\\
c&5&3&0&4\\
d&9&7&4&0
\end{array}
$$

Ignore the diagonal. All three methods first merge $a,b$ at height 2. Delete their two rows and columns, then add one row and column for $A=\{a,b\}$. The remaining distance $d(c,d)=4$ is unchanged.

| Linkage | $D(A,c)$ | $D(A,d)$ | Next merge |
|---|---:|---:|---|
| Single | $\min(5,3)=3$ | $\min(9,7)=7$ | $A$ joins $c$ at 3 |
| Complete | $\max(5,3)=5$ | $\max(9,7)=9$ | $c$ joins $d$ at 4 |
| Average | $(5+3)/2=4$ | $(9+7)/2=8$ | Tie at 4 |

With single linkage, the last merge height is $\min(9,7,4)=4$. Cutting between 3 and 4 gives $\{a,b,c\}$ and $\{d\}$. With complete linkage, the last height is $\max(5,9,3,7)=9$, and the two-group solution is $\{a,b\}$ and $\{c,d\}$.

For average linkage, suppose the tie rule joins $A$ with $c$. The last height is $(9+7+4)/3=20/3$. Averaging 8 and 4 directly would give 6 and would underweight the two points in $A$. The correct update is

$$
D_{\rm average}(A\cup B,C)=
\frac{|A|D_{\rm average}(A,C)+|B|D_{\rm average}(B,C)}{|A|+|B|}.
$$

If the tie rule joins $c,d$ first, the final height is $(5+9+3+7)/4=6$. State which tie rule you used.

## Choosing the grouping rule

| Goal | Starting method | What to inspect |
|---|---|---|
| Represent each group by a mean | K-means | Scaling, initialization, outliers and $K$ |
| Recover dense curved regions and flag isolated observations | DBSCAN | Radius, neighbor count and varying densities |
| Inspect nested groups at several resolutions | Hierarchical clustering | Point distance, linkage and cut height |

**Check.** How are single linkage and DBSCAN related? Cutting single linkage at distance $\epsilon$ gives components linked by steps no longer than $\epsilon$. With $\mathrm{MinPts}=1$ and self-counting, every point is core, so DBSCAN gives the same components. Larger counts prevent sparse points from extending a chain.
