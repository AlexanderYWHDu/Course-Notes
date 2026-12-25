---
title: "04 · Counts, waiting trials and sampling without replacement"
order: 4
section: "Events & discrete models"
---

*SDS 4010 · Lectures 11–15, 24, 27* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

Imagine recording a stream of successes and failures. You can fix the number of trials and count successes, or fix the number of successes and wait. The same data then give different variables with different supports.

## Independent Bernoulli trials

Write $q=1-p$, with $0<p<1$. The course counts the successful trial itself in both waiting-time distributions.

| Variable | Values | Probability at $k$ | Mean | Variance |
|---|---|---|---|---|
| Bernoulli success indicator | $0,1$ | $p^kq^{1-k}$ | $p$ | $pq$ |
| Binomial successes in $n$ trials | $0,\ldots,n$ | $\binom nk p^kq^{n-k}$ | $np$ | $npq$ |
| Geometric trial of first success | $1,2,\ldots$ | $q^{k-1}p$ | $1/p$ | $q/p^2$ |
| Negative binomial trial of success $r$ | $r,r+1,\ldots$ | $\binom{k-1}{r-1}p^rq^{k-r}$ | $r/p$ | $rq/p^2$ |

For a binomial count $B$, any one specified pattern with $k$ successes has probability $p^kq^{n-k}$. Choosing their locations gives the coefficient. Normalization is $(p+q)^n=1$. The ratio $P(B=k+1)/P(B=k)=(n-k)p/[(k+1)q]$ tells us where the masses start decreasing. A mode is $\lfloor(n+1)p\rfloor$ and the preceding integer ties when $(n+1)p$ is integral.

An indicator $I_A$ is one on $A$ and zero elsewhere. Since $I_A^2=I_A$, its mean is $P(A)$ and its variance is $P(A)(1-P(A))$. Write $B=\sum I_i$. Linearity gives the mean, and independence makes all cross-covariances vanish. Alternatively $k\binom nk=n\binom{n-1}{k-1}$ removes one success, yielding $E[B]=np$ and, after removing two, $E[B(B-1)]=n(n-1)p^2$.

## Geometric tails and memorylessness

For $T$ the first success time, $T>m$ means the first $m$ trials failed. For integers $m,s\ge0$,

$$
P(T>m)=q^m,\qquad
P(T>m+s\mid T>m)=\frac{q^{m+s}}{q^m}=q^s.
$$

After waiting $m$ trials, the additional wait has the original law. Pay attention to the inequality. $P(T\ge m)=q^{m-1}$ for $m\ge1$. The CDF at a real $x\ge1$ is $1-q^{\lfloor x\rfloor}$.

**Two ways to find the mean.** Conditioning on the first trial gives $m=p\cdot1+q(1+m)$, hence $m=1/p$. Alternatively, every realized positive integer $T$ equals $\sum_{j\ge0}I_{\{T>j\}}$. Taking expectations gives $\sum_{j\ge0}q^j=1/p$. The same reasoning with the first $T$ odd numbers yields

$$
E[T^2]=\sum_{j\ge0}(2j+1)q^j
=\frac{2q}{(1-q)^2}+\frac1{1-q}.
$$

Here $\sum j q^j=q/(1-q)^2$ follows by differentiating $\sum q^j=1/(1-q)$ for $|q|<1$. Subtract $1/p^2$ to obtain $q/p^2$.

## The last trial is fixed

For the $r$th success to occur at $k$, trial $k$ must be a success and exactly $r-1$ of the previous $k-1$ trials must succeed. This explains $\binom{k-1}{r-1}$. The waiting time $T_r$ is the sum of $r$ independent geometric waiting times. Counting failures before that success gives $F_r=T_r-r$, with mean $rq/p$ and unchanged variance.

**Conditional patterns.** Stop at the $n$th failure and suppose there were $k$ successes. The final position is a failure. The other $n+k-1$ positions have $k$ successes. Every allowed sequence has probability $p^kq^n$. Exactly one begins with $k$ successes, so the requested conditional probability is $1/\binom{n+k-1}{k}$. For a fixed run of $n$ trials with $k$ successes, the analogous answer is $1/\binom nk$. Identify the stopping rule before counting.

## Hypergeometric sampling

Draw $n$ distinct objects uniformly from $N$, of which $K$ are marked. For the number $H$ of marked objects,

$$
P(H=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn},\qquad
\max(0,n-(N-K))\le k\le\min(n,K).
$$

The two simultaneous restrictions are $0\le k\le K$ and $0\le n-k\le N-K$. The lecture assumes $n\le K$ and $n\le N-K$ to allow every value from zero through $n$. **The general sampling condition is $0\le n\le N$.** With 9 red and 6 blue, drawing 10 forces 4 through 9 reds. Drawing 4 instead gives $P(H=2)=\binom92\binom62/\binom{15}4=36/91$.

Summing the numerator over feasible $k$ counts all samples once. That proves Vandermonde's identity. For $p=K/N$, each draw has chance $p$ of being marked. For distinct draw indicators and $N>1$,

$$
\operatorname{Cov}(I_i,I_j)
=\frac KN\frac{K-1}{N-1}-p^2=-\frac{p(1-p)}{N-1}.
$$

Adding the $n$ variances and $n(n-1)$ ordered cross terms gives

$$
E[H]=np,\qquad \operatorname{Var}(H)=np(1-p)\frac{N-n}{N-1}.
$$

The correction approaches one when the sampling fraction is small and becomes zero when everyone is sampled.

### How the discrete models connect

For a fixed integer $m$, the events $\{T_r\le m\}$ and $\{B_m\ge r\}$ are identical, where $B_m$ counts successes in the first $m$ trials. For example, reaching success three by trial five has probability $\sum_{k=3}^5\binom5k p^kq^{5-k}$. This is the discrete counterpart of converting an Erlang waiting time to a Poisson count.

For sampling without replacement with fixed $n$ and $K/N\to p$ as $N\to\infty$, write the mass as

$$
P(H=k)=\binom nk\frac{(K)_k(N-K)_{n-k}}{(N)_n},
\quad (m)_j=m(m-1)\cdots(m-j+1).
$$

Divide numerator and denominator by $N^n$. Every marked factor tends to $p$, every unmarked factor to $1-p$, and every denominator factor to one. The result is the binomial PMF. The mechanism differs from the next limit, which lets the trial count grow while individual successes become rare.

## Poisson counts

For $X\sim\operatorname{Pois}(\lambda)$, $P(X=k)=e^{-\lambda}\lambda^k/k!$ for $k=0,1,\ldots$. The exponential series normalizes the masses. When $n$ is large, $p$ small and $np=\lambda$ fixed, the binomial mass at fixed $k$ becomes

$$
\frac{\lambda^k}{k!}
\left[\prod_{j=0}^{k-1}(1-j/n)\right]
(1-\lambda/n)^n(1-\lambda/n)^{-k}
\longrightarrow \frac{\lambda^k}{k!}e^{-\lambda}.
$$

The ratio of successive masses is $\lambda/(k+1)$. Thus $kP(X=k)=\lambda P(X=k-1)$, giving a useful moment recursion for integers $m\ge1$,

$$
E[X^m]=\sum_{k=1}^\infty k^{m-1}\lambda P(X=k-1)=\lambda E[(X+1)^{m-1}].
$$

At $m=1,2$ this gives $\lambda$ and $\lambda(\lambda+1)$, so the variance is $\lambda$. If the rate is per hour and the window lasts $t$ hours, the mean count is $\lambda t$. Chapter 16 derives this from the waiting times.

**Defective items.** For 1,000 independent items with defect probability $0.01$, the exact chance of at most one defect is $0.99^{1000}+1000(0.01)0.99^{999}\approx0.000479$. The Poisson approximation uses mean 10 and gives $11e^{-10}\approx0.000499$. The absolute difference is small, though the relative error in this rare tail is about 4%.
