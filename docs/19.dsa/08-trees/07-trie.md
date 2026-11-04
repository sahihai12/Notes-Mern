---
id: trees-trie
title: Trie (Prefix Tree)
sidebar_label: 7. Trie (Prefix Tree)
---

# 🔤 Trie (Prefix Tree)

> **Definition:** A Trie is a tree where each node represents a **character** and each root-to-node path spells a prefix. Searching for a word or prefix takes time proportional to the word length `L`, independent of the number of stored words.

**Real-world analogy:** Autocomplete on your phone keyboard — as you type each letter the keyboard narrows to only words that start with what you have typed so far, without scanning every word in the dictionary.

---

## How it works

1. **Insert** — walk character by character; create a child node if the character does not exist; mark the last node as `isEnd = true`.
2. **Search** — walk character by character; return `false` on a missing child or if the last node's `isEnd` is `false`.
3. **StartsWith** — same as search but do not check `isEnd` — any matching prefix is enough.
4. **Autocomplete** — collect all words reachable from the last matched node via DFS.
5. **Word Break** — DFS / DP where each step checks `trie.startsWith` on the remaining string.
6. **Maximum XOR** — binary trie (children are `0` or `1`); for each number greedily pick the opposite bit to maximise XOR.

---

## Visual flow

```mermaid
flowchart TD
    root["root"] --> a["a"]
    root --> b["b"]
    a --> ap["p"]
    ap --> app["p (isEnd=true)\n'app'"]
    app --> appl["l"]
    appl --> apple["e (isEnd=true)\n'apple'"]
    b --> ba["a"]
    ba --> bat["t (isEnd=true)\n'bat'"]
```

---

## Easy JavaScript code

```js
class TrieNode {
  constructor() {
    this.children = {};   // char -> TrieNode
    this.isEnd = false;   // true if a word ends here
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  // Insert a word — O(L)
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch]; // descend
    }
    node.isEnd = true; // mark end of word
  }

  // Returns true if the exact word exists
  search(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) return false; // missing character
      node = node.children[ch];
    }
    return node.isEnd; // must be a complete word
  }

  // Returns true if any stored word starts with prefix
  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true; // no isEnd check needed
  }
}

const trie = new Trie();
["app", "apple", "bat", "ball"].forEach(w => trie.insert(w));

console.log(trie.search("app"));      // true
console.log(trie.search("ap"));       // false  (no isEnd)
console.log(trie.startsWith("ap"));   // true
console.log(trie.search("ball"));     // true
console.log(trie.startsWith("cat"));  // false
```

---

## Dry run — `search("apple")`

| Step | Character | Node exists? | `isEnd`? |
|---|---|---|---|
| 1 | `a` | Yes | — |
| 2 | `p` | Yes | — |
| 3 | `p` | Yes | — |
| 4 | `l` | Yes | — |
| 5 | `e` | Yes | **true** → return `true` |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Insert | `O(L)` | `O(L * ALPHA)` per word |
| Search | `O(L)` | `O(1)` |
| StartsWith | `O(L)` | `O(1)` |
| Total space | — | `O(n * L * ALPHA)` |

`L` = word length, `ALPHA` = alphabet size (26 for lowercase English).

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Implement Trie | Classic insert / search / startsWith | Medium |
| Longest Common Prefix | Insert all, walk root until branching | Easy |
| Word Search II | Trie + DFS on grid (prune via trie) | Hard |
| Replace Words | Build trie of roots, replace each word | Medium |
| Design Search Autocomplete | Trie node stores top-k results | Hard |
| Word Break | Trie + DP, check each prefix in trie | Medium |
| Maximum XOR of Two Numbers | Binary trie, greedy opposite-bit walk | Medium |
| Palindrome Pairs | Trie with reversed words | Hard |

---

## When to use / avoid

- Use Trie for **prefix-based** lookups, autocomplete, and shared-prefix compression.
- Use a **binary trie** for bit-manipulation problems like maximum XOR.
- Avoid when the key space is not string-like or when a hash map is faster and simpler — Trie has large constant-factor memory overhead.

**Next:** [Sparse Table →](./08-sparse-table.md)
