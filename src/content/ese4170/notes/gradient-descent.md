---
title: "02 · Convexity and gradient descent"
order: 2
section: "Module 1 · Foundations"
---

*Module 1 · pp. 49–96* · [Contents](/courses/ese4170/module-guide/#contents)

## What a stationary point tells us

A global minimum beats every feasible point. A local minimum only has to beat nearby feasible points. At a differentiable interior unconstrained minimum, every directional derivative vanishes, so $\nabla g(\mathbf w^*)=0$. At a boundary this test can fail. For example, minimizing $x$ over $x\ge0$ gives $x^*=0$ with derivative one.

The gradient stacks the first partial derivatives. The Hessian $H_{ij}=\partial^2g/\partial w_i\partial w_j$ describes how the gradient changes. Near a stationary point, the leading quadratic change along $\mathbf v$ is $\tfrac12t^2\mathbf v^TH\mathbf v$.

| Hessian at a stationary point | Conclusion |
|---|---|
| Positive definite | Strict local minimum |
| Negative definite | Strict local maximum |
| Both positive and negative eigenvalues | Saddle |
| Semidefinite with zero eigenvalues | The second-order test can be inconclusive |

At zero, $x^4,-x^4,x^3$ all have zero first and second derivatives. They give a minimum, a maximum and neither, respectively.

On a convex domain a convex function satisfies, for $0\le t\le1$,

$$
g(t\mathbf u+(1-t)\mathbf v)\le t g(\mathbf u)+(1-t)g(\mathbf v).
$$

The graph lies below its chords. If a better point existed elsewhere, moving even a little toward it would improve the objective. Hence every local minimum is global. For a twice continuously differentiable function on an open convex domain, a PSD Hessian **everywhere** characterizes convexity. Positive definiteness everywhere implies strict convexity, so a minimum, if attained, is unique. Nonnegative weighted sums preserve convexity. This is why adding a squared penalty to OLS is safe.

## Why subtract the gradient?

Taylor expansion for a small step $\mathbf s$ gives

$$
g(\mathbf w+\mathbf s)=g(\mathbf w)+\nabla g(\mathbf w)^T\mathbf s+O(\|\mathbf s\|^2).
$$

Among steps of a fixed Euclidean length, the dot product is smallest when the step points opposite the gradient. With $\mathbf s=-\eta\nabla g$, the linear term becomes $-\eta\|\nabla g\|^2$. A large step can make the neglected term dominate. The iteration is

$$
\boxed{\mathbf w^{(k+1)}=\mathbf w^{(k)}-\eta\nabla g(\mathbf w^{(k)})}.
$$

Parentheses mark the iteration, so $w_1^{(2)}$ means coordinate 1 after two updates. Compute **all** gradient components at the same old vector.

## One-dimensional trace and learning-rate stability

The slide example $g(w)=w^2+2w+2=(w+1)^2+1$ has derivative $2w+2$ and minimum $g(-1)=1$. Starting at zero with $\eta=0.1$ gives

| $k$ | $w^{(k)}$ | $g'(w^{(k)})$ | Next weight |
|---:|---:|---:|---:|
| 0 | 0 | 2 | −0.2 |
| 1 | −0.2 | 1.6 | −0.36 |
| 2 | −0.36 | 1.28 | −0.488 |
| 3 | −0.488 | 1.024 | −0.5904 |

Subtract the optimum from the update. The error $e_k=w^{(k)}+1$ obeys $e_{k+1}=(1-2\eta)e_k$. Its magnitude shrinks if $|1-2\eta|<1$, or $0<\eta<1$. At $\eta=0.5$ the optimum is reached in one step. At $0.75$ the sign alternates and the error halves. At $1$ the iterates oscillate forever unless already optimal.

The earlier quiz variant $w^2+4w+5=(w+2)^2+1$ has the same curvature. Starting at zero with $\eta=0.1$ gives $-0.4,-0.72,-0.976$. The optimum moves to $-2$, while the convergence factor stays at $0.8$.

## Two coordinates and different curvatures

For $g=\tfrac12w_1^2+w_2^2$, the gradient is $(w_1,2w_2)^T$ and $H=\operatorname{diag}(1,2)$. Starting from $(1,1)^T$ with $\eta=0.2$,

$$
(1,1)\to(0.8,0.6)\to(0.64,0.36)\to(0.512,0.216).
$$

The second coordinate has twice the curvature. It decays faster at this step size. More generally, for a positive definite quadratic with Hessian $H$, subtracting the stationary equation gives $\mathbf e_{k+1}=(I-\eta H)\mathbf e_k$. In eigenvector direction $j$ the multiplier is $1-\eta\lambda_j$. All directions contract for $0<\eta<2/\lambda_{\max}(H)$. This bound is specific to the quadratic analysis.

**Practice from p. 96.** Take $g=w_1^2+2w_1+2w_2^2+2$. Completing squares gives $(w_1+1)^2+2w_2^2+1$. Its gradient is $(2w_1+2,4w_2)^T$ and the Hessian has eigenvalues 2 and 4. The unique global minimum is 1 at $(-1,0)^T$. Choose $(0,1)^T$ and $\eta=0.1$. The first three iterates are $(-0.2,0.6)$, $(-0.36,0.36)$ and $(-0.488,0.216)$. Replacing $w_1+1$ by $w_1$ gives the centered quiz variant.

## Stopping without fooling yourself

Check a small gradient norm, a small step norm, a small **absolute** change in objective, or a maximum iteration count. For fixed $\eta$, the step norm equals $\eta\|\nabla g\|$. An extremely small learning rate can make the step tiny while the gradient remains large. In the 1D example, $\lvert g'(w^{(k)})\rvert=2(0.8)^k$. A tolerance of 0.1 first passes at $k=14$.

**Check.** Does unchanged loss prove convergence? At $\eta=1$ the first example alternates between $0$ and $-2$, both with loss 2 and nonzero derivative. Inspect the weights or gradient too.
