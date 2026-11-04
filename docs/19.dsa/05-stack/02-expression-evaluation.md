---
id: stack-expression-evaluation
title: Expression Evaluation
sidebar_label: 2. Expression Evaluation
---

# 🧮 Expression Evaluation

> **Definition:** Expression evaluation uses a stack to process symbols — brackets, operators, and operands — in a single left-to-right pass. The LIFO property naturally models nested structure: the innermost bracket or operation is always resolved first.

**Real-world analogy:** Reading a recipe that says "add (salt and (pepper or chilli))". You handle the innermost parentheses first, resolve them, then continue outward — exactly what a stack does.

---

## How it works

**Valid Parentheses**
1. For every opening bracket, push it.
2. For every closing bracket, check if the top matches — if yes pop, else it is invalid.
3. After scanning, the stack must be empty.

**Evaluate Postfix (Reverse Polish Notation)**
1. If the token is a number, push it.
2. If the token is an operator, pop two operands, apply the operator, push the result.
3. Final answer sits alone at the top.

---

## Visual flow

```mermaid
flowchart TD
    Token{Token type?} -->|Number| PushNum["Push number"]
    Token -->|Operator| PopTwo["Pop b, then pop a"]
    PopTwo --> Compute["Compute a op b"]
    Compute --> PushResult["Push result"]
    Token -->|"Open bracket ( [ {"| PushBracket["Push bracket"]
    Token -->|"Close bracket ) ] }"| Check{"Top matches?"}
    Check -->|Yes| PopBracket["Pop bracket"]
    Check -->|No| Invalid(["Invalid ❌"])
    PushNum --> Next([Next token])
    PushResult --> Next
    PopBracket --> Next
```

---

## Easy JavaScript code

```js
// --- 1. Valid Parentheses ---
function isValid(s) {
  const stack = [];
  const matching = { ')': '(', ']': '[', '}': '{' };

  for (const ch of s) {
    if ('([{'.includes(ch)) {
      stack.push(ch); // push any opening bracket
    } else {
      // closing bracket: top must be the matching opener
      if (stack.pop() !== matching[ch]) return false;
    }
  }
  return stack.length === 0; // valid only if nothing is left over
}

console.log(isValid('()[]{}')); // true
console.log(isValid('([)]'));   // false

// --- 2. Evaluate Postfix (RPN) ---
function evalRPN(tokens) {
  const stack = [];

  for (const token of tokens) {
    if (['+', '-', '*', '/'].includes(token)) {
      const b = stack.pop(); // second operand
      const a = stack.pop(); // first operand
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b)); // integer division truncates toward zero
    } else {
      stack.push(Number(token)); // it is a number
    }
  }

  return stack[0]; // final answer
}

console.log(evalRPN(['2', '1', '+', '3', '*'])); // (2+1)*3 = 9
console.log(evalRPN(['4', '13', '5', '/', '+'])); // 4+(13/5) = 6
```

---

## Dry run — `evalRPN(['2','1','+','3','*'])`

| Token | Action | Stack |
|---|---|---|
| `'2'` | push 2 | `[2]` |
| `'1'` | push 1 | `[2, 1]` |
| `'+'` | pop 1 and 2, push 2+1=3 | `[3]` |
| `'3'` | push 3 | `[3, 3]` |
| `'*'` | pop 3 and 3, push 3*3=9 | `[9]` |
| end | — | result = **9** |

---

## Complexity

| Operation | Time | Space | Why |
|---|---|---|---|
| Valid Parentheses | O(n) | O(n) | Single pass; stack holds at most n/2 openers |
| Evaluate Postfix | O(n) | O(n) | Single pass; stack holds at most n/2 numbers |
| Infix to Postfix | O(n) | O(n) | Shunting-yard algorithm — single pass |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Valid Parentheses (LC 20) | Push openers, match closers | Easy |
| Minimum Remove to Make Valid (LC 1249) | Stack of unmatched indices | Medium |
| Evaluate Reverse Polish Notation (LC 150) | Postfix evaluation | Medium |
| Basic Calculator II (LC 227) | Infix with `+` `-` `*` `/` and no brackets | Medium |
| Basic Calculator (LC 224) | Infix with brackets, sign tracking | Hard |
| Decode String (LC 394) | Two stacks: one for counts, one for strings | Medium |
| Longest Valid Parentheses (LC 32) | Stack of indices; max gap | Hard |

---

## 💡 Full Solutions

### Valid Parentheses (LC 20)

**Problem.** Given a string of brackets `()[]{}`, return `true` if every opening bracket is closed by the same type in the correct order.

**Approach.**
- Push every opening bracket onto a stack.
- On a closing bracket, pop and confirm it matches the expected opener; if not, the string is invalid.
- After the scan, the stack must be empty (no unclosed openers left).

```js
function isValid(s) {
  const stack = [];
  const matching = { ')': '(', ']': '[', '}': '{' };

  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);            // opener: remember it
    } else if (stack.pop() !== matching[ch]) {
      return false;              // closer must match the last opener
    }
  }
  return stack.length === 0;     // nothing may be left unclosed
}

console.log(isValid('()[]{}')); // expected: true
console.log(isValid('([)]'));   // expected: false
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Minimum Remove to Make Valid (LC 1249)

**Problem.** Remove the minimum number of parentheses from a string (letters may appear too) so the result is valid.

**Approach.**
- Scan left to right keeping a stack of indices of unmatched `(`.
- A `)` with no open `(` is invalid, so mark its index for removal.
- Any indices still on the stack at the end are unmatched `(`; mark them too, then rebuild the string skipping all marked indices.

```js
function minRemoveToMakeValid(s) {
  const chars = s.split('');
  const openStack = [];        // indices of unmatched '('

  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === '(') {
      openStack.push(i);
    } else if (chars[i] === ')') {
      if (openStack.length) openStack.pop(); // matched a '('
      else chars[i] = '';                    // stray ')': drop it
    }
  }
  // leftover '(' are unmatched: drop them
  for (const idx of openStack) chars[idx] = '';

  return chars.join('');
}

console.log(minRemoveToMakeValid('a)b(c)d')); // expected: ab(c)d
console.log(minRemoveToMakeValid('lee(t(c)o)de)')); // expected: lee(t(c)o)de
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Evaluate Reverse Polish Notation (LC 150)

**Problem.** Evaluate an arithmetic expression given in postfix (RPN) form as an array of tokens; division truncates toward zero.

**Approach.**
- Push numbers onto a stack.
- On an operator, pop two operands (`b` then `a`), compute `a op b`, and push the result.
- The single remaining value is the answer.

```js
function evalRPN(tokens) {
  const stack = [];
  const ops = new Set(['+', '-', '*', '/']);

  for (const token of tokens) {
    if (ops.has(token)) {
      const b = stack.pop();   // second operand
      const a = stack.pop();   // first operand
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b)); // truncate toward zero
    } else {
      stack.push(Number(token));
    }
  }
  return stack[0];
}

console.log(evalRPN(['2', '1', '+', '3', '*'])); // expected: 9
console.log(evalRPN(['4', '13', '5', '/', '+'])); // expected: 6
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Basic Calculator II (LC 227)

**Problem.** Evaluate an infix expression containing non-negative integers and the operators `+` `-` `*` `/` (no brackets), respecting operator precedence; division truncates toward zero.

**Approach.**
- Keep a stack of pending additive terms and track the previous operator.
- When you finish reading a number and hit the next operator (or the end), apply the previous operator: `+`/`-` push the signed number, while `*`/`/` combine with the value already on top of the stack.
- The answer is the sum of everything on the stack.

```js
function calculate(s) {
  const stack = [];
  let num = 0;
  let prevOp = '+'; // operator waiting to be applied to `num`

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + (ch.charCodeAt(0) - 48);
    }
    // apply on an operator OR at the final character
    if ((ch !== ' ' && (ch < '0' || ch > '9')) || i === s.length - 1) {
      if (prevOp === '+') stack.push(num);
      else if (prevOp === '-') stack.push(-num);
      else if (prevOp === '*') stack.push(stack.pop() * num);
      else stack.push(Math.trunc(stack.pop() / num)); // '/'
      prevOp = ch;
      num = 0;
    }
  }
  return stack.reduce((a, b) => a + b, 0);
}

console.log(calculate('3+2*2'));     // expected: 7
console.log(calculate(' 3/2 '));     // expected: 1
console.log(calculate(' 3+5 / 2 ')); // expected: 5
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Basic Calculator (LC 224)

**Problem.** Evaluate an infix expression with `+`, `-`, non-negative integers, and parentheses (nested allowed). No `*` or `/`.

**Approach.**
- Track a running `result`, the current `sign` (`+1` or `-1`), and a stack.
- On `(`, push the current `result` and `sign`, then reset them for the sub-expression.
- On `)`, close the sub-expression: multiply by the saved sign and add back the saved result.

```js
function calculate(s) {
  let result = 0;
  let num = 0;
  let sign = 1;          // +1 or -1
  const stack = [];      // saves [result, sign] at each '('

  for (const ch of s) {
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + (ch.charCodeAt(0) - 48);
    } else if (ch === '+' || ch === '-') {
      result += sign * num;          // commit the pending number
      num = 0;
      sign = ch === '+' ? 1 : -1;
    } else if (ch === '(') {
      stack.push(result);            // remember outer running total
      stack.push(sign);              // and the sign before '('
      result = 0;
      sign = 1;
    } else if (ch === ')') {
      result += sign * num;          // commit last number in group
      num = 0;
      result *= stack.pop();         // apply sign that preceded '('
      result += stack.pop();         // add outer running total
    }
  }
  return result + sign * num;        // commit any trailing number
}

console.log(calculate('1 + 1'));              // expected: 2
console.log(calculate('(1+(4+5+2)-3)+(6+8)')); // expected: 23
console.log(calculate('2-(5-6)'));            // expected: 3
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Decode String (LC 394)

**Problem.** Decode a string like `3[a2[c]]` where `k[encoded]` means the inner string repeated `k` times; return the expanded string.

**Approach.**
- Use two stacks: one for repeat counts, one for the string built so far.
- On `[`, push the current count and current string, then reset both.
- On `]`, pop a count and a previous string; append the current string repeated `count` times to that previous string.

```js
function decodeString(s) {
  const countStack = [];
  const strStack = [];
  let current = '';
  let count = 0;

  for (const ch of s) {
    if (ch >= '0' && ch <= '9') {
      count = count * 10 + (ch.charCodeAt(0) - 48);
    } else if (ch === '[') {
      countStack.push(count);   // remember how many times to repeat
      strStack.push(current);   // remember text before the bracket
      count = 0;
      current = '';
    } else if (ch === ']') {
      const repeat = countStack.pop();
      const prev = strStack.pop();
      current = prev + current.repeat(repeat);
    } else {
      current += ch;            // plain letter
    }
  }
  return current;
}

console.log(decodeString('3[a]2[bc]'));   // expected: aaabcbc
console.log(decodeString('3[a2[c]]'));    // expected: accaccacc
console.log(decodeString('2[abc]3[cd]ef')); // expected: abcabccdcdcdef
```

**Complexity.** Time `O(n * k)` where `k` is the max repeat factor (output size), Space `O(n)`.

---

### Longest Valid Parentheses (LC 32)

**Problem.** Given a string of only `(` and `)`, return the length of the longest valid (well-formed) parentheses substring.

**Approach.**
- Keep a stack of indices, seeded with `-1` as a boundary before the first character.
- Push the index of each `(`.
- On `)`, pop; if the stack becomes empty push this index as a new boundary, otherwise the current valid length is `i - stack.top()`, and track the maximum.

```js
function longestValidParentheses(s) {
  const stack = [-1]; // boundary index before the string
  let max = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
    } else {
      stack.pop();                 // try to match with an opener
      if (stack.length === 0) {
        stack.push(i);             // no opener: reset boundary
      } else {
        max = Math.max(max, i - stack[stack.length - 1]);
      }
    }
  }
  return max;
}

console.log(longestValidParentheses('(()'));     // expected: 2
console.log(longestValidParentheses(')()())'));  // expected: 4
console.log(longestValidParentheses(''));        // expected: 0
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

## When to use / avoid

- Use whenever the problem involves **nested structure** — brackets, function calls, XML tags.
- Use for converting between infix / postfix / prefix with the shunting-yard algorithm.
- Avoid recursion for deeply nested inputs (stack overflow risk) — an explicit stack handles any depth.

**Next:** [Stack Design →](./03-design.md)
