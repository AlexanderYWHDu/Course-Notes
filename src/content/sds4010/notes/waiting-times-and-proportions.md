---
title: "06 · Exponential, Erlang, Gamma and Beta distributions"
order: 6
section: "Continuous models"
---

*SDS 4010 · Lectures 19–21, 32, 38* · [Chapters](/courses/sds4010/lecture-map/#chapters) · [Lecture map](/courses/sds4010/lecture-map/#lecture-map)

Suppose arrivals follow a Poisson process of rate $\lambda$ per hour. A count is measured in events, a waiting time in hours, and a proportion has no units. Keeping these units visible often identifies the distribution before any calculation.

## One event and the nth event

Let $N(t)$ count arrivals by $t$, and let $S_n$ be the time of arrival $n$. The first wait exceeds $t$ exactly when no arrival has occurred.

$$
P(S_1>t)=P(N(t)=0)=e^{-\lambda t},\qquad
f_{S_1}(t)=\lambda e^{-\lambda t},\quad t>0.
$$

Thus $S_1\sim\operatorname{Exp}(\lambda)$ has mean $1/\lambda$ and variance $1/\lambda^2$. For $s,t\ge0$,

$$
P(S_1>s+t\mid S_1>s)=e^{-\lambda(s+t)}/e^{-\lambda s}=e^{-\lambda t}.
$$

This is continuous memorylessness. Under a regular bus schedule with a bus every ten minutes and a uniform arrival phase, the mean wait is five minutes. Under Poisson arrivals with mean gap ten minutes, the future wait is exponential with mean ten. The mean gap alone cannot answer the opening question from Lecture 1.

For the $n$th arrival, **still waiting** means at most $n-1$ events have happened. Since $N(t)\sim\operatorname{Pois}(\lambda t)$,

$$
P(S_n>t)=e^{-\lambda t}\sum_{j=0}^{n-1}\frac{(\lambda t)^j}{j!},\qquad
F_{S_n}(t)=1-P(S_n>t).
$$

Differentiate the survival function. The derivative of the polynomial cancels every term from differentiating the exponential except the highest power. Negating the result gives the Erlang density

$$
f_{S_n}(t)=\frac{\lambda^n t^{n-1}e^{-\lambda t}}{(n-1)!},\quad t>0.
$$

The $n$ independent exponential gaps give mean $n/\lambda$ and variance $n/\lambda^2$. The time to the third arrival generally lacks memorylessness. Information about how much progress has been made matters.

**Example.** At rate two per week the chance of waiting more than one week for event three is $e^{-2}(1+2+2^2/2)=5e^{-2}$. Conditional on exactly one event in week one, the extra time for two more events has mean $2/2=1$ week.

## Gamma extends the shape

For $a>0$, define $\Gamma(a)=\int_0^\infty u^{a-1}e^{-u}du$. Integration by parts gives $\Gamma(a+1)=a\Gamma(a)$. Since $\Gamma(1)=1$, $\Gamma(n)=(n-1)!$ and $\Gamma(1/2)=\sqrt{\pi}$. With $u=\lambda x$,

$$
\int_0^\infty x^{a-1}e^{-\lambda x}\,dx
=\frac{\Gamma(a)}{\lambda^a}.
$$

There are $a-1$ powers of $1/\lambda$ from $x^{a-1}$ and another from $dx$. This explains the normalizing constant in the **shape–rate** convention

$$
X\sim\operatorname{Gamma}(a,\lambda),\qquad
f_X(x)=\frac{\lambda^a}{\Gamma(a)}x^{a-1}e^{-\lambda x},\quad x>0.
$$

Multiplying by $x^r$ changes only the power. Reuse the integral to get

$$
E[X^r]=\frac{\Gamma(a+r)}{\lambda^r\Gamma(a)},\quad r>-a.
$$

For $r=1,2$ this gives $a/\lambda$ and $a(a+1)/\lambda^2$, hence variance $a/\lambda^2$. For $c>0$, $cX\sim\operatorname{Gamma}(a,\lambda/c)$, as follows from $F_{cX}(y)=F_X(y/c)$. Doubling all times halves the rate. Integer shape gives Erlang, shape one gives exponential. The finite survival sum requires integer shape.

## Beta describes a share

For $a,b>0$,

$$
B(a,b)=\int_0^1 x^{a-1}(1-x)^{b-1}dx
=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)},\qquad
f_X(x)=\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)},\quad 0<x<1.
$$

The variable takes values in $[0,1]$. The density may diverge at an endpoint while remaining integrable. Shape parameters of one give a uniform law when both are one. Larger $a$ relative to $b$ puts more weight near one.

$$
E[X^r]=\frac{B(a+r,b)}{B(a,b)},\quad r>-a,\qquad
E[X]=\frac a{a+b},\qquad
\operatorname{Var}(X)=\frac{ab}{(a+b)^2(a+b+1)}.
$$

**Recognition.** A PDF proportional to $x(1-x)$ on $(0,1)$ has parameters $(2,2)$. Its integral before normalization is $1/6$, so the density is $6x(1-x)$. Once the law is established, its mean and variance follow directly as $1/2$ and $1/20$.

**Reflection.** For $Y=1-X$ and $0<y<1$, $F_Y(y)=1-F_X(1-y)$. Differentiation gives $f_Y(y)=f_X(1-y)$, proportional to $y^{b-1}(1-y)^{a-1}$. Thus $Y\sim\operatorname{Beta}(b,a)$. The absolute derivative in the inverse formula gives the same answer.
