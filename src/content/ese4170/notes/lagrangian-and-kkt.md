---
title: "08 · Constrained optimization, KKT and duality"
order: 8
section: "Module 5 · SVMs"
---

*Module 5 · pp. 15–43 · foundation for the SVM dual* · [Contents](/courses/ese4170/module-guide/#contents)

## Keep one sign convention throughout

The course writes inequalities as $c_i(\mathbf x)\ge0$. For equality constraints $h_j(\mathbf x)=0$, use unrestricted multipliers $\nu_j$. The Lagrangian is

$$
L_P(\mathbf x,\boldsymbol\lambda,\boldsymbol\nu)
=f(\mathbf x)-\sum_i\lambda_i c_i(\mathbf x)-\sum_j\nu_jh_j(\mathbf x),
\qquad \lambda_i\ge0.
$$

Why the minus sign? For feasible $\mathbf x$, subtracting any nonnegative multiplier times a nonnegative constraint can only lower the objective. The equality terms vanish. If a problem uses $g_i\le0$, substituting $c_i=-g_i$ gives the familiar plus sign. Flipping the inequality without flipping the sign changes the problem.

At a regular smooth equality boundary, first-order feasible directions are tangent to the boundary. A nonzero component of the objective gradient along the tangent would allow a descent step. At an optimum the gradient must therefore lie in the span of the constraint normals. Inequalities also allow motion into the feasible region, which restricts the multiplier signs.

## The four KKT checks

| Condition | Equation | What to do |
|---|---|---|
| Stationarity | $\nabla_{\mathbf x}L_P=0$ | Differentiate with respect to primal variables |
| Primal feasibility | $c_i\ge0,\ h_j=0$ | Substitute into every original constraint |
| Dual feasibility | $\lambda_i\ge0$ | Reject negative inequality multipliers |
| Complementary slackness | $\lambda_i c_i=0$ | For each inequality, at least one factor vanishes |

An inactive constraint has $c_i>0$, forcing $\lambda_i=0$. A positive multiplier forces an active constraint. An active constraint can still have a zero multiplier. For example, minimizing $x^2$ over $x\ge0$ gives $x^*=0$ and $\lambda^*=0$. Equality constraints are always enforced and their multipliers can have either sign.

Under suitable constraint qualifications these conditions are necessary at a local minimum. For convex $f$, concave $c_i$ and affine equalities, any KKT point is globally optimal. In the convex setting, strict feasibility of the inequalities together with the equalities is a standard sufficient condition for strong duality under the usual domain assumptions.

## Three related slide examples

**On the circle.** Minimize $x_1+x_2$ subject to $x_1^2+x_2^2=2$. With $h=x_1^2+x_2^2-2$, stationarity gives $1=2\nu x_1=2\nu x_2$. Hence $x_1=x_2=\pm1$. Evaluate both. The minimum is $-2$ at $(-1,-1)$ and the maximum is 2 at $(1,1)$.

**Inside the disk.** Change the condition to $c_1=2-x_1^2-x_2^2\ge0$. An interior point would require the nonzero vector $(1,1)^T$ to vanish. On the boundary, $1+2\lambda_1x_j=0$, so dual feasibility selects $(-1,-1)$ with $\lambda_1=1/2$.

**Inside the upper half-disk.** Add $c_2=x_2\ge0$. The old answer is infeasible. For each fixed $x_2\ge0$, the smallest allowed $x_1$ is $-\sqrt{2-x_2^2}$. Increasing $x_2$ raises both terms of the resulting objective, so the minimum is at $(-\sqrt2,0)$. Both constraints bind. Stationarity gives

$$
1+2\lambda_1x_1=0,\qquad 1+2\lambda_1x_2-\lambda_2=0,
$$

hence $\lambda_1=1/(2\sqrt2)$ and $\lambda_2=1$. The new multiplier accounts for the blocked downward direction.

## What the dual maximizes

Hold the multipliers fixed and minimize over the primal variables in their domain, dropping the constraints already included in $L_P$,

$$
q(\boldsymbol\lambda,\boldsymbol\nu)=\inf_{\mathbf x}L_P(\mathbf x,\boldsymbol\lambda,\boldsymbol\nu).
$$

For any feasible $\tilde{\mathbf x}$,

$$
q(\boldsymbol\lambda,\boldsymbol\nu)\le L_P(\tilde{\mathbf x},\boldsymbol\lambda,\boldsymbol\nu)
\le f(\tilde{\mathbf x}).
$$

Every dual-feasible choice supplies a lower bound. Maximizing $q$ seeks the largest one. This is weak duality, $d^*\le p^*$. Strong duality means equal optimal values. The vectors solving the two problems generally have different dimensions and meanings. The infimum of affine functions of the multipliers is concave. If a remaining linear term is unbounded below in some free variable, $q=-\infty$. This observation explains the SVM constraint obtained from $b$.

### Slide problem with one multiplier

Minimize $\tfrac12(x_1^2+x_2^2)$ with $x_1\ge1$. Form $L_P=\tfrac12(x_1^2+x_2^2)-\lambda(x_1-1)$. For each fixed $\lambda$, minimizing gives $x_1=\lambda,x_2=0$. Substitute into the **entire Lagrangian**,

$$
q(\lambda)=\tfrac12\lambda^2-\lambda(\lambda-1)=\lambda-\tfrac12\lambda^2.
$$

The maximum over $\lambda\ge0$ occurs at 1. Recover $(1,0)$ with primal and dual values both $1/2$. Substituting into $f$ alone would have lost the linear term.

### Two bounds from the mock exam

Minimize $(x-2)^2$ subject to $3\le x\le5$. The unconstrained minimum lies left of the interval. The lower bound is active at $x^*=3$, and the upper bound is slack. Stationarity $2(x-2)-\lambda_1+\lambda_2=0$ then gives $(\lambda_1,\lambda_2)=(2,0)$.

For a complete dual derivation, set $u=x-2$. Then $L_P=u^2-(\lambda_1-\lambda_2)u+\lambda_1-3\lambda_2$. Completing the square yields

$$
q=\lambda_1-3\lambda_2-\frac{(\lambda_1-\lambda_2)^2}{4}.
$$

At $(2,0)$ this lower bound is 1. The feasible point $x=3$ also costs 1. Equality certifies optimality without another derivative test.

### Reproducing the quiz result

The earlier review retained $q(\lambda)=\lambda-\lambda^2/3$. An equivalent practice problem giving exactly that dual is to minimize $x_1^2+x_1x_2+x_2^2$ with $x_2\ge1$. Stationarity gives $2x_1+x_2=0$ and $x_1+2x_2=\lambda$, so $x_1=-\lambda/3$ and $x_2=2\lambda/3$. Substitution yields the stated dual. Its derivative $1-2\lambda/3$ vanishes at $3/2$. The recovered point $(-1/2,1)$ gives $p^*=d^*=3/4$.

**Check.** Differentiating $L_P$ with respect to every inequality multiplier and setting each derivative to zero would force every bound to bind. That would demand both $x=3$ and $x=5$ in the interval example. Use complementary slackness instead.
