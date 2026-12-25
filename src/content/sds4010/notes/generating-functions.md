---
title: "13 · PGFs, MGFs and random sums"
order: 13
section: "Limits & statistics"
---

*SDS 4010 · Lectures 30, 34–36, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

For a fixed independent sum, multiply transforms. For a random number of i.i.d. terms, compose transforms. For a mixture, take a weighted average. The difference comes from what is random in the experiment.

## Probability-generating functions

For a nonnegative integer-valued $X$,

$$
G_X(z)=E[z^X]=\sum_{k=0}^\infty P(X=k)z^k,\qquad |z|\le1.
$$

The series converges absolutely there. At zero use $z^0=1$. Each derivative evaluated at zero singles out one coefficient. At one it adds up falling factorials.

$$
\begin{aligned}
G(0)&=P(X=0),&G(1)&=1,\\
P(X=k)&=G^{(k)}(0)/k!,&G'(1)&=E[X],\\
G''(1)&=E[X(X-1)],&\operatorname{Var}(X)&=G''(1)+G'(1)-G'(1)^2.
\end{aligned}
$$

At the boundary use left derivatives and check finiteness. The extra $G'(1)$ comes from $X^2=X(X-1)+X$. More generally $G^{(k)}(1)=E[X(X-1)\cdots(X-k+1)]$.

| Law | PGF, with $q=1-p$ |
|---|---|
| Bernoulli $(p)$ | $q+pz$ |
| Binomial $(n,p)$ | $(q+pz)^n$ |
| Geometric trial count | $pz/(1-qz)$ |
| Negative binomial trial count | $[pz/(1-qz)]^r$ |
| Poisson $(\lambda)$ | $\exp(\lambda(z-1))$ |

For the geometric law sum $pz\sum_{j\ge0}(qz)^j$. For Poisson sum $e^{-\lambda}\sum_{k\ge0}(\lambda z)^k/k!$. As an example, if $G(z)=e^{3(z-1)}$, then $G(0)=e^{-3}$, $G'(1)=3$ and $G''(1)=9$, hence the variance is $9+3-9=3$.

## Moment-generating functions

For a real-valued $X$, $M_X(t)=E[e^{tX}]$ wherever finite. If finite on an open interval about zero, the MGF uniquely determines the law and $M_X^{(k)}(0)=E[X^k]$. Thus $M(0)=1$ and $\operatorname{Var}(X)=M''(0)-M'(0)^2$.

**Can every PGF be converted?** For a nonnegative integer-valued variable the identity $M_X(t)=G_X(e^t)$ follows from $(e^t)^X=e^{tX}$. For $t>0$ the argument exceeds one. The guaranteed PGF domain stops at one. For example, $P(X=k)=1/[k(k+1)]$ for $k\ge1$ sums to one by telescoping but $e^{tk}/[k(k+1)]$ fails to tend to zero for every $t>0$. Its PGF exists on $[0,1]$ while its MGF is infinite to the right of zero.

| Law | MGF | Real domain |
|---|---|---|
| Bernoulli $(p)$ | $q+pe^t$ | all $t$ |
| Binomial $(n,p)$ | $(q+pe^t)^n$ | all $t$ |
| Geometric trial count | $pe^t/(1-qe^t)$ | $t<-\log q$ |
| Poisson $(\lambda)$ | $\exp(\lambda(e^t-1))$ | all $t$ |
| Uniform $[a,b]$ | $(e^{bt}-e^{at})/[(b-a)t]$ | use 1 at zero |
| Exponential $(\lambda)$ | $\lambda/(\lambda-t)$ | $t<\lambda$ |
| Gamma $(a,\lambda)$ | $[\lambda/(\lambda-t)]^a$ | $t<\lambda$ |
| Normal $(\mu,\sigma^2)$ | $\exp(\mu t+\sigma^2t^2/2)$ | all $t$ |

For the exponential law integrate $\lambda e^{-(\lambda-t)x}$ over $x>0$. The exponent must decay. For a standard normal, $tz-z^2/2=-(z-t)^2/2+t^2/2$. Integrating the shifted normal density leaves $e^{t^2/2}$. Apply $M_{aX+b}(t)=e^{bt}M_X(at)$ for a general normal.

## Multiplication, composition and mixtures

**Fixed sum.** If $Y=b+\sum_i a_iX_i$ with independent terms, then

$$
M_Y(t)=e^{bt}E\left[\prod_i e^{ta_iX_i}\right]
=e^{bt}\prod_i M_{X_i}(a_it).
$$

The first equality uses algebra. Independence is used in the second. When multiplying exponentials, $\prod_i e^{u_i}=e^{\sum_i u_i}$. For independent Poisson counts,

$$
G_{\sum_i X_i}(z)=\prod_i e^{\lambda_i(z-1)}
=\exp\left((z-1)\sum_i\lambda_i\right).
$$

This identifies $\operatorname{Pois}(\sum_i\lambda_i)$. For i.i.d. normals,

$$
M_{\bar X}(t)=[M_X(t/n)]^n
=\exp(\mu t+\sigma^2t^2/(2n)).
$$

Thus $\bar X\sim N(\mu,\sigma^2/n)$ exactly, even for a small sample.

**Random sum.** Suppose $N$ is a nonnegative integer independent of the i.i.d. sequence, $S=\sum_{i=1}^N X_i$. Given $N=n$, the MGF is $M_X(t)^n$. Averaging over $N$ gives

$$
M_S(t)=\sum_{n\ge0}P(N=n)M_X(t)^n=G_N(M_X(t)).
$$

For nonnegative integer summands $G_S(z)=G_N(G_X(z))$. The count's PGF is the outer function because the count is the random exponent. Only use these identities at arguments where the required transforms converge.

**Geometric number of exponential waits.** Let $N\sim\operatorname{Geom}(1/3)$ and $X_i\sim\operatorname{Exp}(2)$. Since $G_N(z)=z/(3-2z)$,

$$
M_S(t)=\frac{2/(2-t)}{3-2[2/(2-t)]}=\frac2{2-3t},\qquad t<2/3.
$$

This is the MGF of $\operatorname{Exp}(2/3)$ near zero. The mean is $3/2$ and variance $9/4$. The random-sum variance gives the same answer, $3(1/4)+6(1/2)^2=9/4$.

**Mixture.** Flip a fair coin and select either a rate-1 or a rate-3 exponential. Only the selected value is observed. Its MGF is $\tfrac12/(1-t)+\tfrac12\,3/(3-t)$ for $t<1$. Multiplication would describe observing the sum of two independent waiting times. To decide, ask whether the experiment selected one component, added several, or first drew a count.
