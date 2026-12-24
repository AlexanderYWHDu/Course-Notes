---
title: Bayes’ rule
sample: true
order: 1
---

Observing $B$ restricts the sample space. For $P(B)>0$, the share of that space also in $A$ is $P(A\mid B)$.

## Reversing a condition

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}
$$

Both ways of factoring the intersection must give the same value. The denominator accounts for every way $B$ can occur.

## Try it

Choose a fair coin or a double-headed coin with equal probability. After one head, what is the probability you chose the double-headed coin?

<details>
<summary>Show solution</summary>

The double-headed branch contributes $1/2$ to the probability of heads. The fair branch contributes $1/4$. Dividing $1/2$ by $3/4$ gives $2/3$.

</details>
