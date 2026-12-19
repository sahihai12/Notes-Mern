---
id: rust-module-02-basics
title: "Module 2 — Rust Basics"
sidebar_label: "02. Rust Basics"
---

# Module 2 — Rust Basics

> **Goal:** Understand Rust variables, data types, mutability, control flow, functions, macros and user input. Practise writing small Rust programs and understand compiler errors.

## 1. Variables, Mutability & Shadowing

### 1.1 Variables are Immutable by Default

In Rust, variables are immutable by default.

**Definition:** An immutable variable cannot be reassigned after its initial declaration.

```rust
let age = 25;
age = 30; // Compile-time error
```

To make a variable mutable, use `mut`.

```rust
let mut age = 25;
age = 30; // Valid
```

**Interview point:** Rust encourages immutability because it makes code easier to reason about and reduces unintended modifications.

### 1.2 Mutable Variables

**Definition:** A mutable variable allows its value to be changed after declaration.

```rust
let mut weight = 50;
weight = 60;
```

Important:

- `let` creates an immutable binding.
- `let mut` creates a mutable binding.
- Mutability applies to the binding, not automatically to every referenced object.

### 1.3 Shadowing

**Definition:** Shadowing means declaring a new variable with the same name as an existing variable.

```rust
let weight = 50;
let weight = weight + 50;

println!("{}", weight); // 100
```

Here:

- First `weight` = 50.
- Second `weight` creates a new binding.
- The new value = 100.

#### Shadowing vs Mutability

| Feature | Shadowing | `mut` |
|---|---|---|
| Keyword | `let` | `let mut` |
| Creates new binding | Yes | No |
| Changes value | Through redeclaration | Through reassignment |
| Can change type | Yes | No, not without changing the binding |
| Original binding | Hidden | Same binding |

Example of changing type using shadowing:

```rust
let value = "100";
let value = value.len();

println!("{}", value); // 3
```

This works because shadowing creates a new binding with a different type.

### 1.4 Constants

**Definition:** A constant is a value bound to a name that cannot be changed or shadowed through reassignment.

```rust
const MAX_WEIGHT: u32 = 100;
```

Important rules:

- Must declare the type explicitly.
- Must use `const`.
- Must be initialised with a constant expression.
- Cannot use `mut`.
- Conventionally use uppercase names.

Difference:

```rust
let age = 25;
const MAX_AGE: u32 = 100;
```

**Interview point:** `let` creates a variable binding, while `const` defines a compile-time constant.

---

## 2. Number Types in Rust

Rust provides different numeric types.

### 2.1 Integer Types

Integers represent whole numbers without decimal points. Rust has two categories.

#### Signed Integers (`i`)

Can store positive and negative numbers, including zero.

| Type | Size | Range |
|---|---|---|
| `i8` | 8-bit | -128 to 127 |
| `i16` | 16-bit | -32,768 to 32,767 |
| `i32` | 32-bit | Approximately -2.1 billion to 2.1 billion |
| `i64` | 64-bit | Approximately -9.22 quintillion to 9.22 quintillion |
| `i128` | 128-bit | Very large signed range |
| `isize` | Platform-dependent | Pointer-sized signed integer |

#### Unsigned Integers (`u`)

Can store zero and positive numbers only.

| Type | Size | Range |
|---|---|---|
| `u8` | 8-bit | 0 to 255 |
| `u16` | 16-bit | 0 to 65,535 |
| `u32` | 32-bit | 0 to 4,294,967,295 |
| `u64` | 64-bit | 0 to 18,446,744,073,709,551,615 |
| `u128` | 128-bit | Very large unsigned range |
| `usize` | Platform-dependent | Pointer-sized unsigned integer |

#### `i` vs `u`

- `i` = Signed integer.
- `u` = Unsigned integer.

```rust
let temperature: i32 = -10;
let weight: u32 = 2500;
```

**When to use what?**

- Use signed integers when negative values are possible.
- Use unsigned integers when the domain is naturally non-negative.
- Use `usize` for indexing collections and representing collection lengths.

Important: Unsigned types do not automatically guarantee that a value is valid for your business logic.

### 2.2 Floating-Point Types

Floating-point types represent decimal numbers.

| Type | Size | Precision |
|---|---|---|
| `f32` | 32-bit | Single precision |
| `f64` | 64-bit | Double precision |

```rust
let price: f32 = 99.50;
let distance: f64 = 123.456789;
```

By default, Rust generally infers floating-point literals as `f64`.

**Interview point:** Floating-point numbers are approximate representations. Avoid using them directly for financial calculations where exact decimal arithmetic is required.

---

## 3. Integer Overflow

**Definition:** Integer overflow occurs when an arithmetic operation produces a value outside the range supported by its integer type.

```rust
let number: u8 = 255;
let result = number + 1;
```

The maximum value of `u8` is 255. What happens?

#### Debug mode

Normally, Rust detects integer overflow and panics at runtime.

#### Release mode

With default release overflow settings, integer overflow wraps around. For example, `255 + 1 = 0` for `u8` wrapping arithmetic.

#### Explicit overflow handling

Rust provides methods to control overflow behaviour.

```rust
let a: u8 = 255;

let result = a.checked_add(1);
// None

let result = a.wrapping_add(1);
// 0

let result = a.saturating_add(1);
// 255
```

| Method | Behaviour |
|---|---|
| `checked_add()` | Returns `Option`; `None` if overflow occurs |
| `wrapping_add()` | Wraps around |
| `saturating_add()` | Stops at the type's maximum or minimum |
| `overflowing_add()` | Returns result and overflow flag |

**Interview point:** Debug and release builds have different default overflow behaviour. Use explicit overflow-handling methods when overflow behaviour matters.

---

## 4. Type Mismatch and Type Casting

Rust is a strongly typed language.

### 4.1 `u32 + u64`

```rust
let a: u32 = 100;
let b: u64 = 200;

let result = a + b; // Compile-time error
```

Why? Rust does not automatically convert between different integer types during arithmetic. The compiler expects both operands to have compatible types.

#### Solution 1: Using `as`

```rust
let a: u32 = 100;
let b: u64 = 200;

let result = (a as u64) + b;
```

#### Solution 2: Using `TryFrom`

```rust
use std::convert::TryFrom;

let a: u32 = 100;
let b: u64 = 200;

let converted = u32::try_from(b);
```

This returns a `Result` because the conversion might not fit.

### 4.2 What is `as`?

**Definition:** `as` performs an explicit type conversion between compatible types.

```rust
let number: u32 = 100;
let converted: u64 = number as u64;
```

Important:

- `as` can perform numeric conversions.
- Narrowing conversions can lose information.
- Casting a large integer to a smaller integer can truncate its value.
- It does not provide checked conversion guarantees.

```rust
let number: u16 = 300;
let converted = number as u8;

println!("{}", converted); // 44
```

Why 44? Because only the lower 8 bits are retained.

**Interview point:** Prefer `TryFrom` or `TryInto` when converting numeric values where overflow or data loss must be detected.

---

## 5. Numeric Separators (Underscore)

Rust allows underscores inside numeric literals to improve readability.

```rust
let weight = 2_400;
let population = 10_000_000;
let price = 1_500_000;
```

Underscores do not change the actual numeric value: `2_400 = 2400`.

### 5.1 Ranges in Rust

Rust supports two important range operators.

#### Exclusive Range (`..`)

Excludes the ending value. `0..10` includes 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.

#### Inclusive Range (`..=`)

Includes the ending value. `0..=10` includes 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.

### 5.2 Match with Ranges

From the course screenshot:

```rust
let weight: u32 = 2_400;

let cents = match weight {
    0..=999 => 450,
    1_000..=4_999 => 790,
    5_000..=19_999 => 1490,
    _ => 2900,
};

println!("{} cents", cents);
```

Output:

```text
790 cents
```

Explanation:

- 0 to 999 grams = 450 cents.
- 1,000 to 4,999 grams = 790 cents.
- 5,000 to 19,999 grams = 1490 cents.
- Anything else = 2900 cents.

`_` is the wildcard pattern. It matches any remaining value.

**Interview point:** Match arms must be compatible in type because the complete match expression produces one value.

---

## 6. Tuples and Destructuring

### 6.1 Tuple

**Definition:** A tuple groups multiple values of potentially different types into one compound value.

```rust
let user = ("Sahil", 25, true);
```

Tuple contains a string slice, an integer and a boolean.

#### Accessing Tuple Elements

```rust
let user = ("Sahil", 25, true);

println!("{}", user.0);
println!("{}", user.1);
println!("{}", user.2);
```

Output:

```text
Sahil
25
true
```

Tuple indexing starts from zero.

### 6.2 Destructuring

**Definition:** Destructuring extracts individual values from a compound structure into separate variables.

```rust
let user = ("Sahil", 25, true);

let (name, age, active) = user;

println!("{}", name);
println!("{}", age);
println!("{}", active);
```

Instead of accessing each value using `.0`, `.1`, `.2`, we extract them directly.

#### Mutable Destructuring

```rust
let user = (String::from("Sahil"), 25);

let (mut name, age) = user;

name.push_str(" Kumar");

println!("{}", name);
```

**Interview point:** Tuples are useful when grouping a fixed number of values of different types.

---

## 7. Arrays in Rust

**Definition:** An array is a collection of elements of the same type with a fixed length.

```rust
let numbers = [10, 20, 30, 40, 50];
```

Important characteristics:

- Fixed size.
- Same data type.
- Elements are stored in a contiguous sequence.
- Length cannot change after creation.

### 7.1 Accessing Array Elements

```rust
let numbers = [10, 20, 30];

println!("{}", numbers[0]);
println!("{}", numbers[1]);
```

Output:

```text
10
20
```

### 7.2 What happens if we access an invalid index?

```rust
let numbers = [10, 20, 30];

println!("{}", numbers[5]);
```

This causes a runtime panic because index 5 is outside the array's valid range. Rust performs bounds checking.

#### Safer Alternative: `get()`

```rust
let numbers = [10, 20, 30];

match numbers.get(5) {
    Some(value) => println!("{}", value),
    None => println!("Invalid index"),
}
```

Output:

```text
Invalid index
```

`get()` returns an `Option` instead of panicking for an out-of-bounds index.

### 7.3 Array Initialisation

```rust
let numbers = [0; 5];
```

This creates `[0, 0, 0, 0, 0]`.

### 7.4 Array vs Tuple

| Feature | Array | Tuple |
|---|---|---|
| Data types | Same type | Different types allowed |
| Length | Fixed | Fixed |
| Access | Index | Position or destructuring |
| Example | `[10, 20, 30]` | `("Sahil", 25, true)` |

**Interview point:** Use arrays for fixed-size collections of the same type. Use `Vec<T>` when you need a dynamically growing collection.

---

## 8. Conditional Statements

Rust supports `if`, `else if`, `else` and `match`.

### 8.1 `if` / `else`

**Definition:** Executes code depending on whether a condition evaluates to true or false.

```rust
let weight = 25_500;

if weight > 20_000 {
    println!("HEAVY");
} else {
    println!("STANDARD");
}
```

Output: `HEAVY`

Important: Rust conditions must evaluate to a Boolean.

### 8.2 `if` as an Expression

Unlike many languages, Rust's `if` can return a value. Example from the course:

```rust
let weight = 23_500;

let handling = if weight > 20_000 {
    "HEAVY"
} else {
    "STANDARD"
};

println!("{}", handling);
```

Output: `HEAVY`

Important: both branches must return compatible types.

```rust
let result = if true {
    "HEAVY"
} else {
    "STANDARD"
};
```

Both branches return `&str`, so this works.

Invalid example:

```rust
let result = if true {
    100
} else {
    "HEAVY"
};
```

This causes a type mismatch because the branches return different types.

### 8.3 `match`

**Definition:** `match` compares a value against multiple patterns and executes the corresponding branch.

```rust
let status = 2;

match status {
    1 => println!("Pending"),
    2 => println!("Assigned"),
    3 => println!("Delivered"),
    _ => println!("Unknown"),
}
```

Important:

- Match is exhaustive.
- Every possible case must be handled.
- `_` can handle remaining cases.
- Match can return a value.

**Interview point:** Rust's `match` is particularly powerful for working with enums and state transitions.

---

## 9. Loops in Rust

Rust provides three primary loop constructs.

### 9.1 `loop`

**Definition:** Runs continuously until explicitly stopped using `break`.

```rust
let mut count = 0;

loop {
    count += 1;

    if count == 5 {
        break;
    }
}
```

### 9.2 `while`

**Definition:** Executes repeatedly while a condition is true.

```rust
let mut count = 0;

while count < 5 {
    println!("{}", count);
    count += 1;
}
```

Output:

```text
0
1
2
3
4
```

### 9.3 `for`

**Definition:** Iterates over a collection or range.

```rust
for number in 1..=5 {
    println!("{}", number);
}
```

Output:

```text
1
2
3
4
5
```

### 9.4 `break` and `continue`

- `break` exits the loop.
- `continue` skips the current iteration and moves to the next one.

```rust
for number in 1..=5 {
    if number == 3 {
        continue;
    }

    println!("{}", number);
}
```

Output:

```text
1
2
4
5
```

### 9.5 Returning Values from `loop`

Rust's `loop` can return a value using `break`.

```rust
let mut counter = 0;

let result = loop {
    counter += 1;

    if counter == 5 {
        break counter * 2;
    }
};

println!("{}", result);
```

Output: `10`

---

## 10. Functions in Rust

**Definition:** A function is a reusable block of code that performs a particular task. Rust functions are declared using `fn`.

```rust
fn greet() {
    println!("Hello Rust");
}

fn main() {
    greet();
}
```

### 10.1 Function Parameters

```rust
fn greet(name: &str) {
    println!("Hello {}", name);
}

fn main() {
    greet("Sahil");
}
```

Important: Rust requires explicit parameter types.

### 10.2 Return Values

A function can return a value using `->`.

```rust
fn double(n: u32) -> u32 {
    n * 2
}

fn main() {
    let twice = double(21);

    println!("{}", twice);
}
```

Output: `42`

Notice there is no semicolon after `n * 2`.

#### Expression vs Statement

This is an important concept in Rust.

- **Expression:** produces a value.
- **Statement:** performs an action but does not return a value.

```rust
fn double(n: u32) -> u32 {
    n * 2
}
```

Here `n * 2` is the final expression and becomes the return value.

Incorrect example from the course screenshot:

```rust
fn double(n: u32) -> u32 {
    n * 2;
}
```

Compiler error:

```text
E0308: mismatched types
Expected u32, found ()
```

Why? Adding a semicolon turns the expression into a statement. The function now implicitly returns unit `()` instead of `u32`.

Correct:

```rust
fn double(n: u32) -> u32 {
    n * 2
}
```

Alternative using `return`:

```rust
fn double(n: u32) -> u32 {
    return n * 2;
}
```

**Interview point:** Rust functions return their final expression implicitly when it has no semicolon.

### 10.3 Unit Type `()`

A function that does not return a meaningful value returns the unit type `()`.

```rust
fn greet() {
    println!("Hello");
}
```

This function returns `()`.

---

## 11. Macros in Rust

### 11.1 What is a Macro?

**Definition:** A macro generates or transforms code during compilation. Macros are identified by `!` in Rust.

Examples: `println!()`, `vec![]`, `format!()`, `panic!()`, `assert_eq!()`.

#### Function vs Macro

| Function | Macro |
|---|---|
| Called without `!` | Called with `!` |
| Takes typed arguments | Can accept different token patterns |
| Executes at runtime when called | Expands into code during compilation |
| Cannot generate arbitrary calling syntax | Can generate code and support flexible syntax |

```rust
println!("Hello {}", "Rust");
```

`println!` is a macro, not a normal function.

### 11.2 Why use Macros?

Macros are useful when:

- We want to generate repetitive code.
- We need flexible syntax.
- We want compile-time code generation.
- We need functionality that ordinary functions cannot express conveniently.

### 11.3 Creating Your Own Macro

Rust provides `macro_rules!` for declarative macros.

```rust
macro_rules! greet {
    ($name:expr) => {
        println!("Hello, {}!", $name);
    };
}

fn main() {
    greet!("Sahil");
    greet!("Rust");
}
```

Output:

```text
Hello, Sahil!
Hello, Rust!
```

Explanation:

- `macro_rules!` declares a macro.
- `greet!` is the macro name.
- `$name` captures an input.
- `:expr` means the input must match an expression.
- The macro expands into the `println!` invocation.

**Interview point:** Rust has declarative macros (`macro_rules!`) and procedural macros. Procedural macros can generate code by operating on Rust syntax.

Do not create macros when a normal function can solve the problem more simply.

---

## 12. Reading User Input — `std::io`

Rust provides the standard library module `std::io` for input and output operations.

Important concepts:

- `std` = Standard library.
- `io` = Input/Output module.
- `stdin()` = Standard input handle.
- `read_line()` = Reads a line of input.
- `String` = Stores the input.
- `trim()` = Removes surrounding whitespace.
- `parse()` = Converts a string into another type.

### 12.1 Taking User Input

```rust
use std::io;

fn main() {
    let mut name = String::new();

    println!("Enter your name:");

    io::stdin()
        .read_line(&mut name)
        .expect("Failed to read input");

    println!("Hello, {}", name.trim());
}
```

Explanation:

1. Import the `io` module.
2. Create an empty `String`.
3. Ask the user for input.
4. `read_line()` writes input into the `String`.
5. `expect()` handles a possible input error by panicking.
6. `trim()` removes the newline and surrounding whitespace.

Why is `mut` required? Because `read_line()` needs to modify the `String` by adding the entered input.

### 12.2 Reading an Integer

```rust
use std::io;

fn main() {
    let mut input = String::new();

    println!("Enter your age:");

    io::stdin()
        .read_line(&mut input)
        .expect("Failed to read input");

    let age: u32 = input
        .trim()
        .parse()
        .expect("Please enter a valid number");

    println!("Age: {}", age);
}
```

Important:

- `read_line()` reads text.
- `parse()` converts the text into a number.
- `parse()` returns a `Result`.
- `expect()` panics if conversion fails.

### 12.3 Safer Input Handling

Instead of using `expect()`, we can handle invalid input.

```rust
let age: Result<u32, _> = input.trim().parse();

match age {
    Ok(value) => println!("Age: {}", value),
    Err(_) => println!("Please enter a valid number"),
}
```

**Interview point:** User input is untrusted. Always validate and handle parsing errors instead of assuming input is valid.

---

## 13. Important Rust Concepts from This Module

| Concept | Short Definition |
|---|---|
| `let` | Creates an immutable variable binding |
| `mut` | Allows reassignment |
| Shadowing | Creates a new binding with the same name |
| `const` | Defines a compile-time constant |
| `i32` | Signed 32-bit integer |
| `u32` | Unsigned 32-bit integer |
| `f64` | 64-bit floating-point number |
| Overflow | Arithmetic result exceeds a type's range |
| `as` | Explicit type conversion |
| Tuple | Fixed collection of potentially different types |
| Destructuring | Extracting values from compound data |
| Array | Fixed-size collection of the same type |
| Range | Represents a sequence of values |
| `match` | Pattern matching expression |
| `loop` | Infinite loop until `break` |
| Function | Reusable block of code |
| Macro | Generates or transforms code during compilation |
| `std::io` | Standard input/output module |
| `parse()` | Converts text into a specified type |
| `Result` | Represents success or failure |

---

## 14. Common Interview Questions

#### Q1. Why are Rust variables immutable by default?

To reduce accidental changes and make programs easier to reason about.

#### Q2. What is the difference between shadowing and mutability?

Shadowing creates a new binding, while mutability allows the existing binding to be reassigned.

#### Q3. Can we change a variable's type using `mut`?

No. A mutable binding still has one fixed type. Shadowing can create a new binding with another type.

#### Q4. Difference between `i32` and `u32`?

`i32` supports negative and positive numbers, while `u32` supports only non-negative numbers.

#### Q5. What happens during integer overflow?

Debug builds normally panic; release builds normally wrap around with default settings.

#### Q6. What happens when we access an invalid array index?

Rust performs bounds checking and panics at runtime.

#### Q7. How can we avoid array index panic?

Use `.get(index)`, which returns an `Option`.

#### Q8. Why does Rust require both `if` branches to return the same type?

Because an `if` expression must have one consistent result type.

#### Q9. What is the difference between a statement and an expression?

An expression produces a value. A statement performs an action but does not produce a value.

#### Q10. Why is there no semicolon in the final expression of a function?

Without a semicolon, the expression becomes the function's return value.

#### Q11. Why does `println!` have an exclamation mark?

Because `println!` is a macro rather than a normal function.

#### Q12. What is the purpose of `std::io`?

It provides standard input and output functionality.

#### Q13. What does `parse()` return?

A `Result` containing either the converted value or a parsing error.

#### Q14. Difference between array and `Vec`?

An array has a fixed size. `Vec<T>` is a dynamically sized collection that can grow or shrink.

---

## 15. Practical Assignment — Delivery Parcel Management System

### Objective

Build a small terminal-based Rust application that calculates delivery charges based on parcel weight. This single assignment tests the important concepts covered in Module 2.

### Requirements

1. Take customer name as input.
2. Take parcel weight in grams.
3. Store delivery ID as a constant.
4. Use mutable variables where values need to change.
5. Demonstrate shadowing by converting a string input into a numeric value using a new binding.
6. Use tuples to store parcel information.
7. Use an array to store three supported delivery service names.
8. Use `if`/`else` to determine whether a parcel is heavy.
9. Use `match` with ranges to calculate shipping charges.
10. Use a function to calculate the final charge.
11. Create your own macro to print delivery information.
12. Use loops to allow multiple parcels to be processed.
13. Handle invalid user input without crashing.
14. Use checked arithmetic where appropriate to prevent overflow.

### Shipping Price Rules

| Weight | Price |
|---|---:|
| 0–999 grams | 450 cents |
| 1,000–4,999 grams | 790 cents |
| 5,000–19,999 grams | 1,490 cents |
| 20,000 grams and above | 2,900 cents |

### Expected Output

```text
===== DELIVERY MANAGEMENT =====

Enter customer name: Sahil
Enter parcel weight in grams: 2400

Delivery ID: 1001
Customer: Sahil
Weight: 2400 g
Handling: STANDARD
Shipping charge: 790 cents

Available delivery services:
1. Standard
2. Express
3. Priority

Do you want to process another parcel? (yes/no): no

Delivery processing completed!
```

---

## 16. Important Corrections and Caveats

- **Overflow with literal values (section 3):** `let number: u8 = 255; number + 1` usually fails at **compile time**, not runtime. The `arithmetic_overflow` lint is deny-by-default and catches overflow the compiler can see. The debug panic and release wrap described above apply when the value is only known at runtime, such as user input.
- **Constant out-of-bounds index (section 7.2):** `numbers[5]` on a fixed-size array with a literal index is also usually a **compile-time error** (`unconditional_panic` lint). A runtime panic happens when the index is computed at runtime or when indexing a slice or `Vec`.
- **`use std::convert::TryFrom;` (section 4):** since Rust 2021 edition, `TryFrom` and `TryInto` are in the prelude, so this import is not needed.
