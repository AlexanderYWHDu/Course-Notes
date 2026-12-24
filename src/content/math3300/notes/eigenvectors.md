---
title: Eigenvalues and eigenvectors
sample: true
order: 2
---

A nonzero vector $v$ is an eigenvector if $Av=\lambda v$. Its span is preserved, even if the vector changes length or reverses direction.

## Finding candidate values

Rearrange to $(A-\lambda I)v=0$. A nonzero solution requires $\det(A-\lambda I)=0$. For each root, solve the corresponding homogeneous system.

## Try it

Let $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$. Find a vector for $\lambda=3$.

<details>
<summary>Show solution</summary>

The first row of $A-3I$ gives $-x+y=0$. Taking $x=y=1$ gives a vector that maps to $(3,3)^T$.

</details>
