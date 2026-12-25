---
title: "04 · Likelihood, Bayes’ rule and MAP estimation"
order: 4
section: "Module 2 · Regression"
---

*Module 2 · pp. 44–67 · connection to Module 7* · [Contents](/courses/ese4170/module-guide/#contents)

## The same expression can answer different questions

Hold a parameter fixed and $p(\mathcal D\mid\mathbf w)$ describes how data might be generated. Hold the observations fixed and view the same expression as a function of $\mathbf w$. It is now a likelihood. A likelihood need not integrate to one over parameters.

The maximum likelihood estimate (MLE) chooses the parameter making the observed data most plausible under the model. Independent observations turn the joint likelihood into a product. The logarithm is strictly increasing, so taking logs preserves the maximizer and turns that product into a sum.

**Slide example.** Five independent draws from $N(\mu,1)$ are $0.1,-0.9,0.8,0.2,-0.1$. The allowed means are $-5,0,5$. Ignoring constants, the log likelihood is

$$
-\frac12\sum_i(x_i-\mu)^2
=-\frac12\left[\sum_i(x_i-\bar x)^2+5(\bar x-\mu)^2\right].
$$

The cross term disappears because $\sum_i(x_i-\bar x)=0$. The unrestricted estimate is $\bar x=0.02$. The closest allowed mean is zero. The data can favor a value that never appeared as an observation.

## When does MLE produce OLS?

Assume independent errors with $Y_i=\mathbf x_i^T\mathbf w+\epsilon_i$, $\epsilon_i\sim N(0,\sigma^2)$ and common positive variance. Conditioning on the inputs,

$$
\begin{aligned}
p(\mathbf y\mid\mathbf X,\mathbf w)
&=(2\pi\sigma^2)^{-N/2}
\exp\left[-\frac{\|\mathbf y-\mathbf X\mathbf w\|^2}{2\sigma^2}\right],\\
-\ln p(\mathbf y\mid\mathbf X,\mathbf w)
&=\frac N2\ln(2\pi\sigma^2)+\frac{1}{2\sigma^2}\|\mathbf y-\mathbf X\mathbf w\|^2.
\end{aligned}
$$

For fixed variance, the first term is constant in the weights and the second has a positive scale. Minimizing it gives the OLS solution. The algebraic OLS criterion itself needs no distributional assumption. Gaussian noise explains why a squared penalty on residuals is appropriate in this model.

If the variances are known but unequal, residual $i$ receives weight $1/\sigma_i^2$. An observation with twice the standard deviation receives one quarter of the weight. This follows by keeping the variance inside the sum.

## Why the prior can reverse a conclusion

Bayes’ rule combines prior plausibility with evidence,

$$
P(h\mid D)=\frac{P(D\mid h)P(h)}{\sum_jP(D\mid h_j)P(h_j)}.
$$

In the slides’ probability exercise, a hypothetical condition has prior probability $0.008$. A positive signal occurs with probability $0.99$ if the condition holds and $0.005$ otherwise. The posterior is

$$
P(h\mid +)=\frac{0.99(0.008)}{0.99(0.008)+0.005(0.992)}
=\frac{792}{792+496}\approx0.6149.
$$

In 100,000 trials the expected positive counts are 792 from the rare group and 496 from the much larger remaining group. This is why $P(+\mid h)$ and $P(h\mid+)$ differ. For a decision, comparing the two counts suffices. To report a probability, normalize them.

## From a Gaussian prior to Ridge

Maximum a posteriori estimation (MAP) chooses the mode of the posterior. The evidence $p(\mathcal D)$ is common to all candidate weights, hence

$$
\hat{\mathbf w}_{MAP}
=\arg\min_{\mathbf w}\{-\ln p(\mathcal D\mid\mathbf w)-\ln p(\mathbf w)\}.
$$

For a prior $\mathbf w\sim N(\mathbf m,\sigma_h^2 I)$ independent of the observation noise, multiply the negative log posterior by $2\sigma^2$ and discard additive constants,

$$
\hat{\mathbf w}_{MAP}=\arg\min_{\mathbf w}
\left[\|\mathbf y-\mathbf X\mathbf w\|^2+
\frac{\sigma^2}{\sigma_h^2}\|\mathbf w-\mathbf m\|^2\right].
$$

With $\mathbf m=0$ this gives Ridge with $\lambda=\sigma^2/\sigma_h^2$. More observation noise increases reliance on the prior. A wider prior weakens shrinkage. A prior constant across the admissible candidates yields the MLE ordering. An independent Laplace prior gives an absolute-value penalty.

**Two uses of MAP.** In regression the unknown being selected is a weight vector. In Naïve Bayes classification the candidates are class labels for a new input. The same posterior comparison appears in both places.

**Check.** If $\sigma=2$ and $\sigma_h=4$, then $\lambda=4/16=1/4$ under the SSE convention. Using the ratio of standard deviations would double this penalty.
