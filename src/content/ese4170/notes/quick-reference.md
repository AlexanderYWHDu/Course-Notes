---
title: "Calculation guide"
order: 17
section: "Review"
---

*Cross-module review · Modules 1–9* · [Contents](/courses/ese4170/module-guide/#contents)

## Which quantity does the question ask for?

| If the question asks for… | Compute… | Final check |
|---|---|---|
| A minimizer | Parameters solving the optimality conditions | Substitute to find the minimum value separately |
| An OLS fit | $\mathbf X^T\mathbf X$ and $\mathbf X^T\mathbf y$ | The residual is orthogonal to each column |
| A generalization estimate | Held-out performance after model selection | The test rows influenced no fitted transformation |
| A class | The index of the winning score | Check encoding and ties |
| A posterior | The winning score divided by the sum of class scores when using Bayes products | All class probabilities sum to one |
| A dual | Minimize the Lagrangian over primal variables, then maximize the bound | Include constraints on the multipliers |
| An SVM margin | Center-to-plane $1/\lVert\mathbf w\rVert$ under canonical scaling | Double it for full width |
| A network update | Destination sensitivity times source activation times $\eta$ | Every sensitivity uses the same old parameters |
| A tree split | Parent entropy minus size-weighted child entropy | Recompute counts at the current node |
| A K-means update | Assign all rows using frozen centers, then average each group | Squared error cannot rise after either exact step |
| DBSCAN roles | Count each closed neighborhood, including its center | Only core points expand a cluster |
| A hierarchical merge | Minimum off-diagonal cluster dissimilarity | Recompute affected distances using the specified linkage |
| PCA scores | Center rows and compute $\mathbf Z=\mathbf X\mathbf V_k$ | Use unit directions ordered by descending eigenvalue |

## One example through four learning rules

Take a positive observation with augmented input $\mathbf x=(1,2)^T$. Start the linear score at zero with $\mathbf w=(0,0)^T$ and set $\eta=0.1$. For the SVM use raw input 2 and separate $b=0$. Every method sees the same observation. The different updates come from different losses.

| Rule | Quantity driving one update | Increment in intercept and slope |
|---|---|---|
| Perceptron | Score zero predicts negative, so use $y=+1$ | $(0.1,0.2)$ |
| Logistic cross-entropy | $y-p=1-0.5=0.5$ | $(0.05,0.10)$ |
| Sigmoid neuron with half squared error | $(t-y)y(1-y)=(1-0.5)(0.25)$ | $(0.0125,0.025)$ |
| Linear SVM, one hinge term with $C=1$ | Signed margin below one, zero initial norm gradient | $(0.1,0.2)$ |

Repeat the comparison mentally at positive score 0.4. The perceptron is satisfied. The SVM still incurs hinge loss 0.6. Logistic regression and the sigmoid neuron both see a probability near 0.599. Their updates still differ by the sigmoid derivative. This is a useful way to recover the correct formula from the loss.

## How model complexity changes

| Choice | Typical effect of increasing it | Risk at the extreme |
|---|---|---|
| Polynomial degree | More flexible fit | Interpolation of noise |
| Ridge $\lambda$ | Stronger shrinkage | Underfitting |
| Soft-margin $C$ | More emphasis on avoiding violations | Sensitivity to outliers |
| RBF $\gamma$ | More local kernel | Very narrow regions |
| Hidden width | More parameters | Unstable fit with limited data |
| KNN $K$ | Smoother predictions | Majority class everywhere at $K=N$ |
| Tree depth | Finer partitions | Tiny leaves |
| Number of forest trees | More stable averaging | Diminishing returns from correlation |

## Short diagnostic problems

1. A fitted model has predictions that change little across repeated training sets, but the average prediction is far from the target mean. Which term is large?
2. A full-column-rank design has five rows and three columns. What are the dimensions of the residual and the Hessian?
3. A binary classifier on 1,000 examples predicts negative for everyone. Only ten cases are positive. Why is 99% accuracy inadequate?
4. A constraint is active and its multiplier is zero. Does this violate KKT?
5. A hard-margin SVM has $\|\mathbf w\|=4$. A correctly classified example has score magnitude 2. Is it a support vector under canonical scaling?
6. A hidden unit has two outgoing weights $0.3,0.3$ and the output sensitivities are $0.2,-0.2$. What happens to the incoming weights in the unregularized step?
7. A five-neighbor vote is A, A, B, B, C. Does odd $K$ settle the result?
8. A feature has five categories, the class has 12 rows, and the queried category has zero occurrences. What is the add-one estimate?
9. A node has two pure children, each of size four, with opposite labels. What is the information gain?
10. A forest has perfectly correlated trees with equal variance. What does increasing the number of trees do to the variance of the average score?
11. Three observations $1,3,8$ start with K-means centers 1 and 8. What are the centers and inertia after one full round?
12. A DBSCAN neighborhood contains the point itself and three other points. With $\mathrm{MinPts}=4$, may this point expand a cluster? Can a border point do the same?
13. Two clusters $A=\{0,2\}$ and $B=\{5,9\}$ lie on a line. What are their single, complete and average linkages?
14. A centered matrix with ten rows has scatter eigenvalues $30,8,2$. How many directions retain at least 90% of variance? What is the first score variance using the lecture convention?

## Answers

1. Squared bias. The low variability points to low variance at this input.
2. The residual is $5\times1$ and the Hessian is $3\times3$. They live in observation and parameter space, respectively.
3. Recall is zero. Precision has a zero denominator because there are no predicted positives.
4. No. Complementary slackness requires a zero product, allowing both factors to vanish.
5. No. Its geometric distance is $2/4=0.5$, larger than the margin $1/4$.
6. The weighted sum is $0.3(0.2)+0.3(-0.2)=0$, so the hidden delta and its incoming updates vanish.
7. No. A and B share the largest count. State a class tie rule.
8. $(0+1)/(12+5)=1/17$.
9. The parent is balanced and the child entropies vanish, so the gain is one bit.
10. It stays at the variance of a single score because all variability is shared.
11. The groups are $\{1,3\}$ and $\{8\}$. Their means are 2 and 8. The updated inertia is $(1-2)^2+(3-2)^2+0=2$.
12. Yes. The count equals the threshold, making the point core. Border points can join a group but cannot extend the search.
13. The four distances are 5, 9, 3 and 7. Single linkage is 3, complete linkage is 9 and average linkage is 6.
14. One direction retains $30/40=75\%$ and two retain $38/40=95\%$. Keep two. The first variance is $30/10=3$.
