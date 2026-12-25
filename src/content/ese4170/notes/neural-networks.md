---
title: "10 · Multilayer perceptrons and backpropagation"
order: 10
section: "Module 6 · Neural networks"
---

*Module 6 · pp. 1–48 · operations and training algorithms* · [Contents](/courses/ese4170/module-guide/#contents)

## A network that actually solves XOR

A neuron first computes a weighted sum and then applies an activation. Stacking affine layers alone collapses to a single affine map, since $A(B\mathbf x+\mathbf c)+\mathbf d=AB\mathbf x+(A\mathbf c+\mathbf d)$. Nonlinear hidden activations make it possible to build new features.

The slides use bipolar inputs $x_1,x_2\in\{-1,1\}$ for the network example. Write $s=x_1+x_2$. The two hidden nodes and output are

$$
z_1=\operatorname{sign}(0.5+s),\quad
z_2=\operatorname{sign}(-1.5+s),\quad
y=\operatorname{sign}(-1+0.7z_1-0.4z_2).
$$

| Inputs | $s$ | $(z_1,z_2)$ | Output net | $y$ |
|---|---:|---|---:|---:|
| $(-1,-1)$ | −2 | $(-1,-1)$ | −1.3 | −1 |
| $(-1,1)$ | 0 | $(1,-1)$ | 0.1 | 1 |
| $(1,-1)$ | 0 | $(1,-1)$ | 0.1 | 1 |
| $(1,1)$ | 2 | $(1,1)$ | −0.7 | −1 |

The first unit tests whether at least one input is positive. The second tests whether both are positive. The output accepts the first condition and rejects the second. The construction explains how a hidden layer makes a previously inseparable problem separable.

A sufficiently wide hidden layer with a suitable nonlinear activation can approximate continuous functions on compact sets arbitrarily closely. This existence result gives no promise about the width needed, the training path or generalization.

## Reading the indices

For one sample $n$, $\mathbf x$ is the input, $\mathbf t$ is the target and $\mathbf y$ is the network output. In earlier chapters $y_i$ often meant an observed label. Here $y_k$ denotes a prediction. In every weight subscript the **destination comes first**.

| Edge | Weight | Value arriving from source | Sensitivity at destination |
|---|---|---|---|
| Input $i$ to hidden $j$ | $w_{ji}$ | $x_i$ | $\delta_j$ |
| Hidden $j$ to output $k$ | $w_{kj}$ | $z_j$ | $\delta_k$ |

Use $x_0=1$ for the input bias. If an output bias is drawn, include $z_0=1$ and its weight $w_{k0}$. A diagram with no output bias has no such term. With $D$ raw inputs, $N_h$ hidden nodes and $C$ outputs, the number of weights is $(D+1)N_h+N_hC$, plus $C$ if output biases are present.

## Operations in a forward pass

$$
net_j=\sum_{i=0}^D w_{ji}x_i,\qquad z_j=f(net_j),\qquad
net_k=\sum_{j=1}^{N_h}w_{kj}z_j,\qquad y_k=f(net_k).
$$

Add $w_{k0}$ to $net_k$ when appropriate. A net is the **pre-activation**. The activation is the value sent to the next layer. Common choices and their useful derivatives are

$$
\sigma(a)=\frac1{1+e^{-a}},\quad \sigma'(a)=\sigma(a)(1-\sigma(a)),\qquad
\tanh'(a)=1-\tanh^2(a).
$$

The sign activation works for the XOR table. Its derivative is zero away from the threshold and undefined at it, so ordinary gradient training needs a different activation. Sigmoid and tanh have small derivatives when saturated.

The course backpropagation derivation uses the half squared error

$$
E_n=\frac12\sum_{k=1}^C(y_k-t_k)^2,\qquad E=\sum_n E_n.
$$

The half cancels the factor two from differentiation. Several independent sigmoid outputs need not sum to one.

## Why each derivative has this form

Define the signed sensitivity $\delta_u=-\partial E_n/\partial net_u$. The minus sign is already included, so the update will have a **plus** sign.

### An output weight has one direct path

Only the $k$th error term depends directly on $w_{kj}$. All incoming activations are held fixed for this partial derivative. In $net_k=\sum_r w_{kr}z_r$, every term except $w_{kj}z_j$ disappears on differentiation. Hence

$$
\begin{aligned}
\frac{\partial E_n}{\partial w_{kj}}
&=\frac{\partial E_n}{\partial y_k}
\frac{\partial y_k}{\partial net_k}
\frac{\partial net_k}{\partial w_{kj}}\\
&=(y_k-t_k)f'(net_k)z_j=-\delta_kz_j,\\
\delta_k&=(t_k-y_k)f'(net_k).
\end{aligned}
$$

For the sigmoid, $f'(net_k)=y_k(1-y_k)$. The sigmoid derivative stays in this formula because the loss is squared error. In binary logistic cross-entropy it canceled with a denominator.

### A hidden weight has several paths

Changing $w_{ji}$ changes $z_j$, which feeds **every** output connected to hidden unit $j$. Apply the chain rule to all those paths,

$$
\begin{aligned}
\frac{\partial E_n}{\partial z_j}
&=\sum_k\frac{\partial E_n}{\partial net_k}
\frac{\partial net_k}{\partial z_j}
=-\sum_k\delta_k w_{kj},\\
\delta_j&=f'(net_j)\sum_k w_{kj}\delta_k,\\
\frac{\partial E_n}{\partial w_{ji}}&=-\delta_j x_i.
\end{aligned}
$$

Each output contributes its own sensitivity multiplied by the edge that carried $z_j$ forward. Contributions can reinforce or cancel. The hidden unit has no supplied target of its own.

### Apply the gradients together

$$
\boxed{w_{kj}'=w_{kj}+\eta\delta_kz_j,\qquad
w_{ji}'=w_{ji}+\eta\delta_jx_i}.
$$

The hidden deltas require the **old** output weights. Using recently updated weights mixes two network states. Compute all sensitivities first. A bias update uses source value one. An incoming edge from a zero-valued input has zero data gradient on that example.

In matrix form, let $U$ hold hidden weights and $V$ hold output weights, with biases written separately. The symbol $\odot$ means coordinatewise multiplication.

$$
\begin{aligned}
\boldsymbol\delta_{\rm out}&=(\mathbf t-\mathbf y)\odot f'(\mathbf{net}_{\rm out}),\\
\boldsymbol\delta_{\rm hid}&=(V^T\boldsymbol\delta_{\rm out})\odot f'(\mathbf{net}_{\rm hid}),\\
\Delta V&=\eta\boldsymbol\delta_{\rm out}\mathbf z^T,\qquad
\Delta U=\eta\boldsymbol\delta_{\rm hid}\mathbf x^T.
\end{aligned}
$$

The transpose sends output information back to the hidden layer. If the bias is stored as a column of $V$, omit that column in the backward multiplication. The bias unit is a constant.

## Worked pass A · two hidden nodes, two outputs

Use $\mathbf x=(1,1,0)^T$ including the bias, target $(t_3,t_4)=(1,0)$, sigmoid units and $\eta=0.2$. The first column in each matrix is a bias column.

$$
W_{JI}=\begin{bmatrix}0.1&-0.1&0.3\\-0.2&0.2&-0.1\end{bmatrix},
\qquad
W_{KJ}=\begin{bmatrix}-0.3&0.4&0.2\\0.1&-0.4&0.2\end{bmatrix}.
$$

**Forward.** Both hidden nets are zero. Thus $z_1=z_2=0.5$. The two output nets are $-0.3+0.4(0.5)+0.2(0.5)=0$ and $0.1-0.4(0.5)+0.2(0.5)=0$. Both outputs equal 0.5 and $E_n=\tfrac12(0.25+0.25)=0.25$.

**Backward.** Every activation derivative is 0.25. The output sensitivities are $\delta_3=0.125,\delta_4=-0.125$. Now use the two non-bias columns of the old output matrix,

$$
\begin{aligned}
\delta_1&=0.25[0.4(0.125)+(-0.4)(-0.125)]=0.025,\\
\delta_2&=0.25[0.2(0.125)+0.2(-0.125)]=0.
\end{aligned}
$$

The two outputs disagree about how hidden unit 2 should change, and their contributions cancel exactly. Hidden unit 1 receives two contributions in the same direction.

**Update.** The full increment matrices are

$$
\Delta W_{JI}=\begin{bmatrix}0.005&0.005&0\\0&0&0\end{bmatrix},\qquad
\Delta W_{KJ}=\begin{bmatrix}0.025&0.0125&0.0125\\-0.025&-0.0125&-0.0125\end{bmatrix}.
$$

For example, $w_{31}'=0.4125$, $w_{41}'=-0.4125$, $w_{11}'=-0.095$ and $w_{20}'=-0.2$. The last input column stays fixed because $x_2=0$.

## Worked pass B · reconstructed three-output practice

The earlier reconstruction used $\mathbf x=(1,-1,1)^T$ including bias, $\mathbf t=(0,1,0)^T$, three hidden nodes, three sigmoid outputs, all input-to-hidden weights $-0.5$, all hidden-to-output weights $0.5$, and $\eta=0.2$. The calculation assumes no extra output bias.

All hidden nets equal $-0.5(1-1+1)=-0.5$, so $z=0.377541$. Each output net equals $3(0.5)z=0.566311$ and each $y=0.637912$. The sample error is approximately $0.472485$.

$$
\begin{aligned}
\boldsymbol\delta_{\rm out}&\approx(-0.147345,\ 0.083635,\ -0.147345)^T,\\
\delta_{j=2}&=z(1-z)\,0.5\sum_k\delta_k\approx-0.024799.
\end{aligned}
$$

For the edge from hidden 2 to output 3, use the **output** delta and hidden activation. For input 2 to hidden 2, use the **hidden** delta and raw input,

$$
\begin{aligned}
(W_{KJ}')_{32}&=0.5+0.2(-0.147345)(0.377541)\approx0.488874,\\
(W_{JI}')_{22}&=-0.5+0.2(-0.024799)(1)\approx-0.504960.
\end{aligned}
$$

The identical hidden units receive identical gradients. Their symmetry persists, explaining why identical initialization wastes hidden capacity even when some weights do change.

## Training protocols and practical choices

1. **Sequential or stochastic training** updates after one example. **Batch training** holds the parameters fixed for all examples and sums their gradients before updating. A mini-batch does this for a subset. Simultaneous layer updates are required within each ordinary gradient step under all three schedules.
2. **Initialization** should break symmetry. The slides use small random values with scale related to inverse square root of fan-in. Large initial nets can saturate sigmoid units.
3. **Scaling** uses training statistics. Standardization gives $(x-\mu)/s$ and min–max scaling gives $(x-x_{\min})/(x_{\max}-x_{\min})$. Reuse the fitted values at evaluation. Handle constant features before division. The slides also show division by a nonzero median and a tanh transform.
4. **Width** controls capacity. The slide heuristic of roughly one weight per ten examples is a starting estimate for a small network. Select width by validation performance.
5. **Learning rate** affects the path through a nonconvex objective. Divergence suggests lowering it. Slow improvement can also come from saturation or poorly scaled features.
6. **Overtraining** is visible when training loss keeps decreasing while validation loss rises. Retain the best validation checkpoint. Adding $\lambda\|W\|_F^2$ contributes $2\lambda W$ to the gradient for the penalized weights.

**Check.** If $x_i=0$, can its hidden destination still have nonzero sensitivity? Yes. Its sensitivity depends on downstream weights and output errors. Only the update through this particular incoming edge must vanish.
