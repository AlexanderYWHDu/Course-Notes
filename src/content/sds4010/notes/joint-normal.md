---
title: "12 · Jointly normal variables and linear combinations"
order: 12
section: "Joint distributions"
---

*SDS 4010 · Lectures 33, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

If a problem compares two weighted sums of jointly normal variables, move everything random to one side. One scalar normal variable usually replaces a multidimensional integral.

## Build a correlated pair

Take independent standard normals $U,V$ and let

$$
X=\mu_X+\sigma_X U,\qquad
Y=\mu_Y+\sigma_Y\left(\rho U+\sqrt{1-\rho^2}V\right).
$$

The shared $U$ generates covariance $\rho\sigma_X\sigma_Y$. The squared weights in $Y$ sum to one, so its variance stays $\sigma_Y^2$. For $|\rho|<1$, set $z_x=(x-\mu_X)/\sigma_X$ and $z_y=(y-\mu_Y)/\sigma_Y$. The density is

$$
f(x,y)=\frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}}
\exp\left(-\frac{z_x^2-2\rho z_xz_y+z_y^2}{2(1-\rho^2)}\right).
$$

At $|\rho|=1$ the pair lies on a line, so this two-dimensional density no longer applies.

## Conditioning by completing the square

Write the numerator of the exponent as $(z_x-\rho z_y)^2+(1-\rho^2)z_y^2$. At fixed $y$ the second term is constant. Dividing by the marginal density of $Y$ leaves a normal density in $x$.

$$
X\mid Y=y\sim N\left(
\mu_X+\rho\frac{\sigma_X}{\sigma_Y}(y-\mu_Y),
\ \sigma_X^2(1-\rho^2)\right).
$$

The conditional mean moves by $\rho$ times the observed standardized deviation, converted to $X$ units. The conditional variance stays the same for all observed $y$.

**Grades.** Let $X$ denote Probability and $Y$ Data Science. Take means $(80,90)$, standard deviations $(5,3)$ and correlation $0.6$. Unconditionally $P(X>85)=1-\Phi(1)\approx0.1587$. Given $Y=95$, the new mean is $80+0.6(5/3)(5)=85$ and variance $25(1-0.36)=16$. Thus $P(X>85\mid Y=95)=1/2$.

**When zero covariance suffices.** If the pair is jointly normal and $\rho=0$, the density factors. Having two normal marginal distributions alone is weaker. Let $Z$ be standard normal and let an independent fair sign $B$ take values $\pm1$. Both $Z$ and $BZ$ are standard normal, with covariance $E[B]E[Z^2]=0$. Their absolute values always agree, so they are dependent.

## Mean vectors and covariance matrices

If $\mathbf Z$ has independent standard normal coordinates and $\mathbf X=A\mathbf Z+\boldsymbol\mu$, then $\mathbf X$ is multivariate normal with mean $\boldsymbol\mu$ and covariance $\Sigma=AA^\top$. The entry $\Sigma_{ij}$ is $\operatorname{Cov}(X_i,X_j)$. A full-rank covariance has density

$$
f(\mathbf x)=\frac{\exp[-(\mathbf x-\boldsymbol\mu)^\top\Sigma^{-1}(\mathbf x-\boldsymbol\mu)/2]}
{(2\pi)^{d/2}\sqrt{\det\Sigma}}.
$$

For any compatible matrix $C$ and vector $\mathbf b$,

$$
C\mathbf X+\mathbf b\sim N(C\boldsymbol\mu+\mathbf b,C\Sigma C^\top).
$$

This follows by substituting $\mathbf X=A\mathbf Z+\boldsymbol\mu$. For scalar combinations $a^\top\mathbf X$ and $b^\top\mathbf X$ the covariance is $a^\top\Sigma b$. They are jointly normal because stacking the rows gives another linear transformation.

**Lecture 33 calculation.** Let $\boldsymbol\mu=0$ and

$$
\Sigma=\begin{pmatrix}1&0&0\\0&2&1\\0&1&2\end{pmatrix}.
$$

To compute $P(X_1+2X_3>2X_2-6)$, put $L=X_1-2X_2+2X_3$. Then

$$
\operatorname{Var}(L)=1+4(2)+4(2)+2(-2)(2)(1)=9.
$$

Thus $P(L>-6)=P(Z>-2)=\Phi(2)$. Also $\operatorname{Cov}(X_2+X_3,X_1)=0+0=0$. Joint normality makes these two quantities independent.
