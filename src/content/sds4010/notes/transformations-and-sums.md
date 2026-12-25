---
title: "10 · Independence, Jacobians, sums and order statistics"
order: 10
section: "Joint distributions"
---

*SDS 4010 · Lectures 29–30, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A transformation can make dependent variables independent, or make independent ones dependent. The transformed **support** matters as much as the algebraic expression for the density.

## Establishing independence

The general test is $F_{X,Y}(x,y)=F_X(x)F_Y(y)$ for all $x,y$. For discrete laws check the product of the PMFs at every pair. For densities check equality almost everywhere, including the zero regions. A rectangular support is insufficient by itself. The random-scale example in Chapter 9 has a positive density everywhere in the first quadrant but its conditional mean varies with $Y$.

If $U$ and $Y$ are independent and $W=g(U)$, then $W$ and $Y$ are independent. Indeed for measurable sets $A,B$,

$$
P(W\in A,Y\in B)=P(U\in g^{-1}(A),Y\in B)=P(W\in A)P(Y\in B).
$$

For example, $W=-\log U$ depends only on $U$. The claim need not hold for $W=UY$. Independence implies zero covariance when moments exist. The converse fails for $Z\sim N(0,1)$ and $Z^2$, since $E[Z^3]=E[Z]=0$ yet $Z$ determines its square.

## A two-dimensional change of variables

For a one-to-one differentiable transformation with regular inverse $x=x(u,v),y=y(u,v)$, a small area $du\,dv$ corresponds to $|\det J|du\,dv$ in the original plane. Thus

$$
f_{U,V}(u,v)=f_{X,Y}(x(u,v),y(u,v))
\left|\det\frac{\partial(x,y)}{\partial(u,v)}\right|.
$$

Use the **inverse** derivative matrix when multiplying. Translate every original inequality and sum contributions if several inverse branches apply.

**Sum and share.** Let $X,Y$ be independent $\operatorname{Exp}(1)$ variables. Define $U=X+Y$, $V=X/(X+Y)$. Then $x=uv$, $y=u(1-v)$, so $u>0$ and $0<v<1$.

$$
J=\begin{pmatrix}v&u\\1-v&-u\end{pmatrix},\qquad
|\det J|=|-uv-u(1-v)|=u.
$$

The density becomes $ue^{-u}\cdot1$ on that product region. The total has law $\operatorname{Erlang}(2,1)$ and the share is uniform, independently. Integrating $e^{-u}$ alone would give the wrong distribution for the total.

**Ratio and denominator.** If $U=X/Y,V=Y$ for positive $Y$, then $x=uv,y=v$ and the Jacobian factor is $v$. Applied to $y^{-1}e^{-y-x/y}$, the factor cancels $1/v$ and leaves $e^{-u}e^{-v}$ for $u,v>0$. This confirms the conditional CDF argument from Chapter 9.

### The same ratio with a different denominator law

Suppose $f_{X,Y}(x,y)=4e^{-2y}$ on $0<x<y$. Integrating over $0<x<y$ gives $f_Y(y)=4ye^{-2y}$, an Erlang density. The conditional density is $1/y$ on $(0,y)$, so $U=X/Y$ is uniform given any positive $y$. The conditional law is constant in $y$, proving independence. Consequently $W=-\log U$ is exponential with rate one and independent of $Y$.

To see why the factor $y$ matters, replace the joint density by $2e^{-2y}/y$ on the same triangle. Integrating out $x$ now leaves $2e^{-2y}$. The denominator is exponential with rate two, while the ratio is still an independent uniform. Recognizing a density requires both its shape and its support.

## Sums by conditioning

For discrete $S=X+Y$, sum $p_{X,Y}(k,s-k)$ over the feasible $k$. Independence replaces the joint mass by a product. For a continuous pair, start from

$$
F_S(s)=\int_{\mathbb R} F_{X\mid Y}(s-y\mid y)f_Y(y)\,dy.
$$

With independence, differentiating yields the convolution formula $f_S(s)=\int f_X(s-y)f_Y(y)\,dy$. The next example works directly from a CDF.

### Why the rate changes in a weighted sum

Let $f_{X,Y}(x,y)=9e^{-3x-3y}$ for $x,y>0$. The factors are two independent rate-3 exponentials. For $a>0$ and $s>0$, $X+aY\le s$ requires $0<Y<s/a$. Conditioning on $Y$ gives

$$
F_{X+aY}(s)=\int_0^{s/a}\left[1-e^{-3(s-ay)}\right]3e^{-3y}\,dy.
$$

For $a=1$ the exponentials in the second term cancel in $y$, yielding $1-e^{-3s}-3se^{-3s}$. Differentiation gives $9se^{-3s}$, the $\operatorname{Erlang}(2,3)$ density.

For $a=2$ the second integral is $3e^{-3s}\int_0^{s/2}e^{3y}dy=e^{-3s/2}-e^{-3s}$. Thus

$$
F_{X+2Y}(s)=1-2e^{-3s/2}+e^{-3s},\qquad
f_{X+2Y}(s)=3(e^{-3s/2}-e^{-3s}).
$$

Both CDFs vanish for $s\le0$. The coefficient 2 stretches $Y$ so $2Y$ has rate $3/2$. The two rates now differ. As a check, $E[X+2Y]=1$ and $\operatorname{Var}(X+2Y)=5/9$.

### Which families survive addition?

For independent summands, Poisson means add. For example, summing $e^{-(\lambda+\mu)}\lambda^k\mu^{s-k}/[k!(s-k)!]$ over $k=0,\ldots,s$ gives $e^{-(\lambda+\mu)}(\lambda+\mu)^s/s!$ by the binomial theorem. Binomial trial counts add for common $p$. Gamma shapes add for a common rate. Normal means and variances add for independent normals. Different Gamma rates generally break the Gamma rule.

## Random number of terms

Take i.i.d. $X_i$ with mean $\mu$ and variance $\sigma^2$, and a nonnegative integer $N$ independent of the sequence. Set $S=\sum_{i=1}^N X_i$, with an empty sum equal to zero. Conditional on $N=n$ the mean and variance are $n\mu$ and $n\sigma^2$. For finite second moments, Chapter 9 gives

$$
E[S]=\mu E[N],\quad
\operatorname{Var}(S)=\sigma^2 E[N]+\mu^2\operatorname{Var}(N),\quad
\operatorname{Cov}(S,N)=\mu\operatorname{Var}(N).
$$

The first formula is Wald's equation in this independent-count setting. If the count depends on the observations, this conditioning argument needs rechecking. Chapter 13 derives the entire law using generating functions.

## Order statistics

Write $X_{(1)}\le\cdots\le X_{(n)}$ for a sorted i.i.d. sample with CDF $F$. The maximum is at most $x$ when every observation is at most $x$. The minimum exceeds $x$ when every observation exceeds $x$.

$$
F_{X_{(n)}}(x)=F(x)^n,\qquad F_{X_{(1)}}(x)=1-[1-F(x)]^n.
$$

For continuous samples the densities are $nF^{n-1}f$ and $n(1-F)^{n-1}f$. For standard uniforms these are $\operatorname{Beta}(n,1)$ and $\operatorname{Beta}(1,n)$ respectively. In general $X_{(k)}\le x$ means at least $k$ of the $n$ observations fall at or below $x$, giving the binomial tail $\sum_{j=k}^n\binom njF(x)^j[1-F(x)]^{n-j}$.
