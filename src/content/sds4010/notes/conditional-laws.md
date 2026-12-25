---
title: "09 · Conditional distributions, expectation and variance"
order: 9
section: "Joint distributions"
---

*SDS 4010 · Lectures 25–28, 32, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A marginal adds together all possible values of a hidden variable. A conditional law freezes one value and rescales the resulting slice. The two operations answer different questions, even when they start from the same joint density.

## Normalize the appropriate slice

For $p_Y(y)>0$ or $f_Y(y)>0$, respectively,

$$
p_{X\mid Y}(x\mid y)=\frac{p_{X,Y}(x,y)}{p_Y(y)},\qquad
f_{X\mid Y}(x\mid y)=\frac{f_{X,Y}(x,y)}{f_Y(y)}.
$$

For continuous $Y$ the event $Y=y$ has probability zero. The ratio uses densities. One motivation is conditioning on $y<Y\le y+h$ and canceling the common small width as $h\downarrow0$ at regular points. Sum or integrate the normalized slice up to $x$ for the conditional CDF.

Multiplication recovers the joint density. Integration gives $f_X(x)=\int f_{X\mid Y}(x\mid y)f_Y(y)\,dy$. Dividing the joint by this result reverses the conditioning by Bayes' rule. Use a sum over a discrete conditioning variable, even when the target variable is continuous.

### Example A · Random rate

Let $Y\sim\operatorname{Exp}(1)$ and $X\mid Y=y\sim\operatorname{Exp}(y)$. For $x,y>0$,

$$
f_{X,Y}(x,y)=ye^{-(1+x)y},\qquad
f_X(x)=\int_0^\infty ye^{-(1+x)y}dy=\frac1{(1+x)^2}.
$$

The integral is the Gamma integral with shape 2. Dividing by $f_X(x)$ gives $(1+x)^2ye^{-(1+x)y}$, the density of $Y\mid X=x\sim\operatorname{Gamma}(2,1+x)$. Very small rates produce long waits. Here $E[X]=E[1/Y]=\infty$.

## From one conditional mean to a random variable

Define $m(y)=\int x f_{X\mid Y}(x\mid y)\,dx$ or its discrete sum. For a specified $y$, $m(y)$ is a number. Before observing $Y$, $E[X\mid Y]=m(Y)$ is a random variable. Define $v(Y)=E[X^2\mid Y]-m(Y)^2$.

$$
\begin{aligned}
E[X]&=E[m(Y)],\\
E[Xg(Y)]&=E[m(Y)g(Y)],\\
\operatorname{Cov}(X,Y)&=\operatorname{Cov}(m(Y),Y),\\
\operatorname{Var}(X)&=E[v(Y)]+\operatorname{Var}(m(Y)).
\end{aligned}
$$

The first identity integrates each slice against its weight $f_Y(y)$. The second holds because $g(Y)$ is fixed within a slice. Set $g(Y)=Y$ and subtract the product of the means for the third. For the last, average $E[X^2\mid Y]=v(Y)+m(Y)^2$ and subtract $E[X]^2$. The two variance terms measure average spread within groups and spread between group means.

### Example B · Finish the triangle

For the density $24xy$ on $0<x<1-y$, $0<y<1$ from Chapter 8,

$$
f_{X\mid Y}(x\mid y)=\frac{2x}{(1-y)^2},\quad
F_{X\mid Y}(x\mid y)=\frac{x^2}{(1-y)^2},\quad 0<x<1-y.
$$

Thus $X/(1-y)$ given $Y=y$ is $\operatorname{Beta}(2,1)$. Alternatively integrate $2x^2/(1-y)^2$ and $2x^3/(1-y)^2$ over this interval. The results are

$$
m(y)=\frac{2(1-y)}3,\qquad E[X^2\mid Y=y]=\frac{(1-y)^2}2,\qquad v(y)=\frac{(1-y)^2}{18}.
$$

Since $E[Y]=2/5$ and $\operatorname{Var}(Y)=1/25$, $E[(1-Y)^2]=1/25+(3/5)^2=2/5$. Hence

$$
E[X]=\frac25,\qquad
\operatorname{Var}(X)=\frac{2/5}{18}+\frac4{9\cdot25}=\frac1{25},\qquad
\operatorname{Cov}(X,Y)=-\frac23\operatorname{Var}(Y)=-\frac2{75}.
$$

These agree with the marginal and double-integral calculations. The conditional method avoids integrating $xy$ over the whole triangle.

### Example C · Random scale

Now take $f(x,y)=y^{-1}e^{-y-x/y}$ for $x,y>0$. For fixed $y$, the factor $(1/y)e^{-x/y}$ integrates to one over $x>0$. Therefore $Y\sim\operatorname{Exp}(1)$ and $X\mid Y=y\sim\operatorname{Exp}(1/y)$. The rate is the reciprocal of the rate in Example A.

$$
P(X>Y\mid Y=y)=e^{-y/y}=e^{-1},\qquad
P(X/Y\le w\mid Y=y)=1-e^{-w},\quad w\ge0.
$$

Neither answer depends on $y$. Averaging gives $P(X>Y)=e^{-1}$, and the entire conditional CDF shows $X/Y$ is independent of $Y$ and exponential with rate one. Here $m(Y)=Y$ and $v(Y)=Y^2$, giving

$$
E[X]=1,\qquad \operatorname{Var}(X)=E[Y^2]+\operatorname{Var}(Y)=2+1=3,\qquad \operatorname{Cov}(X,Y)=1.
$$

**What a zero conditional mean tells us.** Suppose $Y$ is uniform on $(0,1)$ and $X\mid Y=y$ is uniform on $(-y,y)$. Each slice is symmetric, giving $E[X\mid Y]=0$ and therefore $\operatorname{Cov}(X,Y)=0$. Yet the conditional variance is $Y^2/3$. Knowing $Y$ changes the spread. Checking only the conditional mean misses this dependence.

### Example D · Eggs and chicks

Let $N\sim\operatorname{Pois}(\lambda)$ be the egg count and $H\mid N=n\sim\operatorname{Bin}(n,p)$ the hatch count. Write $R=N-H$. For $h,r\ge0$ integers,

$$
\begin{aligned}
P(H=h,R=r)
&=e^{-\lambda}\frac{\lambda^{h+r}}{(h+r)!}\binom{h+r}{h}p^h(1-p)^r\\
&=\frac{e^{-\lambda p}(\lambda p)^h}{h!}
\frac{e^{-\lambda(1-p)}[\lambda(1-p)]^r}{r!}.
\end{aligned}
$$

The separated masses show $H$ and $R$ are independent Poisson counts. Given $H=h$, $N$ is $h$ plus an independent $\operatorname{Pois}(\lambda(1-p))$ variable. But $H$ and $N$ share the hatched eggs.

$$
\begin{aligned}
E[H]&=E[pN]=p\lambda,\\
\operatorname{Var}(H)&=E[Np(1-p)]+\operatorname{Var}(Np)=p\lambda,\\
\operatorname{Cov}(H,N)&=\operatorname{Cov}(pN,N)=p\lambda.
\end{aligned}
$$

Keeping only the first variance term would miss variation in the number of eggs laid.
