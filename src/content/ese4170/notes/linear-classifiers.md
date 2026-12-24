---
title: Linear decision boundaries
sample: true
order: 1
---

A linear classifier scores a vector $x$ with $s(x)=w^T x+b$. Points with positive scores fall on one side of a hyperplane. The weight vector $w$ points toward increasing scores.

## Moving the boundary

Adding one to $b$ raises every score equally. It moves the boundary without rotating it. Scaling both $w$ and $b$ by a positive constant leaves the predictions unchanged.

## Try it

Let $w=(2,-1)$ and $b=-3$. Which side contains $(3,2)$?

<details>
<summary>Show solution</summary>

The score is $2(3)-2-3=1$, so the point is on the positive side. Holding the first coordinate fixed, increasing the second to 3 would put it on the boundary.

</details>
