---
title: "11 · Multinomial counts and Dirichlet proportions"
order: 11
section: "Joint distributions"
---

*SDS 4010 · Lectures 31, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

Suppose three categories share a fixed total. If the entries count observations, the total is an integer $n$. If they represent proportions, the total is one. Observing one coordinate leaves less room for all the others. This explains the negative covariances in both models.

## Trinomial to multinomial

On each of $n$ independent trials exactly one of $K$ outcomes occurs with fixed probabilities $p_1,\ldots,p_K$ summing to one. Write $X_i$ for the number in category $i$. For nonnegative integer $x_i$ with $\sum_i x_i=n$,

$$
P(X_1=x_1,\ldots,X_K=x_K)
=\frac{n!}{\prod_i x_i!}\prod_i p_i^{x_i}.
$$

The factorial ratio counts sequences with the specified counts. For a trinomial model the third count is $n-x_1-x_2$, so the first two lie on a triangular integer grid. With $n=5$, $(p_1,p_2,p_3)=(0.2,0.3,0.5)$, counts $(1,2,2)$ have probability $30(0.2)(0.3)^2(0.5)^2=0.135$.

**Grouping.** Merge a set of categories $A$. Each trial lands there with probability $p_A=\sum_{i\in A}p_i$, so $\sum_{i\in A}X_i\sim\operatorname{Bin}(n,p_A)$. In particular each marginal is binomial.

**Conditioning.** Given $X_j=m$, there are $n-m$ observations outside category $j$. Within them the probability of $i\ne j$ is $p_i/(1-p_j)$, assuming $p_j<1$. Dividing the grouped trinomial mass by the binomial mass of $X_j$ gives

$$
X_i\mid X_j=m\sim\operatorname{Bin}\left(n-m,\frac{p_i}{1-p_j}\right).
$$

For ten trials and five categories, $X_3\mid X_4=3$ has seven trials. Its new success probability is $p_3/(p_1+p_2+p_3+p_5)$. Reducing the number of trials alone misses the change in proportions.

**Covariance.** Let $I_{ri}$ indicate that trial $r$ falls in category $i$. Across trials the indicators are independent. Within one trial, $I_{ri}I_{rj}=0$ for $i\ne j$. Consequently

$$
E[X_i]=np_i,\quad
\operatorname{Var}(X_i)=np_i(1-p_i),\quad
\operatorname{Cov}(X_i,X_j)=-np_ip_j,\quad i\ne j.
$$

As a check, summing each row of the covariance matrix gives zero because $\operatorname{Cov}(X_i,\sum_j X_j)=\operatorname{Cov}(X_i,n)=0$.

## Dirichlet proportions

Let $(P_1,\ldots,P_K)\sim\operatorname{Dirichlet}(\alpha_1,\ldots,\alpha_K)$ with all $\alpha_i>0$ and $A=\sum_i\alpha_i$. The shares are nonnegative and sum to one. Only $K-1$ coordinates are free. With $p_K=1-\sum_{i<K}p_i$, the density in the first $K-1$ coordinates is

$$
f(p_1,\ldots,p_{K-1})
=\frac{\Gamma(A)}{\prod_i\Gamma(\alpha_i)}\prod_i p_i^{\alpha_i-1}.
$$

For three shares, write $X=P_1,Y=P_2$ and parameters $(a,b,c)$. The kernel is $x^{a-1}y^{b-1}(1-x-y)^{c-1}$ on the triangle. At fixed $x$, set $y=(1-x)u$. Then

$$
\int_0^{1-x}y^{b-1}(1-x-y)^{c-1}dy
=(1-x)^{b+c-1}B(b,c).
$$

The extra factor $1-x$ comes from $dy$. This gives $X\sim\operatorname{Beta}(a,b+c)$. More generally, merging categories adds their shape parameters. A group with parameter sum $a_G$ has share $\operatorname{Beta}(a_G,A-a_G)$ for a nonempty proper group.

### Why the conditional variable is rescaled

Fix $Y=y$. Then $0<X<1-y$. Substitute $u=x/(1-y)$ into the conditional density. All factors involving only $y$ cancel on normalization, leaving a kernel $u^{a-1}(1-u)^{c-1}$ on $(0,1)$. Hence

$$
\frac{X}{1-y}\ \bigg|\ Y=y\sim\operatorname{Beta}(a,c),\qquad
E[X\mid Y=y]=(1-y)\frac a{a+c}.
$$

For five shares and $P_4=3/4$, the remaining total is $1/4$. Thus $4P_3\mid P_4=3/4$ has law $\operatorname{Beta}(\alpha_3,\alpha_1+\alpha_2+\alpha_5)$. The unscaled $P_3$ cannot exceed $1/4$.

### Moments from the Beta marginal

$$
E[P_i]=\frac{\alpha_i}{A},\qquad
\operatorname{Var}(P_i)=\frac{\alpha_i(A-\alpha_i)}{A^2(A+1)}.
$$

For $i\ne j$, $E[P_i\mid P_j]=\alpha_i(1-P_j)/(A-\alpha_j)$. Taking covariance with $P_j$ gives

$$
\operatorname{Cov}(P_i,P_j)
=-\frac{\alpha_i}{A-\alpha_j}\operatorname{Var}(P_j)
=-\frac{\alpha_i\alpha_j}{A^2(A+1)}.
$$

Multiplying all parameters by the same positive factor preserves the means. Larger total $A$ then shrinks the variances. The triangle $24xy$ is exactly the first two coordinates of $\operatorname{Dirichlet}(2,2,1)$. Its covariance $-4/(25\cdot6)=-2/75$ agrees with Chapters 8 and 9.
