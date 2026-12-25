---
title: "01 · Events and counting"
order: 1
section: "Events & discrete models"
---

*SDS 4010 · Lectures 1–3, 15* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A pair of fair dice has 36 equally likely ordered outcomes. Their sum has 11 possible values. Why does dividing by 11 give the wrong answer? Six outcomes produce a 7, and only one produces a 2. **Count equally likely outcomes before grouping them by the quantity of interest.**

## From outcomes to events

A random experiment has an outcome $\omega$ in a sample space $\Omega$. An event $A$ is a set of outcomes. For the dice, take $A=\{(i,j):i+j=7\}$. The event occurs when $\omega\in A$. A random variable will later attach a number to each outcome.

| Wording | Event |
|---|---|
| At least one of $A,B$ | $A\cup B$ |
| Both | $A\cap B$ |
| Neither | $(A\cup B)^c=A^c\cap B^c$ |
| At least one fails | $(A\cap B)^c=A^c\cup B^c$ |
| Only $A$ | $A\setminus B=A\cap B^c$ |
| Exactly one | $(A\setminus B)\cup(B\setminus A)$ |

The middle two identities are De Morgan's laws. To prove the first, take any outcome. Being outside the union means belonging to neither set, hence belonging to both complements. The same membership test proves distributivity, for example $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$.

A finite uniform model gives $P(A)=\#A/\#\Omega$. The frequentist interpretation relates probability to the long-run fraction of repetitions in which $A$ occurs. A Bayesian interpretation allows probabilities to describe uncertainty about an unknown hypothesis. Both use the same probability rules. The law of large numbers later explains when an observed frequency converges.

## What the axioms buy us

Probabilities are nonnegative, $P(\Omega)=1$, and disjoint events have countably additive probabilities. Applying additivity to $\Omega$ and empty sets gives $P(\varnothing)=0$. Split $\Omega$ into $A$ and $A^c$ to obtain $P(A^c)=1-P(A)$. Split $B$ into $A\cap B$ and $B\setminus A$ to get

$$
P(B\setminus A)=P(B)-P(A\cap B).
$$

When $A\subseteq B$, this difference is $P(B)-P(A)\ge0$. Splitting $A\cup B$ into $A$ and $B\setminus A$ gives the two-event addition rule.

### Why inclusion–exclusion alternates

Adding single-event probabilities counts an outcome in exactly $r$ events $r$ times. Subtracting all pairs removes $\binom r2$ copies. Triple intersections restore $\binom r3$, and so on. For $r\ge1$ its final weight is

$$
\sum_{j=1}^{r}(-1)^{j+1}\binom rj=1-(1-1)^r=1.
$$

For $r=0$ it contributes zero. Thus for three events, add the singles, subtract the three pairwise intersections, then add the triple intersection. If only an upper bound is needed, counting overlaps repeatedly gives the **union bound** $P(\bigcup_i A_i)\le\sum_i P(A_i)$, also valid for countably many events.

### Limits of nested events

If $A_n\uparrow A$ (increasing, with union $A$), write $A$ as the disjoint union of $A_1$ and each new piece $A_k\setminus A_{k-1}$. The partial sums of their probabilities telescope to $P(A_n)$. Countable additivity gives $P(A_n)\to P(A)$. Taking complements proves the decreasing case $A_n\downarrow A$, where $A$ is the intersection. This is the key to the CDF proofs in Chapter 3.

## Counting choices

Multiplication counts successive choices. It needs the correct number of continuations from each branch. It does not require probabilistic independence. Addition combines disjoint cases.

| Select $k$ from $n$ types | Repetition allowed | No repetition |
|---|---|---|
| Order matters | $n^k$ | $n!/(n-k)!$ |
| Order ignored | $\binom{n+k-1}{k}$ | $\binom nk$ |

Here $\binom nk=n!/[k!(n-k)!]$. Each unordered selection of distinct objects has $k!$ orders. The convention $0!=1$ counts the single empty ordering and makes $\binom n0=1$. Arranging $n$ objects with indistinguishable groups of sizes $n_i$ gives $n!/\prod_i n_i!$.

**Why combinations with repetition use $n+k-1$.** Buying five scoops of three flavors amounts to solving $x_1+x_2+x_3=5$ in nonnegative integers. Five stars record scoops and two bars separate the flavors. Adjacent bars allow zero scoops of a flavor. Choose the two bar positions among seven, giving $\binom72=21$. If each flavor is required, give each one scoop first and distribute the remaining two, giving $\binom42=6$.

This count need not give an equally likely sample space. With independent uniform flavor choices, $(5,0,0)$ has one ordering and $(3,1,1)$ has twenty.

## Four counting problems

**Birthdays.** For $n\le365$ independent uniform birthdays, the probability of at least one shared birthday is

$$
1-\prod_{j=0}^{n-1}\left(1-\frac{j}{365}\right).
$$

Given no previous collision, the next person has $365-j$ free days. At $n=23$ the result is about $0.5073$. Above 365 people a collision is certain.

**Keys.** Exactly one of $n$ keys fits. Trying $k$ distinct keys succeeds with probability $\binom{n-1}{k-1}/\binom nk=k/n$. Replacing and remixing after each attempt changes the probability to $1-(1-1/n)^k$.

**Full house.** Choose the rank of the triple, its suits, a different rank for the pair, then its suits. The two ranks have different roles, so the probability is

$$
\frac{13\binom43\,12\binom42}{\binom{52}{5}}.
$$

**Matching hats.** In a uniform random permutation of $n$ hats, let $A_i$ mean person $i$ gets their own. Fixing any specified $j$ people leaves $(n-j)!$ permutations. Inclusion–exclusion gives

$$
P(\text{at least one match})
=\sum_{j=1}^n(-1)^{j+1}\binom nj\frac{(n-j)!}{n!}
=\sum_{j=1}^n\frac{(-1)^{j+1}}{j!}\longrightarrow 1-e^{-1}.
$$

The expected number of matches is exactly one, since each of $n$ people has probability $1/n$ of matching. Several people can match together, which explains why the probability of any match is smaller than one for $n>1$.
