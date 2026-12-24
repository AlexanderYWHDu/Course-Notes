---
title: Gradient descent
sample: true
order: 2
---

The gradient points in the direction of steepest local increase. For a differentiable loss $L$, take a small step in the opposite direction.

## Learning rate

$$
w_{t+1}=w_t-\eta\nabla L(w_t)
$$

For $L(w)=(w-3)^2$, the new error is $(1-2\eta)(w_t-3)$. Its magnitude shrinks whenever $0<\eta<1$.

## Try it

Start at $w_0=1$ with $\eta=0.25$. Find the next two values.

<details>
<summary>Show solution</summary>

The derivative at 1 is $-4$, giving $w_1=2$. The derivative is now $-2$, so $w_2=2.5$. Each step halves the remaining distance to 3.

</details>
