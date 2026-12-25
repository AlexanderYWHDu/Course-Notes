---
title: "14 · Probability bounds, convergence and the CLT"
order: 14
section: "Limits & statistics"
---

*SDS 4010 · Lectures 35–37, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A bound guarantees an inequality. A normal approximation estimates a probability. A limit theorem describes what happens along a sequence. Start by deciding which of these the problem asks for.

## Tail bounds from a single observation

For $X\ge0$ and $a>0$, $X\ge aI_{\{X\ge a\}}$. Take expectations for **Markov's inequality**. Apply it to squared deviations for **Chebyshev's inequality**.

$$
P(X\ge a)\le\frac{E[X]}a,\qquad
P(|X-\mu|\ge d)\le\frac{\sigma^2}{d^2},\quad d>0.
$$

Chebyshev requires finite variance and permits negative values of $X$. For a one-sided upper tail with $a>\mu$, use $\{X\ge a\}\subseteq\{|X-\mu|\ge a-\mu\}$. For an asymmetric interval containing the mean, the nearer endpoint gives a safe symmetric radius.

**Lecture 35 production example.** A nonnegative weekly count has mean 50 and variance 25. Markov gives $P(X\ge75)\le2/3$, while Chebyshev gives $25/25^2=0.04$. Also $P(40<X<60)\ge1-25/100=0.75$. A bound larger than one can be replaced by one.

## Chernoff bounds

Exponentiating gives a nonnegative variable. For $t>0$ the exponential preserves the upper-tail inequality. For $t<0$ it reverses the lower-tail inequality. Apply Markov and optimize within the finite MGF domain.

$$
P(X\ge a)\le\inf_{t>0}e^{-ta}M_X(t),\qquad
P(X\le a)\le\inf_{t<0}e^{-ta}M_X(t).
$$

For a normal model $N(50,25)$ at 75, minimize $-25t+25t^2/2$. The optimum $t=1$ gives $e^{-12.5}$. For a Poisson variable with mean $\lambda$ and $a>\lambda$, the log bound is $\lambda(e^t-1)-at$. Its derivative vanishes at $t=\log(a/\lambda)>0$. Substitution gives $e^{a-\lambda}(\lambda/a)^a$. A stationary point of the wrong sign cannot be used for the requested tail.

## Expectations and curvature

Cauchy–Schwarz gives $(E[XY])^2\le E[X^2]E[Y^2]$. One proof minimizes $E[(X-tY)^2]\ge0$ in $t$. Apply it to centered variables to obtain $|\operatorname{Cov}(X,Y)|\le\sigma_X\sigma_Y$.

For a convex function $g$, **Jensen's inequality** gives $g(E[X])\le E[g(X)]$ when the expectations exist. A differentiable convex function lies above its tangent at $\mu$, so $g(X)\ge g(\mu)+g'(\mu)(X-\mu)$. Taking expectations removes the linear term. For a concave function the direction reverses. Examples include $E[X^2]\ge E[X]^2$ and $E[\log X]\le\log E[X]$ for positive $X$ with finite relevant expectations.

## Four meanings of convergence

| Mode | What must happen |
|---|---|
| Pointwise | $X_n(\omega)\to X(\omega)$ for every outcome |
| Almost surely | The set of outcomes where this limit holds has probability one |
| In probability | For every $\epsilon>0$, $P(\lvert X_n-X\rvert\ge\epsilon)\to0$ |
| In distribution | $F_{X_n}(x)\to F_X(x)$ at every continuity point of $F_X$ |

Each row implies the next. Convergence in distribution to a constant also implies convergence in probability to that constant. For a nonconstant limit, equal distributions can coexist with very different outcomes. For example $X_n=-Z$ and $X=Z$ have the same standard normal law for every $n$, but $P(|X_n-X|>1)=P(|Z|>1/2)$ stays positive.

**Transform criterion.** In the MGF version of the continuity argument used in the course, convergence of finite MGFs to the MGF of a known law on a common open interval around zero suffices for convergence in distribution. The characteristic-function version of Lévy's continuity theorem does not require finite MGFs.

## LLN locates the average

Let $S_n=\sum_{i=1}^n X_i$ and $\bar X_n=S_n/n$ for i.i.d. variables with mean $\mu$ and finite variance $\sigma^2$. Then $E[\bar X_n]=\mu$ and $\operatorname{Var}(\bar X_n)=\sigma^2/n$. Chebyshev proves the weak law,

$$
P(|\bar X_n-\mu|\ge\epsilon)\le\frac{\sigma^2}{n\epsilon^2}\longrightarrow0.
$$

The strong law gives $\bar X_n\to\mu$ almost surely for i.i.d. variables with $E|X_1|<\infty$. Taking $X_i$ as event indicators gives the limiting frequency interpretation from Lecture 2.

## CLT describes the remaining fluctuations

For i.i.d. observations with $0<\sigma^2<\infty$,

$$
\frac{S_n-n\mu}{\sigma\sqrt n}
=\frac{\bar X_n-\mu}{\sigma/\sqrt n}
\xrightarrow{d}N(0,1).
$$

The sum has standard deviation $\sigma\sqrt n$. The average has standard deviation $\sigma/\sqrt n$. A threshold $n\mu+c\sigma\sqrt n$ for the sum becomes the fixed standard normal threshold $c$.

**Why $\log(1+u)$ can be replaced by $u$.** The ratio $\log(1+u)/u\to1$ is the derivative of $\log x$ at one. More precisely $\log(1+u)=u+O(u^2)$. With $u_n=c/n+o(1/n)$, $n\log(1+u_n)\to c$ because $nu_n^2\to0$. Thus $(1+u_n)^n\to e^c$. The factor $n$ matters when deciding which error terms survive.

For a standardized summand $W$ with an MGF near zero, $M_W(h)=1+h^2/2+o(h^2)$ since $E[W]=0$ and $E[W^2]=1$. Independence then gives

$$
[M_W(t/\sqrt n)]^n=\left(1+\frac{t^2}{2n}+o(1/n)\right)^n\to e^{t^2/2}.
$$

This explains the normal limit when such MGFs exist. The finite-variance CLT itself also covers distributions without an MGF near zero.

### Capacity calculation and approximation error

In the lecture model $B\sim\operatorname{Bin}(4000,1/400)$, so $E[B]=10$ and $\operatorname{Var}(B)=9.975$. The uncorrected normal estimate is

$$
P(B\le15)\approx\Phi(5/\sqrt{9.975})\approx0.943.
$$

For 95% coverage the same method gives $c\ge10+1.645\sqrt{9.975}\approx15.20$, hence 16 after rounding up. A continuity correction for integer counts uses $15.5$ instead of $15$. The exact binomial CDF at 15 is approximately $0.95148$. The distinction matters near a cutoff. If the mean is held fixed at 10 while $n$ grows and $p=10/n$, the limiting count is Poisson, so increasing $n$ alone does not make this a fixed-$p$ CLT problem.

### When Chebyshev cannot decide a limit

For i.i.d. mean-one exponential gaps, $P(S_n\le n)\to\Phi(0)=1/2$. The LLN alone says $S_n/n$ concentrates near one. It leaves open which side of one contains more mass. For $P(S_n\le1.1n)$, the threshold is a fixed positive distance above the mean of the average, and Chebyshev or the LLN gives a limit of one.
