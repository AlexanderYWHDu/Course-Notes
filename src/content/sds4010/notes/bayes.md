---
title: "02 · Conditioning, Bayes' theorem and independence"
order: 2
section: "Events & discrete models"
---

*SDS 4010 · Lectures 4–8, 15* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A card shows blue. How likely is its other face to be blue? The answer depends on **how the visible face was selected**. Conditioning starts by identifying the observations that could have produced the evidence.

## Restrict and renormalize

For $P(B)>0$,

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

The numerator keeps outcomes compatible with both statements. Dividing by $P(B)$ makes the retained space have total probability one. If $B\subseteq A$ the answer is one. If $A$ and $B$ are disjoint it is zero.

**Selection.** Three of seven applicants are chosen uniformly. Given that your friend was rejected, the selected group is uniform among triples of the other six. Your probability is $\binom52/\binom63=1/2$. Given that your friend was selected, only two places remain, giving $2/6$.

**Poker.** Given all five cards share a suit, the set of ranks is uniform among $\binom{13}{5}$ choices. Ten sequences make a straight, counting both ace-low and ace-high. The conditional probability is $10/\binom{13}{5}$ when a flush includes straight flushes.

## Multiply down a branch, add across branches

Rearranging the definition repeatedly yields the chain rule

$$
P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B).
$$

A partition $H_1,H_2,\ldots$ consists of mutually exclusive, exhaustive cases. For positive-probability cases,

$$
P(E)=\sum_i P(E\mid H_i)P(H_i),\qquad
P(H_j\mid E)=\frac{P(E\mid H_j)P(H_j)}{\sum_i P(E\mid H_i)P(H_i)}.
$$

The first identity follows by partitioning $E$. The second divides one branch by all branches compatible with $E$. If another event $C$ is already known, use probabilities conditional on $C$ throughout.

**A die decides how many tosses.** Roll a fair die $D$ and toss a fair coin $D$ times. Given $D=d$, the probability of all heads is $2^{-d}$. Thus $P(\text{all heads})=\frac16\sum_{d=1}^6 2^{-d}=21/128$. Given all heads, the posterior probability of a single toss is $(1/12)/(21/128)=32/63$. Short experiments are more likely to survive the all-heads requirement.

**Three cards.** The cards are BB, BR and RR. Pick a card uniformly and a face uniformly. Among the three blue faces, two belong to BB. Thus $P(\mathrm{BB}\mid\text{blue})=2/3$. Counting the two compatible cards equally would lose the factor of two from the BB card.

## Odds and base rates

For a hypothesis $H$ with prior probability $p$, the odds are $O=p/(1-p)$ and $p=O/(1+O)$. Divide Bayes' formula for $H$ by the one for $H^c$ to cancel the common evidence probability.

$$
O(H\mid E)=O(H)\frac{P(E\mid H)}{P(E\mid H^c)}.
$$

The multiplier is the likelihood ratio. For multiple observations, update using the likelihood conditional on previous evidence. The same likelihood ratio can be multiplied repeatedly when the observations are conditionally independent and identically distributed under each hypothesis.

**Lecture 6 test example.** A hypothetical population has prevalence $0.001$, true-positive probability $0.99$ and false-positive probability $0.02$. Among 100,000 people, the expected counts are 99 true positives and 1,998 false positives. A positive observation gives

$$
P(H\mid +)=\frac{99}{99+1998}\approx0.0472.
$$

Equivalently the prior odds $1/999$ are multiplied by $49.5$. A high $P(+\mid H)$ can coexist with a small $P(H\mid+)$. Likewise, the fraction of accidents involving a group cannot alone determine the accident rate within that group. The denominators differ.

## Independence and its common traps

$A$ and $B$ are independent when $P(A\cap B)=P(A)P(B)$. For positive $P(B)$ this is equivalent to $P(A\mid B)=P(A)$. The product definition also handles null events. Subtract $P(A\cap B)$ from $P(A)$ to prove that $A$ and $B^c$ are independent as well.

- Disjoint events of positive probability are dependent. Learning one occurred rules out the other.
- An event independent of itself has $P(A)=P(A)^2$, so its probability is zero or one.
- Mutual independence requires the product rule for **every** subset of at least two events. Checking pairs alone misses higher-order dependence.

**Counterexample.** Toss two fair coins. Let $A$ and $B$ mean heads on the first and second tosses respectively, and $C$ mean the outcomes agree. Each has probability $1/2$ and each pair intersects with probability $1/4$. The triple intersection is HH, of probability $1/4$, whereas mutual independence requires $1/8$.

**A hidden box.** Pick one of two boxes equally, with red fractions $1/4$ and $3/4$. Draw twice with replacement from that same box. Conditional on the box, draws are independent. Unconditionally, $P(R_1)=P(R_2)=1/2$ but $P(R_1\cap R_2)=\tfrac12[(1/4)^2+(3/4)^2]=5/16$. The first red draw provides information about the box.

## Where a recursive equation comes from

Two players alternate attempts. A succeeds with probability $1/3$ and B with probability $1/4$. Attempts are independent. A goes first. Let $u$ be the probability A eventually wins. One round has three disjoint outcomes.

| Outcome | Probability | Chance A wins from here |
|---|---|---|
| A succeeds | $1/3$ | 1 |
| A fails and B succeeds | $(2/3)(1/4)$ | 0 |
| Both fail | $(2/3)(3/4)$ | $u$ |

After two failures the entire situation has reset. Total probability gives $u=1/3+u/2$, hence $u=2/3$. This first-step argument will reappear in the geometric mean and Markov chain chapters.
