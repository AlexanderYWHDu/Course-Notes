---
title: Binary search
sample: true
order: 1
---

A sorted array lets us discard half of the remaining candidates after a comparison. Keep a half-open search interval $[l,r)$.

## Finding the first eligible index

```python
def lower_bound(values, target):
    lo, hi = 0, len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
```

Every position before `lo` holds a smaller value. Every position from `hi` onward holds a value at least as large as the target. Each iteration shrinks the interval, giving $O(\log n)$ time.

## Try it

What does the function return for `[1, 3, 3, 8]` and target `3`?

<details>
<summary>Show solution</summary>

It returns index 1. Meeting the target at index 2 moves the right endpoint left, so the earlier copy stays eligible.

</details>
