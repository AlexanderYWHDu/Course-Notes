---
title: "12 · Naïve Bayes, smoothing and text classification"
order: 12
section: "Module 7 · KNN & Bayes"
---

*Module 7 · pp. 24–43* · [Contents](/courses/ese4170/module-guide/#contents)

## What the independence assumption buys

Bayes’ rule compares $P(\mathcal C_k)p(\mathbf x\mid\mathcal C_k)$ across classes. The chain rule for two features gives

$$
P(x_1,x_2\mid\mathcal C_k)
=P(x_1\mid\mathcal C_k)P(x_2\mid x_1,\mathcal C_k).
$$

Naïve Bayes assumes the second factor reduces to $P(x_2\mid\mathcal C_k)$ and generalizes the factorization across all features. Knowing the class removes the need to condition on other features in the model. The features can remain associated in the pooled population.

For $d$ binary features, a full joint distribution needs $2^d-1$ free probabilities per class. Conditional independence reduces that to $d$. The cost is that correlated evidence can be counted more than once.

$$
s_k=P(\mathcal C_k)\prod_{j=1}^d P(x_j\mid\mathcal C_k),\qquad
\hat y=\arg\max_k s_k,\qquad P(\mathcal C_k\mid\mathbf x)=\frac{s_k}{\sum_r s_r}.
$$

Use scores directly for the class choice. Normalize for probabilities when the sum is positive. For long products, compare $\ln P(\mathcal C_k)+\sum_j\ln P(x_j\mid\mathcal C_k)$ to avoid numerical underflow. Taking logs cannot fix an actual zero count.

## The blue square from the slides

There are seven positive and five negative samples. Of the positives, three are blue and five are squares. Of the negatives, three are blue and three are squares.

$$
\begin{aligned}
s_+&=\frac7{12}\frac37\frac57=\frac5{28}\approx0.17857,\\
s_-&=\frac5{12}\frac35\frac35=\frac3{20}=0.15.
\end{aligned}
$$

The negative class has the larger likelihood, $0.36$ versus about $0.3061$. The positive prior reverses the ordering. Normalizing gives $P(+\mid\mathbf x)=25/46\approx0.5435$. The slide value near 0.18 is an unnormalized score.

## The yellow square and two denominator conventions

Yellow was absent from both classes. Raw frequency estimates give two zero scores and an undefined normalized posterior $0/0$. Smoothing allocates some probability to previously unseen outcomes.

**Reproducing pp. 33–35.** The toy calculation adds two to the class denominator for the unseen color and retains the original square frequency. Using exact fractions gives

$$
s_+^{\rm slide}=\frac7{12}\frac1{7+2}\frac57=\frac5{108},\qquad
s_-^{\rm slide}=\frac5{12}\frac1{5+2}\frac35=\frac1{28}.
$$

The predicted class is positive. Rounding the intermediate factors explains small differences from the printed scores.

**Normalized categorical add-one estimation.** For feature $j$ with $V_j$ possible values, add one count to each of its possible outcomes within a class,

$$
\hat P(X_j=v\mid\mathcal C_k)
=\frac{N_{j,v,k}+1}{N_k+V_j}.
$$

The sum of the numerators is $N_k+V_j$. This explains exactly which number belongs in the denominator. There are four possible colors and two shapes in the example. If smoothing both features consistently with empirical class priors, the scores become

$$
s_+=\frac7{12}\frac1{11}\frac69\approx0.03535,\quad
s_-=\frac5{12}\frac19\frac47\approx0.02646.
$$

Both calculations select positive, but their scores differ. The number of columns in a dataset need not equal the number of outcomes of an individual feature. State the convention used.

## A practice calculation with two binary features

For query (Red, Large), each class has four examples. The Red and Large counts are $(3,2)$ for class 1 and $(1,3)$ for class 2.

| Estimate | Score for class 1 | Score for class 2 | Posterior of class 1 |
|---|---|---|---|
| Empirical | $\frac12\frac34\frac24=3/16$ | $\frac12\frac14\frac34=3/32$ | $2/3$ |
| Add one | $\frac12\frac46\frac36=1/6$ | $\frac12\frac26\frac46=1/9$ | $3/5$ |

The winning label is unchanged. Smoothing reduces the strength of the evidence in this example.

**Reconstructed practice with $(B,Z)$.** Six Yes rows had counts 1 for B and 2 for Z. Eight No rows had counts 2 and 3. Thus $s_{\rm Yes}=(6/14)(1/6)(2/6)=1/42$ and $s_{\rm No}=(8/14)(2/8)(3/8)=3/56$. The normalized No probability is $9/13$. Marginal counts suffice here even though they could not determine which KNN rows to include.

## Multinomial Naïve Bayes for text

Tokenize the training documents, apply the chosen case and punctuation rules, optionally remove stop words, and form a training vocabulary. A bag-of-words vector records counts in a fixed order. Reordering a sentence leaves the vector unchanged. Repeating a term increases its contribution.

Let $n_{jk}$ be the total occurrences of word $j$ in class $k$, $T_k=\sum_j n_{jk}$ the total number of tokens in that class, and $V$ the vocabulary size. The class prior counts **documents**, while the word probabilities count **tokens**.

$$
\theta_{jk}=\frac{n_{jk}+1}{T_k+V},\qquad
\ln s_k=\ln P(\mathcal C_k)+\sum_j x_j\ln\theta_{jk}.
$$

The multinomial coefficient for the observed count vector is common to all classes and cancels when ranking. For equal priors, vocabulary (goal, team, vote) and class counts $(4,3,0)$ versus $(0,1,6)$, smoothing gives $(0.5,0.4,0.1)$ and $(0.1,0.2,0.7)$. A document with counts $(2,1,0)$ gives scores $0.5(0.5)^2(0.4)=0.05$ and $0.5(0.1)^2(0.2)=0.001$. The first class wins by a factor of 50.

**Check.** A known word absent from one class still has a vocabulary slot and receives a smoothed estimate. A word outside the entire training vocabulary needs a predefined policy such as ignoring it or mapping it to a trained unknown token.
