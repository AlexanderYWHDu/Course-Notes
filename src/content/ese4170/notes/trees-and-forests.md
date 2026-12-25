---
title: "13 · Decision trees, information gain and random forests"
order: 13
section: "Module 8 · Trees & forests"
---

*Module 8 · pp. 1–39* · [Contents](/courses/ese4170/module-guide/#contents)

## Learning a sequence of questions

An internal node tests one attribute. A branch records an answer. A leaf gives a label or numerical prediction. To classify a new sample, follow one path from the root to a leaf. Axis-aligned numerical tests carve feature space into rectangular regions, and a union of such regions can represent a nonlinear decision boundary.

To grow a tree, start with every training row at the root. For each candidate split, compare the class mixtures in its children with the current mixture. Select the best split and repeat separately in each child. The procedure is greedy. A locally good question need not produce the smallest final tree.

## Entropy and information gain

If $p_k$ is the fraction of samples in the current node $S$ belonging to class $k$, its entropy in bits is

$$
H(S)=-\sum_k p_k\log_2p_k,\qquad 0\log_2 0=0.
$$

For two classes write $h(p)=-p\log_2 p-(1-p)\log_2(1-p)$. Pure nodes have zero entropy. At $p=1/2$ the entropy is one bit. The derivative $h'(p)=\log_2[(1-p)/p]$ is positive below $1/2$ and negative above it. For $K$ classes the maximum is $\log_2 K$ at a uniform distribution.

For attribute $A$, child $S_v$ contains rows whose attribute takes value $v$. The expected reduction in uncertainty is

$$
\boxed{\operatorname{Gain}(S,A)=H(S)-
\sum_v\frac{|S_v|}{|S|}H(S_v)}.
$$

Each weight is the chance a uniformly drawn row follows that branch. A pure leaf containing one row has little influence. A split preserving the parent’s class proportions in every child has gain zero. A pure split removes all remaining entropy.

## PlayTennis from root to prediction

The 14 observations contain nine Yes and five No labels, so the root entropy is $h(9/14)\approx0.94029$ bits.

| Outlook | Yes | No | Entropy | Weight |
|---|---:|---:|---:|---:|
| Sunny | 2 | 3 | 0.97095 | $5/14$ |
| Overcast | 4 | 0 | 0 | $4/14$ |
| Rain | 3 | 2 | 0.97095 | $5/14$ |

$$
\operatorname{Gain}(S,\mathrm{Outlook})
=0.94029-\frac5{14}(0.97095)-\frac4{14}(0)-\frac5{14}(0.97095)
\approx0.24675.
$$

The slide reports about 0.246. Humidity gives about 0.152, Wind 0.048 and Temperature 0.029, so Outlook wins. Now **restrict the counts** to each branch.

- **Overcast** has four Yes cases. Return Yes immediately.
- **Sunny** has three High-humidity examples, all No, and two Normal examples, both Yes. Splitting on Humidity removes its entire 0.97095 bits.
- **Rain** has three Weak-wind examples, all Yes, and two Strong examples, both No. Split on Wind.

For (Sunny, Cool, High, Weak), the first test sends the row to Sunny and the second tests Humidity. The prediction is No. Wind and Temperature play no role on this path.

## A second split comparison

The mock problem has six positives and four negatives. Its entropy is $h(0.6)=0.97095$.

| Attribute | Child counts as (positive, negative) | Weighted entropy | Gain |
|---|---|---:|---:|
| A | $(4,1),(2,3)$ | $0.5h(4/5)+0.5h(2/5)$ | 0.1245 |
| B | $(3,0),(3,4)$ | $0.3h(1)+0.7h(3/7)$ | 0.2813 |

Choose B. An unweighted average would overvalue its pure child. Check that child counts add back to the parent separately for each class.

## Continuous thresholds

Sort the six slide observations by temperature.

| Temperature | 40 | 48 | 60 | 72 | 80 | 90 |
|---|---|---|---|---|---|---|
| Label | No | No | Yes | Yes | Yes | No |

The parent is balanced. The two midpoints between adjacent observations with different labels are 54 and 85. Use the left branch for values at or below the threshold.

$$
\begin{aligned}
G(54)&=1-\frac26h(0)-\frac46h(3/4)\approx0.45915,\\
G(85)&=1-\frac56h(3/5)-\frac16h(0)\approx0.19087.
\end{aligned}
$$

Choose 54. The left leaf is pure No and a second split at 85 can finish the right branch. With repeated feature values, group equal values before testing midpoints. Identical values cannot go to different sides of a deterministic threshold.

## Stopping and pruning

ID3 chooses categorical splits by information gain and removes the chosen attribute along that path. Pure nodes become leaves. If no attributes remain, predict the local majority. An empty branch can inherit the parent majority. C4.5 extends this approach to continuous inputs and gain ratio. C5.0 is a later variant. CART grows binary classification or regression trees, commonly using Gini impurity $1-\sum_kp_k^2$ or squared error.

An identifier unique to every row can produce perfect training purity while carrying little predictive information. Restrict depth, require enough samples per leaf, demand a minimum impurity decrease or prune a grown tree using validation performance. Label noise and small samples make unrestricted trees particularly unstable.

## From one tree to a forest

**Bagging** draws training sets with replacement, fits a learner to each draw and aggregates predictions. If each bootstrap contains $N$ draws, a particular row is omitted with probability $(1-1/N)^N\approx e^{-1}$. About 36.8% of rows are out of bag for a large bootstrap sample. Predictions for a row from trees that omitted it can help estimate error.

A **random forest** also samples a fresh subset of $m$ candidate features from the $M$ available at each split. The tree still chooses a strong split among those candidates. Smaller $m$ can reduce correlation between trees but can also weaken each tree. A common classification starting point is $m\approx\sqrt M$.

For regression, average tree predictions. For classification, one can vote over labels or average predicted class probabilities before taking the largest. These choices can disagree. Three binary trees with positive probabilities $0.51,0.51,0.01$ vote positive two to one, but their mean probability is about 0.343.

### Why correlation matters

At a fixed input, suppose $B$ tree scores have common variance $\sigma^2$ and pairwise correlation $\rho$. There are $B$ variance terms and $B(B-1)$ ordered covariance terms,

$$
\begin{aligned}
\operatorname{Var}\left(\frac1B\sum_b Y_b\right)
&=\frac{B\sigma^2+B(B-1)\rho\sigma^2}{B^2}\\
&=\sigma^2\left(\rho+\frac{1-\rho}{B}\right).
\end{aligned}
$$

For independent trees the variance is $\sigma^2/B$. With $B=100$ and $\rho=0.2$ it is $0.208\sigma^2$. Increasing to 1,000 trees gives $0.2008\sigma^2$. Most of the remaining variability is shared. This calculation describes averaged numerical scores, not a direct formula for the classification error rate.

Bagging can train trees independently given their resamples. Boosting trains a sequence that responds to earlier mistakes. Stacking learns a combination from out-of-fold predictions. The last two are brief extensions mentioned at the end of the module.

**Check.** Why might a tree miss XOR? On the four balanced XOR rows, either single-feature split gives two balanced children and zero immediate gain. A rule requiring strictly positive gain stops at the root. Allowing the first split reveals a perfect second split in each child.
