---
title: "08 · Joint laws, integration regions and covariance"
order: 8
section: "Joint distributions"
---

*SDS 4010 · Lectures 22–24, 29, 32* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A pair $(X,Y)$ has one joint law and two marginal laws. Marginals describe what each coordinate does separately. The joint law also tells us which combinations can occur and how much probability they carry.

## Rectangles, tables and slices

The joint CDF $F(x,y)=P(X\le x,Y\le y)$ is right-continuous and nondecreasing in each coordinate. Send $y$ to infinity to get $F_X(x)$, and $x$ to infinity to get $F_Y(y)$. Sending either coordinate to minus infinity gives zero. Inclusion–exclusion yields

$$
P(a<X\le b,c<Y\le d)
=F(b,d)-F(a,d)-F(b,c)+F(a,c).
$$

For a discrete law replace the lower cutoffs by $x^-,y^-$ and upper ones by $x,y$ to isolate a point mass. For a joint density integrate over the rectangle. Where sufficiently smooth, $f_{X,Y}=\partial^2F/\partial x\,\partial y$.

**Lecture table.** Add across each row to find $p_X$ and down each column for $p_Y$.

| $X$ against $Y$ | 0 | 1 | 2 | Row mass |
|---|---:|---:|---:|---:|
| 1 | $2/5$ | $1/10$ | $0$ | $1/2$ |
| 2 | $0$ | $1/10$ | $2/5$ | $1/2$ |
| Column mass | $2/5$ | $1/5$ | $2/5$ | $1$ |

Here $F(1,1)=1/2$. Restricting to column 1 gives $P(X=2\mid Y=1)=(1/10)/(1/5)=1/2$. Column 0 forces $X=1$. One column that happens to match the marginal does not establish independence.

**Continuous slices.** For fixed $x$, integrate along all valid $y$ to get $f_X(x)$. For fixed $y$, integrate out $x$ to get $f_Y(y)$. A joint density gives zero probability to a line. Continuous marginals alone cannot guarantee a joint density, as the pair $(X,X)$ illustrates.

## A rectangle and a triangle

**Rectangular support.** Let $f(x,y)=2e^{-x-2y}$ for $x,y>0$. It factors as two normalized densities on a product region, so $X\sim\operatorname{Exp}(1)$ and $Y\sim\operatorname{Exp}(2)$ independently. For positive $x,y$, $F(x,y)=(1-e^{-x})(1-e^{-2y})$. To find $P(X+Y<1)$ restrict the quadrant to the portion below $y=1-x$.

$$
\int_0^1 e^{-x}\int_0^{1-x}2e^{-2y}\,dy\,dx
=\int_0^1(e^{-x}-e^{x-2})\,dx=(1-e^{-1})^2.
$$

**Triangular support.** Let $f(x,y)=cxy$ on $x>0,\ y>0,\ x+y<1$, zero elsewhere. A horizontal slice runs from $x=0$ to $x=1-y$, and $y$ ranges from zero to one.

$$
1=\int_0^1\int_0^{1-y}cxy\,dx\,dy
=\frac c2\int_0^1 y(1-y)^2\,dy=\frac c{24}.
$$

Thus $c=24$. The inner integral already gives the marginal $f_Y(y)=12y(1-y)^2$ for $0<y<1$. Symmetry gives $f_X(x)=12x(1-x)^2$. Recognize both as $\operatorname{Beta}(2,3)$, with mean $2/5$ and variance $1/25$.

**Why the product $24xy$ is misleading.** The restriction $x+y<1$ also belongs to the density. Both marginals are positive near $0.8$, yet the pair cannot be near $(0.8,0.8)$. This rules out independence immediately.

## Covariance measures linear co-movement

Joint LOTUS computes $E[g(X,Y)]$ by summing $g(x,y)p(x,y)$ or integrating $g(x,y)f(x,y)$ over the joint support. For the triangle,

$$
E[XY]=\int_0^1\int_0^{1-y}24x^2y^2\,dx\,dy
=8B(3,4)=\frac{2}{15}.
$$

Centering and expanding gives

$$
\operatorname{Cov}(X,Y)=E[(X-E[X])(Y-E[Y])]
=E[XY]-E[X]E[Y]=-\frac{2}{75}.
$$

For positive finite standard deviations, $\rho=\operatorname{Cov}(X,Y)/(\sigma_X\sigma_Y)$, here $-2/3$. A larger $Y$ leaves less room for $X$. Cauchy–Schwarz gives $|\rho|\le1$, with equality for an almost sure affine relationship with nonzero slope.

**Bilinearity.** Constants vanish when centered. Distributing the product inside the expectation gives

$$
\operatorname{Cov}\left(\sum_i a_i X_i,\sum_j b_jY_j\right)
=\sum_{i,j}a_ib_j\operatorname{Cov}(X_i,Y_j).
$$

In particular $\operatorname{Cov}(X,X)=\operatorname{Var}(X)$, and

$$
\operatorname{Var}\left(\sum_i a_iX_i\right)
=\sum_i a_i^2\operatorname{Var}(X_i)+2\sum_{i<j}a_ia_j\operatorname{Cov}(X_i,X_j).
$$

The factor two counts the orders $(i,j)$ and $(j,i)$. In $\operatorname{Var}(X-Y)$ the cross term is negative, but $\operatorname{Var}(Y)$ stays positive. Linearity of expectation always works for finite means. Adding variances directly requires the cross terms to vanish in total.

## Indicators without independence

Collect $m$ equally likely coupon types in independent draws. After $n$ draws write $D_n=\sum_{j=1}^m I_j$, where $I_j$ indicates type $j$ appeared. Its complement is easier to count, so

$$
E[D_n]=m[1-(1-1/m)^n].
$$

To find the time to collect them all, redefine the summands. With $j$ types already collected, the waiting time for a new type is geometric with success probability $(m-j)/m$. Thus $E[T]=\sum_{j=0}^{m-1}m/(m-j)=m\sum_{k=1}^m1/k$. Fixed time asks for indicators of types. Fixed collection size asks for waiting times.
