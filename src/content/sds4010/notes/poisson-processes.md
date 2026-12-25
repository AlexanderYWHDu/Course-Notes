---
title: "16 · Poisson processes and arrival times"
order: 16
section: "Processes & review"
---

*SDS 4010 · Lectures 14, 19, 25, 38* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A Poisson random variable describes one count. A Poisson process describes counts at many times, including how counts in different intervals relate.

## Build the count from the gaps

Let the interarrival times $X_i$ be independent $\operatorname{Exp}(\lambda)$ variables. Set $S_0=0$, $S_n=X_1+\cdots+X_n$ and $N(t)=\max\{n:S_n\le t\}$. Then $S_n\sim\operatorname{Erlang}(n,\lambda)$ and

$$
\{N(t)\ge n\}=\{S_n\le t\},\qquad
\{N(t)=n\}=\{S_n\le t<S_{n+1}\}.
$$

**Why is the count Poisson with mean $\lambda t$?** For $n\ge1$, subtract two Erlang CDFs. All terms cancel except the last one.

$$
P(N(t)=n)=F_{S_n}(t)-F_{S_{n+1}}(t)
=e^{-\lambda t}\frac{(\lambda t)^n}{n!}.
$$

For zero arrivals use $P(X_1>t)=e^{-\lambda t}$. This reverses the derivation in Chapter 6. Use one description as the starting model and derive the other.

**Stationary increments** mean $N(s+t)-N(s)\sim\operatorname{Pois}(\lambda t)$. **Independent increments** mean disjoint intervals have independent counts. Exponential memorylessness makes the residual wait at a fixed time fresh. In a short interval of length $h$, the probabilities of zero, one, and at least two events are $1-\lambda h+O(h^2)$, $\lambda h+O(h^2)$ and $O(h^2)$. A Bernoulli count is a short-interval approximation.

For $0\le s\le t$, decompose $N(t)=N(s)+[N(t)-N(s)]$. The bracketed increment is independent of $N(s)$, so $\operatorname{Cov}(N(s),N(t))=\lambda s$. Overlapping cumulative counts share events.

## Given a total, where did the events fall?

For $0<s<t$, divide the joint probability of $j$ events before $s$ and $k-j$ afterward by $P(N(t)=k)$. Exponential factors cancel.

$$
P(N(s)=j\mid N(t)=k)=\binom kj(s/t)^j(1-s/t)^{k-j}.
$$

For $k=1$, $P(S_1\le s\mid N(t)=1)=s/t$, so the only event time is uniform on $[0,t]$. In general the $k$ ordered arrival times have the law of sorted independent uniforms. In fact $S_n\le s$ means at least $n$ of the $k$ fell before $s$, the order-statistic calculation of Chapter 10.

$$
E[S_n\mid N(t)=k]=
\begin{cases}
nt/(k+1),&n\le k,\\
t+(n-k)/\lambda,&n>k.
\end{cases}
$$

In the first case the $n$th order statistic divided by $t$ is $\operatorname{Beta}(n,k+1-n)$. In the second, wait for $n-k$ fresh arrivals after $t$.

## Superposition and independent labeling

Adding independent Poisson processes yields a Poisson process of rate $\Lambda=\sum_i\lambda_i$. An arrival has type $i$ with probability $\lambda_i/\Lambda$. Conversely, independently labeling each arrival with fixed probabilities $p_i$ produces independent Poisson processes of rates $\Lambda p_i$. Conditional on a fixed total, the type counts are multinomial and therefore generally dependent.

### One ecosystem, several different questions

Birds, fish and reptiles are born according to independent processes of rates 10, 90 and 20 per day. Total rate is 120. Write $F(t)$ for fish births and $N(t)$ for total births. Let $b_k(m)=e^{-m}m^k/k!$.

- **Exactly 400 births in three days, 300 fish.** Fish and nonfish have independent counts, so the probability is $b_{300}(270)b_{100}(90)$. Equivalently it is $b_{400}(360)\binom{400}{300}(3/4)^{300}(1/4)^{100}$.
- **The first 100 nonfish, then 300 fish, and exactly 400 births.** This specifies one label sequence, giving $b_{400}(360)(1/4)^{100}(3/4)^{300}$. The binomial coefficient disappears.
- **Given 400 births in three days.** The first day's count is $\operatorname{Bin}(400,1/3)$ by time fraction. The fish count across three days is $\operatorname{Bin}(400,3/4)$ by rate fraction.
- **Covariance with the first day's fish.** Only $F(1)$ is shared, so $\operatorname{Cov}(N(3),F(1))=\operatorname{Var}(F(1))=90$.
- **Given 100 fish on day one.** The conditional mean of $N(3)$ is $100+2(90)+3(30)=370$. The remaining two fish days and all three nonfish days are independent of the observation.
- **Fish before reptile three.** Its arrival time $T$ is independent of the fish process, with $E[T]=3/20$. Conditioning on $T$ gives $E[F(T)]=E[90T]=13.5$. A stopping time defined by fish births would require separate reasoning.
