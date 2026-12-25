---
title: "18 · Worked review across topics"
order: 18
section: "Processes & review"
---

*SDS 4010 · Lectures 15, 32, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

The review lectures revisit earlier material. These worked problems combine methods from those lectures with questions raised during homework and practice-final review. Try identifying the first event or conditional distribution before reading each solution.

## 1 · A count with a random success probability

A box is chosen by drawing $P\sim\operatorname{Beta}(2,2)$. Given $P$, perform ten independent trials with that success probability. What are the mean and variance of the number $K$ of successes?

**Solution.** Conditional on $P$, the count is binomial. From Chapter 6, $E[P]=1/2$ and $\operatorname{Var}(P)=1/20$, so $E[P^2]=3/10$. Then

$$
E[K]=10E[P]=5,\qquad
\operatorname{Var}(K)=10E[P-P^2]+100\operatorname{Var}(P)=2+5=7.
$$

A fixed success probability $1/2$ gives variance $2.5$. Here the same hidden probability affects every trial. For different trial indicators $I_i,I_j$, $E[I_iI_j]=E[P^2]$, so their covariance is $1/20$. This also gives $10(1/4)+90(1/20)=7$.

## 2 · A triangle that becomes a rectangle

Let $f_{X,Y}(x,y)=c$ on $0<x<y<1$. Find $c$, the distribution of $X/Y$, the moments of $X$, and two conditional probabilities.

**Solution.** The area is $1/2$, so $c=2$. The original variables are dependent because of $X<Y$. With $U=X/Y,V=Y$, the inverse is $(uv,v)$ with Jacobian factor $v$. Thus

$$
f_{U,V}(u,v)=2v,\quad 0<u<1,\quad0<v<1.
$$

This factors into a uniform density and a $\operatorname{Beta}(2,1)$ density. Hence $U$ and $V$ are independent. Given $Y=y$, $X=yU$ is uniform on $(0,y)$. Therefore

$$
E[X]=\tfrac12 E[Y]=\tfrac13,\quad
\operatorname{Cov}(X,Y)=\tfrac12\operatorname{Var}(Y)=\tfrac1{36},\quad
\operatorname{Var}(X)=E[Y^2]/12+\operatorname{Var}(Y)/4=1/18.
$$

Here $E[Y^2]=1/2$ and $\operatorname{Var}(Y)=1/18$. Given $Y=0.75$ and $X>0.25$, the remaining interval is $(0.25,0.75)$. Its upper half lies above $0.5$, so the conditional probability is $1/2$. Also $P(2X<Y)=P(U<1/2)=1/2$. The first calculation uses a restricted slice, the second an independent ratio.

## 3 · A shrinking interval and negative covariance

Suppose the density is constant on $x>0,\ 0<y<e^{-x}$. The area is $\int_0^\infty e^{-x}dx=1$, so the constant is one. The slice length gives $X\sim\operatorname{Exp}(1)$, and $Y\mid X=x$ is uniform on $(0,e^{-x})$. Hence

$$
E[Y]=\frac12\int_0^\infty e^{-2x}dx=\frac14,\qquad
E[XY]=\frac12\int_0^\infty xe^{-2x}dx=\frac18.
$$

Thus $\operatorname{Cov}(X,Y)=1/8-1/4=-1/8$. Check the sign before integrating. As $x$ grows, the available range of $Y$ shrinks toward zero.

## 4 · Recognizing an unknown rate

Let $\Lambda\sim\operatorname{Gamma}(a,b)$ in shape–rate form and $K\mid\Lambda=\lambda\sim\operatorname{Pois}(t\lambda)$ with $t>0$. Find the distribution of the rate after observing $K=k$.

**Solution.** Keep only factors involving $\lambda$ in Bayes' numerator.

$$
f_{\Lambda\mid K}(\lambda\mid k)\propto
\lambda^{a-1}e^{-b\lambda}e^{-t\lambda}(t\lambda)^k/k!
\propto\lambda^{a+k-1}e^{-(b+t)\lambda}.
$$

The posterior is $\operatorname{Gamma}(a+k,b+t)$ with mean $(a+k)/(b+t)$. The count adds to shape and the observation time adds to rate. To find the probability of the count itself, restore the constants and integrate,

$$
P(K=k)=\frac{\Gamma(a+k)}{\Gamma(a)k!}
\left(\frac b{b+t}\right)^a\left(\frac t{b+t}\right)^k.
$$

## 5 · From a PGF to a probability bound

Independent counts have PGFs $e^{z-1}$ and $e^{3(z-1)}$. Show that their sum $S$ satisfies $P(S\le1)\le4/9$.

**Solution.** Multiplication gives $G_S(z)=e^{4(z-1)}$, so $S\sim\operatorname{Pois}(4)$ with mean and variance four. The event $S\le1$ forces a deviation of at least three. Therefore

$$
P(S\le1)\le P(|S-4|\ge3)\le4/9.
$$

The exact probability $5e^{-4}$ is smaller. This illustrates why a two-sided inequality can prove a one-sided bound even though it also counts the opposite tail.

## 6 · A logarithm converts a product to an Erlang sum

Let the $X_i$ be i.i.d. with density $e^{-x}/(1+e^{-x})^2$ on the real line. Set $Y_i=\log(1+e^{X_i})$ and $S_n=\log\prod_{i=1}^n(1+e^{X_i})$.

**Solution.** Recognize $F_X(x)=1/(1+e^{-x})$ by differentiation and its limits. For $y>0$,

$$
P(Y_i\le y)=F_X(\log(e^y-1))=\frac{e^y-1}{e^y}=1-e^{-y}.
$$

So each $Y_i\sim\operatorname{Exp}(1)$. Transforming each independent coordinate separately preserves independence. The logarithm gives $S_n=\sum_iY_i\sim\operatorname{Erlang}(n,1)$. For the average,

$$
P(|S_n/n-1|\ge0.1)\le \frac{1/n}{0.1^2}=\frac{100}{n}.
$$

Thus $n=1000$ is the smallest integer certified by **this bound** for a probability at most $0.1$. The exact minimum could be smaller.

## 7 · Why the two final-review limits both equal one half

For the same $S_n$ define

$$
A_n=\int_0^n\frac{y^{n-1}e^{-y}}{(n-1)!}\,dy,\qquad
B_n=e^{-n}\sum_{k=0}^{n-1}\frac{n^k}{k!}.
$$

The integral is the Erlang CDF at $n$. The sum is the probability that a rate-one Poisson process has at most $n-1$ arrivals by time $n$. Thus $A_n=P(S_n\le n)$ and $B_n=P(S_n>n)=1-A_n$. Since the gaps have mean and variance one,

$$
A_n=P\left(\frac{S_n-n}{\sqrt n}\le0\right)\longrightarrow\Phi(0)=\frac12.
$$

Consequently $B_n\to1/2$ as well. For a threshold $n+c\sqrt n$, the limits become $\Phi(c)$ and $1-\Phi(c)$. For a threshold $an$ with fixed $a>1$, the LLN gives limits one and zero. The scale of the offset determines the tool.

## 8 · Event counts before a random time

A bank has independent deposit and withdrawal processes of rates $\mu$ and $\lambda$. Let $T$ be the time to deposit three and $W$ the number of withdrawals before $T$.

**Solution.** $T\sim\operatorname{Erlang}(3,\mu)$, so $P(T>5)=e^{-5\mu}[1+5\mu+(5\mu)^2/2]$. Given $T=t$, $W\sim\operatorname{Pois}(\lambda t)$. Thus

$$
E[W]=\frac{3\lambda}{\mu},\qquad
\operatorname{Var}(W)=\frac{3\lambda}{\mu}+\frac{3\lambda^2}{\mu^2}.
$$

As a second route, merge the processes. Every arrival is a deposit with probability $p=\mu/(\mu+\lambda)$. The total number of arrivals through deposit three has the trial-count law $\operatorname{NegBin}(3,p)$. Subtract three to count withdrawals only. Both routes give the same moments.
