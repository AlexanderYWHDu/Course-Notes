---
title: "17 · Markov chains, absorption and holding times"
order: 17
section: "Processes & review"
---

*SDS 4010 · Lectures 5, 27, 39* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A state should contain all the history needed to predict the next step. In a series won by the first team to win two games in a row, the total numbers of wins are insufficient. The identity of the last winner matters.

## Discrete time

A stochastic process is a family of random variables indexed by time. For a time-homogeneous discrete-time Markov chain on a discrete state space,

$$
P(X_{n+1}=j\mid X_n=i,X_{n-1},\ldots,X_0)
=P(X_{n+1}=j\mid X_n=i)=p_{ij}.
$$

The present can affect the next step. The earlier history adds no information once the present state is known. Homogeneity means the transition probabilities do not change with $n$.

The matrix $P=(p_{ij})$ has nonnegative entries and each row sums to one. With row vector $\pi_0$ for the initial law, the distribution at step $n$ is $\pi_0 P^n$. Indeed $(P^2)_{ij}=\sum_k p_{ik}p_{kj}$ by conditioning on the intermediate state.

## Two consecutive wins

Let A win each game independently with probability $p$ and write $q=1-p$, $0<p<1$. Use states $-2,-1,0,1,2$ in that order. Zero is the start, $1$ and $-1$ record one consecutive win for A or B, and $\pm2$ are terminal. The transition matrix is

$$
P=\begin{pmatrix}
1&0&0&0&0\\
q&0&0&p&0\\
0&q&0&p&0\\
0&q&0&0&p\\
0&0&0&0&1
\end{pmatrix}.
$$

If B wins from state 1, the chain moves to $-1$ since B now has a one-game streak. Returning to zero would discard useful information.

### Chance of absorption by A

Let $u_i$ be the probability of reaching $2$ before $-2$ starting at $i$. Set $u_2=1$ and $u_{-2}=0$. Condition on one step, giving $u_i=\sum_jp_{ij}u_j$ in the transient states.

$$
u_1=p+qu_{-1},\qquad u_{-1}=pu_1,\qquad u_0=pu_1+qu_{-1}.
$$

Substituting gives $u_1=p/(1-pq)$ and $u_{-1}=p^2/(1-pq)$. Therefore

$$
u_0=\frac{p^2(2-p)}{1-pq}.
$$

At $p=1/2$ the answer is $1/2$ by symmetry. As $p\to1$ it tends to one.

### Expected number of games

Let $m_i$ be the expected additional games until either team wins. Both terminal values are zero. From a nonterminal state the next game always consumes one step, so $m_i=1+\sum_j p_{ij}m_j$. This accounts for the extra one compared with the probability recursion.

$$
m_1=1+qm_{-1},\qquad m_{-1}=1+pm_1,\qquad m_0=1+pm_1+qm_{-1}.
$$

Solving gives $m_1=(1+q)/(1-pq)$, $m_{-1}=(1+p)/(1-pq)$ and

$$
m_0=\frac{2+pq}{1-pq}.
$$

At $p=1/2$ the expected length is three games. At either deterministic extreme the limiting length is two. For a different target set, change the boundary conditions before solving.

## Continuous time and competing clocks

Let $X_n$ denote the state after jump $n$, $N(t)$ the number of jumps by time $t$, and $X(t)=X_{N(t)}$. At state $i$, independent clocks $T_{ij}\sim\operatorname{Exp}(q_{ij})$ compete for the next destination $j\ne i$ with positive rate. A zero rate means that transition is absent. Write $q_i=\sum_{j\ne i}q_{ij}$.

For $q_i>0$, the holding time $H_i=\min_jT_{ij}$ satisfies

$$
P(H_i>t)=\prod_{j\ne i} e^{-q_{ij}t}=e^{-q_it}.
$$

The joint density of leaving at time $t$ by route $j$ is $q_{ij}e^{-q_it}=(q_{ij}/q_i)q_i e^{-q_it}$. Hence the next destination has probability $p_{ij}=q_{ij}/q_i$ and is independent of the holding time given the current state. The mean holding time is $1/q_i$. A state with $q_i=0$ is absorbing.

**Single-server queue.** Customers arrive at rate $\lambda$, and service times are independent exponential with rate $\mu$, independent of arrivals. At state $i\ge1$ the next change takes mean time $1/(\lambda+\mu)$. The queue size rises with probability $\lambda/(\lambda+\mu)$ and falls with probability $\mu/(\lambda+\mu)$. At zero nobody can finish service. Only the arrival clock runs, so the mean wait is $1/\lambda$ and the next state is one.
