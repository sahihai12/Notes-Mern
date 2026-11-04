---
id: strings-two-pointers
title: Two Pointers on Strings
sidebar_label: 2. Two Pointers
---

# ↔️ Two Pointers on Strings

> **Definition:** Two pointers places one index at the start and one at the end of a string (or two strings), then moves them toward each other — or in the same direction — based on a simple comparison rule, achieving O(n) without extra space.

**Real-world analogy:** Proofreading a printed sentence by holding one finger at each end and checking that the letters mirror each other as the fingers approach the middle.

---

## How it works

1. Place `left` at index 0 and `right` at the last index.
2. Skip irrelevant characters (e.g., non-alphanumeric) by advancing the pointer before comparing.
3. Compare `s[left]` and `s[right]`. If they differ, return the result immediately.
4. Move `left` forward and `right` backward.
5. Stop when `left >= right` — every pair matched.

---

## Visual flow

```mermaid
flowchart TD
    Start(["left = 0, right = n-1"]) --> Skip["Skip invalid chars at left and right"]
    Skip --> Cross{"left >= right?"}
    Cross -->|Yes| True(["return true ✅"])
    Cross -->|No| Cmp{"s[left] == s[right]?"}
    Cmp -->|Yes| Move["left++, right--"]
    Move --> Skip
    Cmp -->|No| False(["return false ❌"])
```

---

## Easy JavaScript code

```js
// Valid Palindrome — ignore non-alphanumeric, case-insensitive
function isPalindrome(s) {
  // helper: is the character a letter or digit?
  const isAlNum = (c) => /[a-z0-9]/.test(c.toLowerCase());

  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // advance left past any non-alphanumeric character
    while (left < right && !isAlNum(s[left])) left++;
    // retreat right past any non-alphanumeric character
    while (left < right && !isAlNum(s[right])) right--;

    // compare the two cleaned characters
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;

    left++;
    right--;
  }

  return true; // all pairs matched
}

console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
console.log(isPalindrome("race a car"));                     // false
console.log(isPalindrome(" "));                              // true
```

---

## Dry run — `"A man, a plan, a canal: Panama"`

| Step | left char | right char | match? |
|---|---|---|---|
| 1 | `A` | `a` | ✅ (case-insensitive) |
| 2 | `m` | `m` | ✅ |
| 3 | `a` | `a` | ✅ |
| 4 | `n` | `n` | ✅ |
| 5 | `a` | `a` | ✅ |
| … | … | … | all match → **true** |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | O(1) | first pair mismatches immediately |
| Average | O(n) | each character visited at most once |
| Worst | O(n) | full palindrome — scan entire string |

- **Space:** O(1) — no auxiliary data structures; pointers only.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Valid palindrome (skip non-alphanumeric) | Two pointers inward + char filter | Easy |
| Reverse words in a string | Split on spaces, filter empty, reverse array | Medium |
| Palindrome linked list | Find mid (slow/fast), reverse second half, compare | Medium |
| Container with most water | Two pointers, move the shorter side | Medium |

---

## 💡 Full Solutions

### Valid palindrome (skip non-alphanumeric)

**Problem.** Given a string, return `true` if it reads the same forward and backward after ignoring non-alphanumeric characters and letter case.

**Approach.**
- Keep a `left` pointer at the start and a `right` pointer at the end.
- Skip any character that is not a letter or digit before comparing.
- Compare the lowercased characters; if any pair differs, it is not a palindrome.

```js
// Valid Palindrome — case-insensitive, ignore non-alphanumeric
function isPalindrome(s) {
  const isAlNum = (c) => /[a-z0-9]/i.test(c); // letter or digit?
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (left < right && !isAlNum(s[left])) left++;   // skip left junk
    while (left < right && !isAlNum(s[right])) right--; // skip right junk
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true; // every pair matched
}

console.log(isPalindrome("A man, a plan, a canal: Panama")); // expected: true
console.log(isPalindrome("race a car"));                     // expected: false
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Reverse words in a string

**Problem.** Given a string of words separated by spaces, return the words in reverse order with exactly one space between them and no leading or trailing spaces.

**Approach.**
- Split on whitespace and drop empty tokens that come from multiple spaces.
- Reverse the resulting array of words.
- Join with a single space.

```js
// Reverse the order of words, normalizing spaces
function reverseWords(s) {
  return s
    .split(" ")          // split on spaces
    .filter((w) => w.length > 0) // drop empties from extra spaces
    .reverse()           // reverse word order
    .join(" ");          // one space between words
}

console.log(reverseWords("the sky is blue"));       // expected: "blue is sky the"
console.log(reverseWords("  hello   world  "));     // expected: "world hello"
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Palindrome linked list

**Problem.** Given the head of a singly linked list, return `true` if the list of values reads the same forward and backward.

**Approach.**
- Find the middle with a slow/fast pointer pair.
- Reverse the second half of the list in place.
- Walk both halves together comparing values; equal all the way means palindrome.

```js
// Nodes modeled as { val, next }
function isPalindromeList(head) {
  // 1) find middle: slow ends at start of second half
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2) reverse the second half
  let prev = null;
  while (slow) {
    const nextNode = slow.next;
    slow.next = prev;
    prev = slow;
    slow = nextNode;
  }

  // 3) compare first half with reversed second half
  let left = head;
  let right = prev; // head of reversed second half
  while (right) {
    if (left.val !== right.val) return false;
    left = left.next;
    right = right.next;
  }
  return true;
}

// helper: build a linked list from an array
const build = (arr) =>
  arr.reduceRight((next, val) => ({ val, next }), null);

console.log(isPalindromeList(build([1, 2, 2, 1]))); // expected: true
console.log(isPalindromeList(build([1, 2, 3])));    // expected: false
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Container with most water

**Problem.** Given an array of non-negative heights, pick two lines that together with the x-axis form a container holding the most water, and return that maximum area.

**Approach.**
- Start with the widest container: `left` at 0 and `right` at the last index.
- Area is `min(height[left], height[right]) * (right - left)`.
- Move the pointer at the shorter line inward, since the shorter line limits area and only a taller line can improve it.

```js
// Maximize water area between two vertical lines
function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const h = Math.min(height[left], height[right]);
    const area = h * (right - left); // width * limiting height
    if (area > best) best = area;

    // move the shorter side inward for a chance at a taller line
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // expected: 49
console.log(maxArea([1, 1]));                       // expected: 1
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

## When to use / avoid

- ✅ Checking symmetry (palindromes), merging two sorted sequences, or problems where the answer depends on pairs at opposite ends.
- ✅ When the string can be processed in a single linear pass without backtracking.
- ❌ When you need random access across non-adjacent indices — use a hash map or sliding window instead.

**Next:** [Pattern Matching →](./03-pattern-matching.md)
