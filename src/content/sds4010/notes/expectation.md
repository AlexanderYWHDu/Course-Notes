---
title: Linearity of expectation
sample: true
order: 2
---

The expectation of a sum equals the sum of the expectations whenever these expectations are finite. Independence is unnecessary.

## Indicator variables

Let $I_j$ equal 1 when event $j$ happens and 0 otherwise. Then $E[I_j]=P(I_j=1)$. Summing indicators counts events, even when the events overlap.

## Try it

Five people randomly exchange hats, with each permutation equally likely. How many get their own hat on average?

<details>
<summary>Show solution</summary>

Each person has probability $1/5$ of getting the right hat. Adding five expectations gives 1. Some permutations return no hats to their owners.

</details>
