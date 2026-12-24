---
title: Rank and nullity
sample: true
order: 1
---

The null space of $A$ contains all inputs that map to zero. The rank counts independent directions in the output.

## Counting free variables

For a matrix with $n$ columns, each column corresponds to a variable. A pivot fixes a variable once the free variables are chosen.

$$\operatorname{rank}(A)+\dim\ker(A)=n$$

## Try it

A matrix has 5 columns and 3 pivots. How many parameters describe the solutions of $Ax=0$?

<details>
<summary>Show solution</summary>

There are $5-3=2$ free variables. The solution space is a two-dimensional subspace of $\mathbb R^5$.

</details>
