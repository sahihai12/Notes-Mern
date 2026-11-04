---
id: greedy-proving-correctness
title: Proving Greedy Correctness
sidebar_label: 4. Proving Correctness
---

# ✅ Proving Greedy Correctness

> **Definition:** A greedy algorithm is *correct* when every locally optimal choice leads to a globally optimal solution. Two standard proof frameworks — the **exchange argument** and **greedy stays ahead** — let you verify this rigorously, and both appear in algorithm interviews and textbooks.

**Real-world analogy:** You want to convince a skeptical colleague that your scheduling trick always works. You show that swapping any two adjacent decisions can only make things worse (exchange argument), or you show your strategy is always at least as good as any other at every step (greedy stays ahead).

---

## How it works

1. **Identify the greedy choice** — what does the algorithm pick at each step?
2. **Assume an optimal solution exists** that differs from yours.
3. **Apply the proof technique** to show you can transform the optimal solution into your greedy solution without worsening it.
4. **Conclude** your greedy solution is optimal.

---

## Technique 1 — Exchange Argument

**Idea:** Take any optimal solution `OPT`. Find the first place it differs from the greedy solution `G`. Show that swapping `OPT`'s choice to match `G`'s choice at that position does not decrease the solution quality. By repeating the swap, `OPT` becomes `G`, so `G` is optimal.

**Worked example — Activity Selection**

Claim: sorting by finish time and always taking the earliest-finishing compatible activity is optimal.

- Let `OPT = [a1, a2, …, ak]` be an optimal set sorted by finish time.
- Let `G = [g1, g2, …, gm]` be the greedy set sorted by finish time.
- By induction, `finish(gi) <= finish(ai)` for every `i` where both exist.
- If `m < k` then `gm` finishes no later than `am`. But then `am+1` from `OPT` also starts after `gm` finishes — the greedy algorithm would have picked it too. Contradiction.
- Therefore `m >= k`, so greedy picks at least as many activities as any optimal solution.

```js
// Sketch: exchange argument in code form
// Suppose OPT chose activity B before A (B.end > A.end, both compatible).
// Swap A and B in OPT:
//   - A ends earlier, so anything compatible with B is still compatible with A. ✅
//   - The total count does not change. ✅
// After enough swaps, OPT becomes G. So G is optimal.
console.log("Exchange argument: swapping to earliest-finish never hurts.");
```

---

## Technique 2 — Greedy Stays Ahead

**Idea:** Define a progress measure. Show that at every step, the greedy solution's measure is at least as good as any other algorithm's measure at the same step. If greedy is always ahead, it cannot be beaten at the end.

**Worked example — Fractional Knapsack**

Progress measure: total value collected after filling `x` units of capacity.

- At each unit of capacity, greedy always puts in the item with the highest remaining `value/weight` ratio.
- Any other algorithm that puts in a lower-ratio item at some point can be improved by swapping in the higher-ratio item — greedy is already doing this.
- After `W` units (full capacity), greedy's total value is at least as large as any alternative. QED.

```js
// Greedy stays ahead — fractional knapsack illustration
function fractionalKnapsack(items, capacity) {
  // Sort by value-to-weight ratio descending (the greedy key)
  items.sort((a, b) => (b.value / b.weight) - (a.value / a.weight));

  let totalValue = 0;
  let remaining = capacity;

  for (const item of items) {
    if (remaining <= 0) break;

    const take = Math.min(item.weight, remaining); // take as much as fits
    totalValue += take * (item.value / item.weight);
    remaining -= take;
  }

  return totalValue;
}

console.log(
  fractionalKnapsack(
    [{ value: 60, weight: 10 }, { value: 100, weight: 20 }, { value: 120, weight: 30 }],
    50
  )
); // 240
```

---

## Complexity

| Technique | When to use | Key question to ask |
|-----------|-------------|---------------------|
| Exchange argument | You can identify two adjacent choices and swap them | "Does swapping make things worse?" |
| Greedy stays ahead | You have a measurable progress metric per step | "Is greedy's measure always >= any other algorithm's?" |

Both techniques assume the problem has **optimal substructure** — the optimal solution to the whole problem contains optimal solutions to subproblems.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| Activity selection correctness | Exchange argument on finish times | Medium |
| Fractional knapsack correctness | Greedy stays ahead on value density | Medium |
| Huffman coding optimality | Prove merging two lowest-freq nodes is safe | Hard |
| Dijkstra correctness | Greedy stays ahead on shortest path estimate | Hard |
| Prim's MST correctness | Cut property + exchange argument | Hard |

---

## When to use / avoid

- Use these proof techniques whenever you are asked *"why does this greedy work?"* in an interview — hand-waving is rarely accepted for hard problems.
- If you cannot construct a clean exchange argument or progress measure, the problem likely requires dynamic programming; write a few small test cases to check whether a greedy fails.
