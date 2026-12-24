---
title: Least squares regression
sample: true
order: 2
---

A line predicts a response using $\hat y=b_0+b_1x$. A residual measures the signed vertical distance from a point to the line.

## Fitting a line

Choose the intercept and slope that minimize $\sum_i (y_i-\hat y_i)^2$. Plot residuals against fitted values. Curvature suggests that a straight line may miss systematic structure.

## Try it

For the fitted line $\hat y=2+3x$, calculate the residual at $(4,11)$.

<details>
<summary>Show solution</summary>

The prediction is 14. Subtracting it from the observation gives $11-14=-3$. The point lies below the fitted line.

</details>
