---
title: Breadth-first search
sample: true
order: 2
---

A first-in, first-out queue visits an unweighted graph in layers. The first time a vertex is reached, its distance is one more than that of the vertex that discovered it.

## Avoiding duplicate work

Mark a vertex when adding it to the queue. With adjacency lists, each reachable vertex enters once and each edge is inspected at most twice in an undirected graph. The worst-case running time is $O(V+E)$.

## Try it

Suppose A connects to B and C, and both connect to D. How many times should D enter the queue when searching from A?

<details>
<summary>Show solution</summary>

Once. The first parent marks D at distance 2. When the other parent sees D, the mark prevents a second insertion.

</details>
