---
title: "05 · Densities, integration and uniform transformations"
order: 5
section: "Continuous models"
---

*SDS 4010 · Lectures 16–19, 32* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

A density can exceed one. For example, $f(x)=2$ on $[0,1/2]$ and zero elsewhere has total area one. Near a continuity point, $P(x<X\le x+h)\approx f(x)h$. The width supplies the missing factor.

## Build the CDF in pieces

For an absolutely continuous variable,

$$
F(x)=\int_{-\infty}^x f(t)\,dt,\qquad
P(a<X\le b)=\int_a^b f(t)\,dt.
$$

Differentiate to recover $f$ almost everywhere. Single endpoints have probability zero, so changing the value of a PDF at an endpoint does not change the law. A CDF still needs its values below and above the support.

**Triangular density.** Suppose $f(x)=4x$ on $[0,1/2)$ and $4(1-x)$ on $[1/2,1]$. For $x\ge1/2$ within the support, the entire left triangle already contributes $1/2$. The remaining integral is $\int_{1/2}^x4(1-t)\,dt$. Thus

$$
F(x)=
\begin{cases}
0 & x<0,\\
2x^2 & 0\le x<1/2,\\
1-2(1-x)^2 & 1/2\le x\le1,\\
1 & x>1.
\end{cases}
$$

Both formulas give $1/2$ at the join. Starting the second integral at $1/2$ and forgetting the earlier area creates a downward jump, which a CDF cannot have.

**Normalize once, reuse the CDF.** Take $f(x)=cx(3-x)$ on $[0,3]$. The unscaled area is $[3x^2/2-x^3/3]_0^3=9/2$, so $c=2/9$. On that interval $F(x)=x^2/3-2x^3/27$. Hence

$$
P(X\ge1\mid -1\le X\le2)=\frac{F(2)-F(1)}{F(2)}=\frac{13}{20}.
$$

The density is symmetric about $3/2$, so $E[X]=3/2$. LOTUS gives $E[X^2]=(2/9)\int_0^3 x^3(3-x)\,dx=27/10$ and variance $9/20$.

## Improper integrals and changing the order

An infinite endpoint represents a limit. For example,

$$
\int_0^\infty ye^{-y}\,dy
=\lim_{b\to\infty}\left(-be^{-b}+\int_0^b e^{-y}\,dy\right)=0+1=1.
$$

The boundary term vanishes because $b/e^b\to0$ and $0e^0=0$. The remaining integral contributes one. Likewise $\int_1^\infty x^{-p}\,dx$ converges exactly for $p>1$, whereas $\int_0^1x^{-p}\,dx$ converges for $p<1$. At $p=1$ the logarithm diverges at either improper endpoint. The density $x^{-2}$ on $[1,\infty)$ has total area one but infinite mean.

**Tail integral.** For $X\ge0$ with density $f$, write $x=\int_0^x 1\,dt$. The region is $0\le t\le x<\infty$. Reading it in the opposite order fixes $t$ first and runs $x$ from $t$ to infinity.

$$
E[X]=\int_0^\infty\int_0^x f(x)\,dt\,dx
=\int_0^\infty\int_t^\infty f(x)\,dx\,dt
=\int_0^\infty[1-F(t)]\,dt.
$$

Nonnegativity justifies the exchange by Tonelli's theorem. For signed integrands, absolute integrability suffices. The indicator identity $X=\int_0^\infty I_{\{X>t\}}dt$ extends the tail formula to every nonnegative law. For an integrable real $X$, subtract the negative part to obtain

$$
E[X]=\int_0^\infty[1-F(t)]dt-\int_{-\infty}^0 F(t)\,dt.
$$

## Uniform variables and percentiles

If $U\sim\operatorname{Unif}(0,1)$ then $X=a+(b-a)U$ is uniform on $[a,b]$. Intervals get probability equal to their overlap length divided by $b-a$. Integrating $u$ and $u^2$ on $[0,1]$ gives $1/2$ and $1/3$, so

$$
E[X]=(a+b)/2,\qquad \operatorname{Var}(X)=(b-a)^2/12.
$$

For a continuous CDF $F$, the **probability integral transform** gives $F(X)\sim\operatorname{Unif}(0,1)$. When $F$ is strictly increasing on its support, for $0<u<1$,

$$
P(F(X)\le u)=P(X\le F^{-1}(u))=u.
$$

Intuitively, a random observation is equally likely to land in any percentile band of a given width. If $F$ has flat portions, those intervals carry zero mass. Jumps are different. A Bernoulli variable has only two possible CDF values and cannot produce a continuous uniform variable this way.

Conversely, let $Q(u)=\inf\{x:F(x)\ge u\}$. Then $Q(U)\le x$ exactly when $U\le F(x)$, so $Q(U)$ has CDF $F$, even for a discrete law. For an exponential CDF this gives $-\log(1-U)/\lambda$, equivalent in distribution to $-\log U/\lambda$.
