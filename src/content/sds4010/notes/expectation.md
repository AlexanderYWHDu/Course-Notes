---
title: "03 · Random variables, CDFs and moments"
order: 3
section: "Events & discrete models"
---

*SDS 4010 · Lectures 9–11, 15–17* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A random variable is a function $X:\Omega\to\mathbb R$. Once a number $x$ is specified, $\{X\le x\}$ is an event. The cumulative distribution function $F_X(x)=P(X\le x)$ records its probability for every real $x$.

## Read the jumps before differentiating

Write $F(x^-)=\lim_{t\uparrow x}F(t)$. For every distribution,

$$
\begin{aligned}
P(X<x)&=F(x^-), & P(X=x)&=F(x)-F(x^-),\\
P(X>x)&=1-F(x), & P(X\ge x)&=1-F(x^-),\\
P(a<X\le b)&=F(b)-F(a), & P(a\le X\le b)&=F(b)-F(a^-).
\end{aligned}
$$

**Why these limits work.** Larger thresholds include all the previous outcomes, so $F$ is nondecreasing. The nested-event result from Chapter 1 gives the rest.

| Threshold sequence | Limit of events $\{X\le x_n\}$ | Limit of $F(x_n)$ |
|---|---|---|
| $x_n\downarrow-\infty$ | $\varnothing$ | $0$ |
| $x_n\uparrow+\infty$ | $\Omega$ | $1$ |
| $x_n\downarrow a$ from above | $\{X\le a\}$ | $F(a)$ |
| $x_n\uparrow a$ from strictly below | $\{X<a\}$ | $F(a^-)$ |

For the first row, every real value $X(\omega)$ eventually exceeds $x_n$. No outcome survives the intersection. In the last row, an outcome with $X=a$ never enters the union. That one distinction explains both right-continuity and the jump formula.

**Three tosses.** The number of heads on three fair tosses takes values $0,1,2,3$ with masses $(1,3,3,1)/8$. Its CDF on $[1,2)$ is $4/8$. At $2$ it jumps to $7/8$. Hence $P(X\ge2)=1-4/8$, while $P(X>2)=1-7/8$.

## Discrete, continuous and mixed laws

A discrete law has countable support $S_X$ and a probability mass function $p_X(x)=P(X=x)$ summing to one. For an absolutely continuous law, individual points have zero probability and $F(x)=\int_{-\infty}^x f(t)\,dt$. The density describes probability per unit length.

**Ribbon game.** With probability $1-p$ receive zero. Otherwise receive a uniform amount on $[0,\ell]$. For $0\le x<\ell$,

$$
F(x)=1-p+p\frac{x}{\ell}.
$$

Below zero the CDF is zero and at or above $\ell$ it is one. There is a jump $1-p$ at zero. The derivative $p/\ell$ on $(0,\ell)$ integrates to only $p$. To compute the mean, add $0(1-p)$ to $\int_0^\ell xp/\ell\,dx=p\ell/2$. Differentiating a mixed CDF loses its jumps.

**Distance from a disk's center.** Choose a point uniformly by area in a disk of radius $r$. Its distance $D$ satisfies $F_D(x)=\pi x^2/(\pi r^2)$ on $[0,r]$. The expression $2x/r^2$ is a PDF. A circle has zero area, so $P(D=x)=0$ for every $x$. This is why labeling that derivative a PMF changes the meaning of the answer.

**Reading a mixed CDF from a graph.** Suppose there are jumps of size $1/4$ at 0, 2 and 4, with the remaining $1/4$ spread uniformly between 1 and 2. Then $F(1)=1/4$, $F(2^-)=1/2$ and $F(2)=3/4$. There is no jump at 1, even though the slope changes there. Therefore $P(1<X<2)=1/4$ while $P(1<X\le2)=1/2$. The latter includes the atom at 2.

## Normalization, means and transformations

If $p_X(k)=ck$ for $k=1,\ldots,5$, then $15c=1$. Consequently $P(X\ge3)=12/15$ and $P(X=4\mid X\ge3)=4/12$. In the second calculation the common factor cancels.

To find the distribution of $Y=g(X)$, collect all inputs giving the same output. For a discrete $X$,

$$
p_Y(y)=\sum_{x:g(x)=y}p_X(x).
$$

For instance, $P(X^2=4)=P(X=2)+P(X=-2)$. To obtain only a mean, substitute this sum into $\sum_y y p_Y(y)$ and regroup by $x$. This proves the discrete **law of the unconscious statistician** (LOTUS). Its two forms are

$$
E[g(X)]=\sum_x g(x)p_X(x)
\quad\text{or}\quad
E[g(X)]=\int_{\mathbb R}g(x)f_X(x)\,dx.
$$

Use the form matching the law of $X$. For a finite expectation, check $E|g(X)|<\infty$. A median $m$ satisfies both $P(X\le m)\ge1/2$ and $P(X\ge m)\ge1/2$. Medians can be nonunique. A fair Bernoulli variable admits every $m\in[0,1]$. Rare large values can strongly affect a mean while leaving a median unchanged.

## What variance measures

With $\mu=E[X]$, expanding the square gives

$$
\operatorname{Var}(X)=E[(X-\mu)^2]
=E[X^2]-2\mu E[X]+\mu^2=E[X^2]-\mu^2.
$$

The standard deviation is the square root and has the same units as $X$. Mean absolute deviation about the mean uses $E|X-\mu|$ instead. For constants $a,b$,

$$
E[aX+b]=a\mu+b,\qquad \operatorname{Var}(aX+b)=a^2\operatorname{Var}(X).
$$

The shift cancels on centering. Also $E[g(X)]$ can differ from $g(E[X])$. For $g(x)=x^2$ their difference is precisely the variance.

**Zero variance.** If $\operatorname{Var}(X)=0$, the nonnegative variable $(X-\mu)^2$ has expectation zero, so $X=\mu$ almost surely. If $E[X^3]=8$ as well, $\mu^3=8$, hence $P(X\le3)=1$.

**Discrete uniform endpoints.** For a uniform integer on $\{a,\ldots,b\}$ let $m=b-a+1$. Shift a uniform integer on $\{1,\ldots,m\}$ by $a-1$. Using $\sum_{j=1}^m j=m(m+1)/2$ and $\sum_{j=1}^m j^2=m(m+1)(2m+1)/6$ gives

$$
E[X]=\frac{a+b}{2},\qquad
\operatorname{Var}(X)=\frac{(m+1)(2m+1)}6-\frac{(m+1)^2}4=\frac{m^2-1}{12}.
$$

From 130 through 170 there are 41 choices, giving mean 150 and variance 140.
