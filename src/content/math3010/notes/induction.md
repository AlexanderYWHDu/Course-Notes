---
title: Mathematical induction
sample: true
order: 2
---

Induction connects a starting case to a rule that carries the claim from one integer to the next.

## The inductive step

For the sum $1+\cdots+n=n(n+1)/2$, check 1 first. Assume the formula holds at $k$. Adding $k+1$ gives

$$\frac{k(k+1)}{2}+(k+1)=\frac{(k+1)(k+2)}{2}.$$

## Try it

Why is the inductive step alone insufficient?

<details>
<summary>Show solution</summary>

A rule that carries truth forward needs a true starting point. For instance, if $k>10$ then $k+1>10$, yet the claim fails at 1.

</details>
