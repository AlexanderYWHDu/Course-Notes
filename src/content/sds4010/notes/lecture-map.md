---
title: "Probability · Chapters and lecture map"
order: 0
section: "Start here"
---

**Washington University in St. Louis · Fall 2026 · Lectures 1–40**

These notes follow the probability lectures by Bill Katsianos and incorporate worked explanations from discussion, homework and practice exams. Topics that recurred in the review lectures appear together. Each chapter lists its source lectures. The final chapter combines several methods in each problem.

[Chapters](#chapters) · [Lecture map](#lecture-map) · [Worked review](/courses/sds4010/worked-review/)

## Where to begin

- **Choosing a distribution.** First decide whether you are counting outcomes, waiting for an event or measuring a proportion. Use Chapters 4 and 6, then compare the multivariate models in Chapter 11.
- **Working from a joint law.** Sketch the support, integrate out a coordinate and normalize the slice. Chapters 8–11 revisit the same triangle using four methods.
- **Working with a sum.** Determine whether the number of terms is fixed, random or part of a stopping rule. Chapters 10, 13 and 16 explain how this changes the calculation.
- **Reviewing for an exam.** Use the lecture map below to locate definitions. Try Chapter 18 without looking at the solutions, then return to the relevant derivation.

## Notation

| Symbol or convention | Meaning |
|---|---|
| $p_X$, $f_X$, $F_X$ | Probability mass, density and cumulative distribution function |
| $F_X(x^-)$ | Probability strictly below $x$ |
| $I_A$ | Indicator of event $A$ |
| $X_i$ vs. $X_{(i)}$ | Observation in sampling order vs. the $i$th smallest observation |
| $N(\mu,\sigma^2)$ | The second parameter is variance |
| $\operatorname{Gamma}(a,\lambda)$ | Shape $a$, rate $\lambda$, mean $a/\lambda$ |
| $\operatorname{Geom}(p)$ and $\operatorname{NegBin}(r,p)$ | Count trials including the final success |
| $Z_\alpha$ | Upper-tail quantile with $P(Z>Z_\alpha)=\alpha$ |
| $\log$, i.i.d. | Natural logarithm, independent and identically distributed |

Densities and probability masses are zero outside their stated supports unless specified otherwise. Independence is stated when a calculation needs it. Examples use the course conventions above.

## Chapters

1. [Events and counting](/courses/sds4010/events-and-counting/)
2. [Conditioning, Bayes' theorem and independence](/courses/sds4010/bayes/)
3. [Random variables, CDFs and moments](/courses/sds4010/expectation/)
4. [Counts, waiting trials and sampling without replacement](/courses/sds4010/discrete-models/)
5. [Densities, integration and uniform transformations](/courses/sds4010/densities-and-integrals/)
6. [Exponential, Erlang, Gamma and Beta distributions](/courses/sds4010/waiting-times-and-proportions/)
7. [The normal law and one-variable transformations](/courses/sds4010/normal-and-transformations/)
8. [Joint laws, integration regions and covariance](/courses/sds4010/joint-laws/)
9. [Conditional distributions, expectation and variance](/courses/sds4010/conditional-laws/)
10. [Independence, Jacobians, sums and order statistics](/courses/sds4010/transformations-and-sums/)
11. [Multinomial counts and Dirichlet proportions](/courses/sds4010/multinomial-and-dirichlet/)
12. [Jointly normal variables and linear combinations](/courses/sds4010/joint-normal/)
13. [PGFs, MGFs and random sums](/courses/sds4010/generating-functions/)
14. [Probability bounds, convergence and the CLT](/courses/sds4010/bounds-and-limits/)
15. [Estimation and normal sampling distributions](/courses/sds4010/statistics/)
16. [Poisson processes and arrival times](/courses/sds4010/poisson-processes/)
17. [Markov chains, absorption and holding times](/courses/sds4010/markov-chains/)
18. [Worked review across topics](/courses/sds4010/worked-review/)

## Lecture map

| Lecture | Topic | Chapters |
|---:|---|---|
| 1 | Sample spaces, events, birthdays and waiting times | [01](/courses/sds4010/events-and-counting/), [06](/courses/sds4010/waiting-times-and-proportions/) |
| 2 | Axioms, inclusion–exclusion and nested events | [01](/courses/sds4010/events-and-counting/) |
| 3 | Permutations, combinations and matching | [01](/courses/sds4010/events-and-counting/) |
| 4 | Conditional sample spaces | [02](/courses/sds4010/bayes/) |
| 5 | Chain rule, partitions and first-step equations | [02](/courses/sds4010/bayes/), [17](/courses/sds4010/markov-chains/) |
| 6 | Bayes' theorem and base rates | [02](/courses/sds4010/bayes/) |
| 7 | Odds and likelihood ratios | [02](/courses/sds4010/bayes/) |
| 8 | Pairwise and mutual independence | [02](/courses/sds4010/bayes/) |
| 9 | Random variables, mass and mixed laws | [03](/courses/sds4010/expectation/) |
| 10 | CDF limits, continuity and jumps | [03](/courses/sds4010/expectation/) |
| 11 | LOTUS, expectation, variance and discrete uniform laws | [03](/courses/sds4010/expectation/) |
| 12 | Bernoulli, binomial, geometric and negative binomial laws | [04](/courses/sds4010/discrete-models/) |
| 13 | Hypergeometric support and finite populations | [04](/courses/sds4010/discrete-models/), [08](/courses/sds4010/joint-laws/) |
| 14 | Poisson counts and the rare-event limit | [04](/courses/sds4010/discrete-models/), [16](/courses/sds4010/poisson-processes/) |
| 15 | First midterm review | [01](/courses/sds4010/events-and-counting/), [02](/courses/sds4010/bayes/), [03](/courses/sds4010/expectation/), [04](/courses/sds4010/discrete-models/), [18](/courses/sds4010/worked-review/) |
| 16 | Densities and piecewise CDFs | [05](/courses/sds4010/densities-and-integrals/) |
| 17 | Change of variables, expectation and tail integration | [05](/courses/sds4010/densities-and-integrals/), [07](/courses/sds4010/normal-and-transformations/) |
| 18 | Uniform distributions and inverse sampling | [05](/courses/sds4010/densities-and-integrals/) |
| 19 | Exponential waiting times and Erlang survival | [06](/courses/sds4010/waiting-times-and-proportions/), [16](/courses/sds4010/poisson-processes/) |
| 20 | Gamma and Beta integrals and scaling | [06](/courses/sds4010/waiting-times-and-proportions/) |
| 21 | Normal probabilities, quantiles and distribution review | [06](/courses/sds4010/waiting-times-and-proportions/), [07](/courses/sds4010/normal-and-transformations/) |
| 22 | Joint CDFs, discrete vectors and marginal laws | [08](/courses/sds4010/joint-laws/) |
| 23 | Joint densities and integration regions | [08](/courses/sds4010/joint-laws/) |
| 24 | Indicators, covariance and correlation | [04](/courses/sds4010/discrete-models/), [08](/courses/sds4010/joint-laws/) |
| 25 | Conditional laws, thinning and Bayes' rule | [09](/courses/sds4010/conditional-laws/) |
| 26 | Total probability and ratio distributions | [09](/courses/sds4010/conditional-laws/), [10](/courses/sds4010/transformations-and-sums/) |
| 27 | Iterated expectations and conditional covariance calculations | [09](/courses/sds4010/conditional-laws/) |
| 28 | Conditional variance and total variance | [09](/courses/sds4010/conditional-laws/) |
| 29 | Independence and the Jacobian formula | [10](/courses/sds4010/transformations-and-sums/) |
| 30 | Sums, random sums and order statistics | [10](/courses/sds4010/transformations-and-sums/), [13](/courses/sds4010/generating-functions/) |
| 31 | Trinomial, multinomial and Dirichlet laws | [11](/courses/sds4010/multinomial-and-dirichlet/) |
| 32 | Second midterm review | [05](/courses/sds4010/densities-and-integrals/), [06](/courses/sds4010/waiting-times-and-proportions/), [07](/courses/sds4010/normal-and-transformations/), [08](/courses/sds4010/joint-laws/), [09](/courses/sds4010/conditional-laws/), [18](/courses/sds4010/worked-review/) |
| 33 | Bivariate and multivariate normal laws | [12](/courses/sds4010/joint-normal/) |
| 34 | Probability- and moment-generating functions | [13](/courses/sds4010/generating-functions/) |
| 35 | Markov, Chebyshev, Chernoff, Cauchy–Schwarz and Jensen | [14](/courses/sds4010/bounds-and-limits/) |
| 36 | Convergence, LLN and CLT | [14](/courses/sds4010/bounds-and-limits/) |
| 37 | Estimation, chi-square and Student's t | [15](/courses/sds4010/statistics/) |
| 38 | Poisson processes and superposition | [16](/courses/sds4010/poisson-processes/) |
| 39 | Discrete- and continuous-time Markov chains | [17](/courses/sds4010/markov-chains/) |
| 40 | Final review across distributions, vectors, independence and transforms | [07](/courses/sds4010/normal-and-transformations/), [08](/courses/sds4010/joint-laws/), [09](/courses/sds4010/conditional-laws/), [10](/courses/sds4010/transformations-and-sums/), [11](/courses/sds4010/multinomial-and-dirichlet/), [12](/courses/sds4010/joint-normal/), [13](/courses/sds4010/generating-functions/), [14](/courses/sds4010/bounds-and-limits/), [18](/courses/sds4010/worked-review/) |
