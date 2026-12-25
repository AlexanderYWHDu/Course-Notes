---
title: "15 · Estimation and normal sampling distributions"
order: 15
section: "Limits & statistics"
---

*SDS 4010 · Lecture 37* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

In probability we start from a distribution and predict the sample. In statistics we observe a sample and use its behavior under possible distributions to learn about a parameter.

## Estimators and estimates

An estimator is a function of the random sample. Its realized value is an estimate. For independent Bernoulli observations with success probability $p$, the estimator $\hat p=\bar X$ has mean $p$ and variance $p(1-p)/n$. Sixty successes in 100 observations give an estimate of $0.6$.

For an estimator $T$ of $\theta$, bias is $E[T]-\theta$. Expanding about $E[T]$ yields

$$
E[(T-\theta)^2]=\operatorname{Var}(T)+(E[T]-\theta)^2.
$$

Among unbiased estimators, lower variance gives smaller mean squared error. Consistency means the estimator approaches the true parameter in probability as the sample grows. An estimator can be biased at finite $n$ and still be consistent.

**Estimating endpoints.** For a uniform sample on $[0,b]$, $X_{(n)}/b\sim\operatorname{Beta}(n,1)$ from Chapter 10. Thus $E[X_{(n)}]=bn/(n+1)$. The sample maximum underestimates $b$ on average. Multiplying it by $(n+1)/n$ removes the bias. For $0<\epsilon<b$, $P(X_{(n)}<b-\epsilon)=(1-\epsilon/b)^n\to0$, so the maximum itself is consistent.

## Why divide by n minus one?

For i.i.d. observations with variance $\sigma^2$ and $n\ge2$, define

$$
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2.
$$

Subtracting the estimated center uses a degree of freedom since the deviations sum to zero. Algebra makes the correction exact.

$$
\sum_i(X_i-\bar X)^2
=\sum_i(X_i-\mu)^2-n(\bar X-\mu)^2.
$$

Taking expectations gives $n\sigma^2-n(\sigma^2/n)=(n-1)\sigma^2$. Hence $E[S^2]=\sigma^2$. This argument requires no normality. For paired observations the corresponding statistics are

$$
S_{XY}=\frac{\sum_i(X_i-\bar X)(Y_i-\bar Y)}{n-1},\qquad
r_{XY}=\frac{S_{XY}}{S_XS_Y},
$$

where $S_X,S_Y$ are positive sample standard deviations. Correlation removes units. It is undefined when either sample is constant.

## Exact normal sampling laws

For independent $Z_i\sim N(0,1)$, $\sum_{i=1}^\nu Z_i^2\sim\chi_\nu^2=\operatorname{Gamma}(\nu/2,1/2)$ because each square has shape $1/2$ and the rates agree. For an i.i.d. $N(\mu,\sigma^2)$ sample,

$$
\sum_{i=1}^n\frac{(X_i-\mu)^2}{\sigma^2}\sim\chi_n^2,\qquad
\frac{(n-1)S^2}{\sigma^2}\sim\chi_{n-1}^2.
$$

The standardized observation vector has independent standard normal coordinates. An orthogonal change of basis can align the first coordinate with the all-ones direction. That coordinate is $\sqrt n(\bar X-\mu)/\sigma$. The squared length of the remaining $n-1$ coordinates is the residual sum of squares divided by $\sigma^2$. Independence of the new normal coordinates explains why $\bar X$ and $S^2$ are independent in this model.

If $Z\sim N(0,1)$ is independent of $V\sim\chi_\nu^2$, then $Z/\sqrt{V/\nu}\sim t_\nu$. Substituting the two quantities above gives

$$
\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1),\qquad
\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}.
$$

For example, with $n=16$, $\bar x=10$ and $s=2$, testing a proposed mean 9 gives statistic $(10-9)/(2/4)=2$ with 15 degrees of freedom. Inverting a two-sided test yields the interval $\bar x\pm t_{n-1,\alpha/2}s/\sqrt n$ for confidence level $1-\alpha$, using an upper-tail critical value.

For nonnormal i.i.d. samples with finite positive variance, the LLN applied to $X_i$ and $X_i^2$ gives consistency of $\bar X$ and $S^2$. The CLT and consistency of $S$ give an asymptotically standard normal studentized mean. The exact small-sample $t$ distribution above uses normality.
