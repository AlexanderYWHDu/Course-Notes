---
title: "07 · The normal law and one-variable transformations"
order: 7
section: "Continuous models"
---

*SDS 4010 · Lectures 17–21, 32, 40* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

When finding the distribution of $Y=g(X)$, first list the possible $y$ values. Then solve $g(X)\le y$ as an event in $X$. This automatically accounts for decreasing functions, multiple roots and restricted supports.

## Standardization and quantiles

For $X\sim N(\mu,\sigma^2)$, $\sigma>0$, write $X=\mu+\sigma Z$ with $Z\sim N(0,1)$. Then

$$
\phi(z)=\frac{e^{-z^2/2}}{\sqrt{2\pi}},\quad
\Phi(z)=\int_{-\infty}^z\phi(t)\,dt,\quad
F_X(x)=\Phi\left(\frac{x-\mu}{\sigma}\right),\quad
f_X(x)=\frac1\sigma\phi\left(\frac{x-\mu}{\sigma}\right).
$$

Symmetry gives $\Phi(-z)=1-\Phi(z)$ and $E[Z]=0$. Since $\phi'(z)=-z\phi(z)$, integration by parts gives $E[Z^2]=[-z\phi(z)]_{-\infty}^{\infty}+\int_{-\infty}^\infty\phi(z)dz=1$. For $a\ne0$, $aX+b\sim N(a\mu+b,a^2\sigma^2)$, including negative $a$ by symmetry.

The course uses **upper-tail** $Z_\alpha$, defined by $P(Z>Z_\alpha)=\alpha$. Thus $Z_\alpha=\Phi^{-1}(1-\alpha)$, $Z_{0.05}\approx1.645$ and $Z_{0.025}\approx1.960$. A central 95% interval leaves 2.5% in each tail.

**Rope strength.** For $X\sim N(205,25)$, the standard deviation is 5. The fraction below 200 is $\Phi(-1)\approx0.1587$. The fraction between 200 and 215 is $\Phi(2)-\Phi(-1)\approx0.8186$. The threshold exceeded by only 5% is $205+5(1.645)\approx213.22$.

## Why the absolute derivative appears

For an increasing differentiable inverse $h=g^{-1}$, $F_Y(y)=F_X(h(y))$. For a decreasing inverse and continuous $X$, the inequality reverses, giving $1-F_X(h(y))$. Combining the derivatives yields

$$
f_Y(y)=f_X(h(y))|h'(y)|.
$$

For multiple monotone branches, sum the contributions of every valid inverse within the original support. Outside the image, the density is zero.

### Squaring a variable

For $y>0$, $X^2\le y$ is the interval $[-\sqrt y,\sqrt y]$. Hence for continuous $X$,

$$
\begin{aligned}
F_{X^2}(y)&=F_X(\sqrt y)-F_X(-\sqrt y),\\
f_{X^2}(y)&=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}.
\end{aligned}
$$

The second density term is positive because the subtraction and the derivative of $-\sqrt y$ contribute opposite signs. If $X$ is nonnegative only the positive branch contributes.

**Standard normal square.** For $X=Z$, $F_{Z^2}(y)=2\Phi(\sqrt y)-1$. Since $\Phi'=\phi$,

$$
f_{Z^2}(y)=2\phi(\sqrt y)\frac1{2\sqrt y}
=\frac{1}{\sqrt{2\pi}}y^{-1/2}e^{-y/2}.
$$

The power is $a-1=-1/2$ and the rate is $1/2$. Therefore $Z^2\sim\operatorname{Gamma}(1/2,1/2)=\chi_1^2$, with mean 1 and variance 2. In particular $E[Z^4]=2+1=3$.

### Exponentiating a normal

Let $Y=e^{\mu+\sigma Z}$, $\sigma>0$. For $y\le0$ the CDF is zero. For $y>0$,

$$
F_Y(y)=\Phi\left(\frac{\log y-\mu}{\sigma}\right),\qquad
f_Y(y)=\frac1{y\sigma\sqrt{2\pi}}
\exp\left(-\frac{(\log y-\mu)^2}{2\sigma^2}\right).
$$

The factor $1/y$ comes from differentiating the logarithm. The median is $e^\mu$ because half the standard normal mass lies below zero. Its mean is $e^{\mu+\sigma^2/2}$ by the normal MGF in Chapter 13.

### When the question asks for an optimal quantile

A continuous demand $D$ incurs cost $a(d-D)_++b(D-d)_+$ when ordering $d$, with $x_+=\max(x,0)$ and $a,b>0$. Integrate over $D<d$ and $D>d$ separately. Differentiating with respect to $d$ gives

$$
C'(d)=aF_D(d)-b[1-F_D(d)].
$$

The boundary terms vanish because both costs equal zero at $D=d$. The derivative is nondecreasing, so a minimizing order satisfies $F_D(d)=b/(a+b)$. Equal penalties give a median. If shortages cost more, the optimal percentile increases.
