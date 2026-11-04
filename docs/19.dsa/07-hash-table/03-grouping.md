---
id: hash-grouping
title: Grouping
sidebar_label: 3. Grouping
---

# 🧺 Grouping

> **Definition:** Derive a **canonical key** from each element — a representation that is identical for all items that belong in the same bucket — then use a Map to collect items that share that key.

**Real-world analogy:** A post office that sorts letters by ZIP code. Every envelope has a different address, but the ZIP code is the canonical key that routes them into the same bin.

---

## How it works

1. For each element, compute a canonical key (e.g. sorted characters for anagrams).
2. Look up that key in the map. If absent, create an empty array there.
3. Push the original element into the array at that key.
4. Return all map values — each array is one group.

---

## Visual flow

```mermaid
flowchart TD
    A([Input strings]) --> B["Compute canonical key\ne.g. sort chars"]
    B --> C{Key in Map?}
    C -->|No| D["map.set(key, [])"]
    D --> E["map.get(key).push(word)"]
    C -->|Yes| E
    E --> F{More strings?}
    F -->|Yes| B
    F -->|No| G(["Return map.values()"])
```

---

## Easy JavaScript code

```js
// Group Anagrams — group strings that are anagrams of each other.
function groupAnagrams(strs) {
  const map = new Map(); // sortedKey → [original strings]

  for (const word of strs) {
    // canonical key: sort the characters alphabetically
    const key = word.split("").sort().join("");

    if (!map.has(key)) {
      map.set(key, []);
    }

    map.get(key).push(word);
  }

  // each value is a group of anagrams
  return [...map.values()];
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [["eat","tea","ate"], ["tan","nat"], ["bat"]]
```

---

## Dry run — `["eat", "tea", "tan"]`

| Word | Sorted key | Map after |
|---|---|---|
| "eat" | "aet" | `{"aet": ["eat"]}` |
| "tea" | "aet" | `{"aet": ["eat","tea"]}` |
| "tan" | "ant" | `{"aet": ["eat","tea"], "ant": ["tan"]}` |

---

## Complexity

| | Time | Space |
|---|---|---|
| Group Anagrams (sort key) | O(n · m log m) | O(n · m) |
| Group Anagrams (count key) | O(n · m) | O(n · m) |
| Group Shifted Strings | O(n · m) | O(n · m) |

Where `n` = number of strings, `m` = average string length.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Group Anagrams | Sorted-char canonical key | Medium |
| Group Shifted Strings | Shift-delta canonical key | Medium |
| Find Duplicate File in System | Path content as key | Medium |
| Brick Wall | Count edge positions with map | Medium |
| Minimum Index Sum of Two Lists | Frequency map then intersect | Easy |

---

## 💡 Full Solutions

### Group Anagrams

**Problem.** Given an array of strings, group together the ones that are anagrams of each other (same letters in any order).

**Approach.**
- Two words are anagrams iff their sorted characters are identical, so use the sorted string as a canonical key.
- Collect every word under its sorted key in a `Map`, then return all the buckets.

```js
// Group strings that are anagrams of each other.
function groupAnagrams(strs) {
  const map = new Map(); // sortedKey -> [words]

  for (const word of strs) {
    const key = word.split("").sort().join(""); // canonical key
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(word);
  }

  return [...map.values()];
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// expected: [["eat","tea","ate"],["tan","nat"],["bat"]]
```

**Complexity.** Time `O(n · m log m)`, Space `O(n · m)` (n = words, m = word length).

---

### Group Shifted Strings

**Problem.** Group strings that belong to the same "shift sequence" — e.g. `"abc"`, `"bcd"`, `"xyz"` all shift by the same amount between consecutive letters (with wraparound mod 26).

**Approach.**
- Normalize each string to a canonical shift signature: the differences between consecutive characters, taken mod 26.
- Two strings are in the same group iff they have the same length and the same signature. Use that signature as the map key.

```js
// Group strings that are cyclic shifts of one another.
function groupShiftedStrings(strs) {
  const map = new Map(); // signature -> [strings]

  for (const s of strs) {
    // build signature from consecutive char deltas (mod 26)
    let key = "";
    for (let i = 1; i < s.length; i++) {
      let diff = (s.charCodeAt(i) - s.charCodeAt(i - 1) + 26) % 26;
      key += diff + ","; // comma-separated so multi-digit diffs stay distinct
    }
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }

  return [...map.values()];
}

console.log(groupShiftedStrings(["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"]));
// expected: [["abc","bcd","xyz"],["acef"],["az","ba"],["a","z"]]
```

**Complexity.** Time `O(n · m)`, Space `O(n · m)` (n = strings, m = average length).

---

### Find Duplicate File in System

**Problem.** Given a list of directory paths, each with files and their text contents, group together all file paths that share identical content.

**Approach.**
- Each entry looks like `"root/d file1.txt(abc) file2.txt(def)"`: the first token is the directory, the rest are `name(content)`.
- Use the file content as the canonical key; map each content to the list of full file paths that have it.
- Return only the groups with more than one file (the actual duplicates).

```js
// Group file paths by identical content.
function findDuplicate(paths) {
  const map = new Map(); // content -> [full file paths]

  for (const entry of paths) {
    const parts = entry.split(" ");
    const dir = parts[0];
    for (let i = 1; i < parts.length; i++) {
      // parts[i] looks like "name.txt(content)"
      const open = parts[i].indexOf("(");
      const name = parts[i].slice(0, open);
      const content = parts[i].slice(open + 1, -1); // strip trailing ")"
      const fullPath = dir + "/" + name;
      if (!map.has(content)) map.set(content, []);
      map.get(content).push(fullPath);
    }
  }

  // keep only groups that are true duplicates
  return [...map.values()].filter((group) => group.length > 1);
}

console.log(
  findDuplicate([
    "root/a 1.txt(abcd) 2.txt(efgh)",
    "root/c 3.txt(abcd)",
    "root/c/d 4.txt(efgh)",
    "root 4.txt(efgh)",
  ])
);
// expected: [["root/a/1.txt","root/c/3.txt"],["root/a/2.txt","root/c/d/4.txt","root/4.txt"]]
```

**Complexity.** Time `O(N)`, Space `O(N)` where N = total characters across all input.

---

### Brick Wall

**Problem.** A wall is given as rows of brick widths. Draw a vertical line from top to bottom; return the minimum number of bricks it must cut. The line cannot go along the two outer edges.

**Approach.**
- A brick is NOT cut when the line falls on an edge between bricks. Count, across all rows, how many rows have an edge at each horizontal offset.
- The offset with the most edges lets us cut the fewest bricks: `rows - maxEdges`.
- Track running prefix sums per row (excluding the final full-width edge) in a map of offset to edge-count.

```js
// Minimum bricks a vertical line must cut through.
function leastBricks(wall) {
  const edgeCount = new Map(); // offset -> number of rows with an edge there
  let maxEdges = 0;

  for (const row of wall) {
    let offset = 0;
    // exclude the last brick so we don't count the wall's right edge
    for (let i = 0; i < row.length - 1; i++) {
      offset += row[i];
      edgeCount.set(offset, (edgeCount.get(offset) || 0) + 1);
      maxEdges = Math.max(maxEdges, edgeCount.get(offset));
    }
  }

  return wall.length - maxEdges;
}

console.log(
  leastBricks([
    [1, 2, 2, 1],
    [3, 1, 2],
    [1, 3, 2],
    [2, 4],
    [3, 1, 2],
    [1, 3, 1, 1],
  ])
);
// expected: 2
```

**Complexity.** Time `O(T)`, Space `O(T)` where T = total number of bricks in the wall.

---

### Minimum Index Sum of Two Lists

**Problem.** Given two lists of strings (e.g. restaurant names), find the common strings that have the smallest combined index sum across the two lists. Return all ties.

**Approach.**
- Store each string of the first list with its index in a map.
- Scan the second list; for any common string, compute `i + j`. Track the minimum sum seen and collect all strings that achieve it.

```js
// Common strings with the least combined index sum.
function findRestaurant(list1, list2) {
  const indexOf = new Map(); // string -> index in list1
  list1.forEach((s, i) => indexOf.set(s, i));

  let minSum = Infinity;
  let result = [];

  for (let j = 0; j < list2.length; j++) {
    const s = list2[j];
    if (indexOf.has(s)) {
      const sum = indexOf.get(s) + j;
      if (sum < minSum) {
        minSum = sum;
        result = [s]; // new best, reset
      } else if (sum === minSum) {
        result.push(s); // tie
      }
    }
  }

  return result;
}

console.log(
  findRestaurant(
    ["Shogun", "Tapioca Express", "Burger King", "KFC"],
    ["KFC", "Shogun", "Burger King"]
  )
);
// expected: ["Shogun"]
```

**Complexity.** Time `O(n + m)`, Space `O(n)` (n, m = list lengths).

---

## When to use / avoid

- Use grouping whenever the question mentions *"group by"*, *"same category"*, or asks for clusters of equivalent items.
- Canonical-key design is the skill: sorted chars for anagrams, shift-delta for shifted strings, prime-product for letter counts (be careful of overflow).
- Avoid if groups are trivially determined by a single field — a plain object key is sufficient then.

**Next:** [Longest / Shortest →](./04-longest-shortest.md)
