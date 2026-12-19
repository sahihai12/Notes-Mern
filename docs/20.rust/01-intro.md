---
id: rust-module-01-intro
title: "Module 1 — Introduction to Rust: Getting Started"
sidebar_label: "01. Introduction to Rust"
---

# Module 1 — Introduction to Rust: Getting Started

> **Goal:** Understand why Rust exists, how Rust code becomes an
> executable, how to use the Rust toolchain, and how to read compiler
> errors. These notes combine the course screenshots and your summary
> with interview-focused explanations.

## 1. Why build another programming language?

Rust was designed to provide **memory safety and strong performance
without requiring a garbage collector**.

### The problem with manual memory management

In languages such as C and C++, developers can manage memory directly.
This gives control and performance, but mistakes can cause:

-   **Use-after-free:** accessing memory after it has been released.
-   **Double free:** releasing the same allocation more than once.
-   **Dangling pointer:** keeping a pointer to memory that is no longer
    valid.
-   **Buffer overflow / out-of-bounds access:** accessing memory outside
    a valid region.
-   **Data race:** unsynchronised concurrent access where at least one
    access is a write.

These bugs can cause crashes, corrupted data, or security
vulnerabilities.

### How Rust approaches this

Rust uses **ownership, borrowing, and lifetimes**, checked mainly at
compile time, to prevent many memory-safety errors.

-   **Ownership:** each value has a clearly defined owner.
-   **Borrowing:** code can temporarily access a value through
    references without taking ownership.
-   **Lifetimes:** describe how long references must remain valid.
-   **Mutability rules:** Rust prevents unsafe combinations of mutable
    and immutable access.

Rust does not use a traditional tracing garbage collector. Values are
generally cleaned up deterministically when their owners go out of scope
(`Drop`).

**Interview point:** Rust aims for memory safety without a garbage
collector. The compiler checks ownership and borrowing rules before the
program runs.

### What the first screenshot is communicating

| Language / approach | What the diagram suggests | Important clarification |
|---|---|---|
| C-style manual memory management | A `free(p)` operation can be used incorrectly, potentially causing crashes or security issues. | C does not automatically protect every pointer or allocation. |
| Garbage-collected approach | A garbage collector (GC) periodically reclaims unreachable memory. | GC reduces manual memory-management work, but can add runtime and memory-management overhead. |
| Rust | The compiler checks code before execution. | Rust prevents many classes of memory errors in safe Rust; unsafe code still requires careful review. |

The image is a simplified comparison, not a benchmark. Rust is not
automatically faster than every garbage-collected language in every
workload.

## 2. From source code to executable

A Rust source file commonly uses the `.rs` extension. The Rust compiler
(`rustc`) translates source code into machine code and produces an
executable or library artifact.

Simplified flow:

1.  Write Rust source code (`.rs`).
2.  The compiler parses and analyses the code.
3.  It checks types, ownership, borrowing, and other rules.
4.  The compiler generates machine code and links required components.
5.  The resulting executable can run on the target platform.

### `rustc` vs `cargo`

-   **`rustc`:** the Rust compiler. It compiles Rust source code.
-   **`cargo`:** the build tool and package manager. It manages
    projects, dependencies, builds, tests, and more.

Typical commands:

```bash
rustc main.rs
./main
```

For a Cargo project:

```bash
cargo new hello_rust
cd hello_rust
cargo check
cargo build
cargo run
```

**Interview point:** Cargo normally invokes `rustc` for compilation.
Cargo is the project workflow tool; `rustc` is the compiler.

## 3. Terminal basics

The terminal is where you run Rust and Cargo commands.

Useful commands:

```bash
pwd             # show current directory
ls              # list files
cd project      # move into a directory
mkdir demo      # create a directory
cat Cargo.toml  # print a file
clear           # clear terminal output
```

Useful Rust commands:

```bash
rustc --version
cargo --version
rustup --version
rustup show
```

## 4. Installing Rust with rustup

**rustup** is the Rust toolchain installer and manager. It installs and
manages Rust toolchains, components, and targets.

Important tools:

| Tool | Short definition / responsibility |
|---|---|
| `rustup` | Installs and manages Rust toolchains, components, and targets. |
| `rustc` | Compiles Rust source code. |
| `cargo` | Builds projects, manages dependencies, runs tests, and packages crates. |
| `rustfmt` | Formats Rust source code consistently. |
| `clippy` | Lints Rust code and suggests improvements or flags suspicious patterns. |
| Rust standard library (`std`) | Provides common facilities such as collections, I/O, networking, threading, and filesystem APIs. |

Check versions and active toolchain:

```bash
rustup --version
rustc --version
cargo --version
rustup show
```

Install or update the stable toolchain:

```bash
rustup toolchain install stable
rustup update stable
rustup default stable
```

Install common components:

```bash
rustup component add rustfmt
rustup component add clippy
```

Run the tools:

```bash
cargo fmt
cargo clippy
cargo check
cargo test
```

**Interview point:** `rustup` manages toolchains; `rustc` compiles;
`cargo` orchestrates the project; `rustfmt` formats; Clippy lints.

## 5. Rust releases, editions, and toolchains

### Release cadence

Rust stable releases are normally published on a **six-week release
cycle**. A release version identifies a compiler/toolchain release, for
example `1.x.y`.

-   **Major component:** Rust has remained in the `1.x` series for
    stable releases.
-   **Minor component:** increments for regular releases.
-   **Patch component:** used for patch releases.

Always check the official release announcement for the exact release
date and changes.

### What is a Rust edition?

An **edition** is a set of language rules and compatibility choices
selected by a crate. Editions allow Rust to evolve while preserving
compatibility for existing code.

Examples include:

-   Rust 2015
-   Rust 2018
-   Rust 2021
-   Rust 2024

A crate selects its edition in `Cargo.toml`:

```toml
[package]
name = "delivery-service"
version = "0.1.0"
edition = "2024"
```

### Can different files in one project use different editions?

Normally, **no**: an edition is selected per crate, not separately for
each `.rs` file. All source files that belong to the same crate are
compiled under that crate's edition.

A Cargo workspace can contain multiple crates, and those crates can
select different editions in their own `Cargo.toml` files.

**Interview point:** Editions are crate-level compatibility settings,
not per-file settings. A workspace may contain crates using different
editions.

### What is a toolchain?

A **toolchain** is a particular Rust compiler distribution, including a
compiler version and associated components/target support. Common
channels are:

-   `stable` — released stable Rust.
-   `beta` — next release candidate development line.
-   `nightly` — daily development builds, including experimental
    features.

You can install and select versions/channels with `rustup`.

```bash
rustup toolchain install stable
rustup toolchain install beta
rustup toolchain install nightly

rustup default stable
cargo +stable check
cargo +nightly check
```

### What is `rust-toolchain.toml`?

`rust-toolchain.toml` is an optional project-level file that tells
rustup which toolchain to use when commands run inside that project
directory.

Example:

```toml
[toolchain]
channel = "1.85.0"
components = ["rustfmt", "clippy"]
profile = "minimal"
```

The `channel` can be a named channel such as `stable`, `beta`, or
`nightly`, or a specific version. Pinning a version helps a team use a
consistent compiler version.

**Important:** This file selects a toolchain; it does not select the
Rust edition. The edition belongs in `Cargo.toml`.

### What does TOML mean?

**TOML** stands for **Tom's Obvious, Minimal Language**. It is a
human-readable configuration format made of key-value pairs and
sections.

Example:

```toml
[package]
name = "delivery-service"
version = "0.1.0"
edition = "2024"

[dependencies]
serde = "1"
```

-   `[package]` and `[dependencies]` are tables/sections.
-   `name`, `version`, and `edition` are keys.
-   `"delivery-service"` and `"0.1.0"` are string values.

## 6. Why might code work on Rust 1.100.1 but fail on 1.102.0?

The exact reason **cannot be determined from the notes or screenshots
alone**. The compiler version numbers by themselves do not identify the
cause.

Possible explanations include:

1.  **A compiler behaviour or diagnostic change:** a newer compiler may
    detect a problem that an older compiler did not report in the same
    way.
2.  **A dependency change:** Cargo may resolve a different dependency
    version if the lockfile is absent or updated.
3.  **Different edition or configuration:** the project may be using
    different edition settings, features, targets, or compiler flags.
4.  **A changed or removed unstable feature:** nightly-only features can
    change; stable Rust aims for compatibility but does not promise that
    every previously accepted invalid program will continue compiling.
5.  **A toolchain mismatch:** the terminal, editor, rust-analyzer, and
    Cargo may be using different toolchains.

### About `let id = '';`

In Rust, `''` is **not an empty string literal**. Single quotes are used
for a character literal, and a character literal must contain exactly
one Unicode scalar value. Therefore, `''` is invalid Rust.

Use:

```rust
let id = "";       // empty string slice (&str)
let name = String::new(); // owned, growable empty String
let letter = 'A';  // one character
```

If the course example used a different expression, share the exact code
and the full compiler error. Do not assume the version change alone
caused it.

### Reproduce a version-specific issue

```bash
rustc --version
cargo --version
rustup show

cargo +1.100.1 check
cargo +1.102.0 check
```

Also compare:

-   `Cargo.toml` (edition and dependencies)
-   `Cargo.lock` (resolved dependency versions)
-   compiler flags and enabled features
-   target platform
-   complete error output

**Interview point:** When a build changes between compiler versions,
reproduce with pinned toolchains and compare the lockfile, edition,
target, features, and compiler diagnostics before concluding it is a
language regression.

## 7. Code editors and rust-analyzer

A code editor is where you write and navigate Rust code.
**rust-analyzer** is a language-server implementation that provides
editor intelligence.

Typical capabilities:

-   autocomplete and code navigation
-   inline type information
-   diagnostics and error highlighting
-   go to definition and find references
-   refactoring support

### Important distinction

-   `rustc` is the compiler and performs the authoritative compilation
    checks.
-   `rust-analyzer` provides editor analysis and language features.
-   `cargo check` asks Cargo to check the project without producing a
    final executable.

The editor can show errors before you run a full build, but always
verify the project with Cargo commands.

## 8. Cargo: build tool and package manager

Cargo manages a Rust project from development through testing and
packaging.

Common commands:

| Command | Meaning |
|---|---|
| `cargo new app` | Create a new package. |
| `cargo init` | Initialise a package in the current directory. |
| `cargo check` | Check code quickly without producing a final executable. |
| `cargo build` | Compile the project. |
| `cargo build --release` | Compile with release profile optimisations. |
| `cargo run` | Build and run the binary. |
| `cargo test` | Run tests. |
| `cargo fmt` | Format source files. |
| `cargo clippy` | Run Clippy lints. |
| `cargo add serde` | Add a dependency when the `cargo-add` subcommand is installed/available. |
| `cargo update` | Update dependency versions within the constraints in the manifest and update the lockfile. |

### `Cargo.toml` vs `Cargo.lock`

-   **`Cargo.toml`:** project manifest. Declares package metadata,
    edition, dependencies, and configuration.
-   **`Cargo.lock`:** records the exact resolved dependency versions for
    reproducible application builds.

For an application, commit `Cargo.lock` so team members and CI use the
same resolved dependency versions. Libraries commonly do not commit
their lockfile.

### Common Rust project structure

A simple binary package:

```text
delivery-service/
├── Cargo.toml
├── Cargo.lock
├── src/
│   └── main.rs
├── tests/
├── examples/
└── benches/
```

A package can contain one or more crates. Common conventions:

-   `src/main.rs` — binary crate entry point.
-   `src/lib.rs` — library crate root, if the package exposes a
    library.
-   `src/bin/` — additional binary entry points.
-   `src/` — application/library source modules.
-   `tests/` — integration tests.
-   `examples/` — runnable examples.
-   `benches/` — benchmarks (depending on the benchmark setup).
-   `target/` — generated build output; normally not committed.
-   `Cargo.toml` — manifest.
-   `Cargo.lock` — locked dependency resolution.

## 9. A practical Rust architecture: delivery management system

Suppose we are building a delivery management backend that needs to
answer:

-   Which delivery person is assigned to an order?
-   Where is the delivery person currently located?
-   What is the delivery status?
-   When was the last location update received?

A sensible starting point is a **modular monolith**: one deployable
application, organised into clear modules. Avoid microservices until
scale, team boundaries, or deployment needs justify them.

Example project layout:

```text
delivery-service/
├── Cargo.toml
├── Cargo.lock
├── migrations/
├── src/
│   ├── main.rs
│   ├── lib.rs
│   ├── config.rs
│   ├── error.rs
│   ├── routes/
│   │   ├── mod.rs
│   │   ├── deliveries.rs
│   │   └── drivers.rs
│   ├── handlers/
│   │   ├── mod.rs
│   │   ├── delivery_handler.rs
│   │   └── driver_handler.rs
│   ├── services/
│   │   ├── mod.rs
│   │   ├── delivery_service.rs
│   │   └── tracking_service.rs
│   ├── repositories/
│   │   ├── mod.rs
│   │   ├── delivery_repository.rs
│   │   └── location_repository.rs
│   ├── models/
│   │   ├── mod.rs
│   │   ├── delivery.rs
│   │   ├── driver.rs
│   │   └── location.rs
│   └── infrastructure/
│       ├── mod.rs
│       ├── database.rs
│       └── messaging.rs
└── tests/
    └── delivery_api_test.rs
```

This is an example convention, not a mandatory Rust folder structure.
Rust itself does not require folders named `handlers`, `services`, or
`repositories`.

### Request flow

```text
HTTP Request
    ↓
Route
    ↓
Handler / Controller
    ↓
Service (business rules)
    ↓
Repository (data access)
    ↓
Database / Cache / Message Broker
```

Responsibilities:

-   **Routes:** connect HTTP paths and methods to handlers.
-   **Handlers:** parse request data, call services, and build HTTP
    responses.
-   **Services:** implement business rules, such as assigning a driver
    or validating a status transition.
-   **Repositories:** isolate database queries and persistence.
-   **Models / domain types:** represent core concepts such as Driver,
    Delivery, and Location.
-   **Infrastructure:** configure database pools, messaging clients, and
    external integrations.

### Example domain types

```rust
struct Driver {
    id: u64,
    name: String,
}

struct Location {
    latitude: f64,
    longitude: f64,
    recorded_at: String,
}

enum DeliveryStatus {
    Pending,
    Assigned,
    PickedUp,
    InTransit,
    Delivered,
    Failed,
}

struct Delivery {
    id: u64,
    driver_id: Option<u64>,
    status: DeliveryStatus,
}
```

For a production system, use validated coordinate types, proper
timestamp types, database IDs suited to the database, and explicit
serialisation (for example with Serde).

### Example API design

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/deliveries` | Create a delivery. |
| `POST` | `/deliveries/{id}/assign` | Assign a driver. |
| `GET` | `/deliveries/{id}` | Get delivery details and assigned driver. |
| `PATCH` | `/deliveries/{id}/status` | Update delivery status. |
| `POST` | `/drivers/{id}/location` | Submit a driver's latest location. |
| `GET` | `/deliveries/{id}/tracking` | Get current or recent tracking information. |

### Where should live location go?

A typical design:

1.  Driver's mobile app sends GPS updates to an authenticated API.
2.  The API validates the driver and coordinates.
3.  The latest location is stored in a fast-access store (often Redis)
    with a timestamp.
4.  Location history is persisted separately if business or audit
    requirements need it.
5.  A tracking endpoint reads the latest location.
6.  WebSocket or Server-Sent Events can push updates to customers when
    live updates are required.

Do not store every GPS update in the main delivery row. Separate
frequently changing location data from relatively stable delivery/order
data.

## 10. Reading Rust compiler errors

The second screenshot demonstrates how to read an error systematically.

Example from the screenshot:

```rust
fn main() {
    let weight: u32 = "1200";
    println!("CXB-1042 {} g", weight);
}
```

The compiler reports a mismatched type: it expected `u32` but found
`&str`.

### How to read the diagnostic

1.  **What kind?** `E0308` — mismatched types.
2.  **Where?** `src/main.rs`, line 2, column 23.
3.  **The spot:** the value `"1200"` is underlined.
4.  **Why?** The annotation says the variable must be `u32`, but a
    quoted string literal has type `&str`.
5.  **More information:** run `rustc --explain E0308`.

Correct it by using a numeric literal:

```rust
let weight: u32 = 1200;
```

Or parse a string:

```rust
let input = "1200";
let weight: u32 = input.parse().expect("weight must be a number");
```

### Types of errors

| Error category | Short definition | Example |
|---|---|---|
| Syntax error | Code does not follow Rust grammar. | Missing `}` or malformed syntax. |
| Type error | An expression has an unexpected type. | Assigning `&str` to `u32`. |
| Ownership / borrowing error | Code violates ownership or borrowing rules. | Invalid reference or conflicting borrow. |
| Lifetime error | A reference may not live long enough. | Returning a reference to a local value. |
| Trait / method error | A required trait implementation or method is unavailable. | Calling a method that the type does not provide. |
| Linker error | Linking cannot resolve a required symbol or library. | Missing native library. |
| Runtime panic | Program reaches a panic while executing. | Calling `unwrap()` on `None`. |

### `Result`, `Option`, and `panic!`

-   **`Result<T, E>`:** represents success (`Ok(T)`) or failure
    (`Err(E)`); used for recoverable errors.
-   **`Option<T>`:** represents a value (`Some(T)`) or absence (`None`).
-   **`panic!`:** stops normal execution of the current thread by
    panicking; use it for unrecoverable situations or violated
    invariants, not routine error handling.

Example:

```rust
fn parse_weight(input: &str) -> Result<u32, std::num::ParseIntError> {
    input.parse::<u32>()
}

fn find_driver(id: u64) -> Option<String> {
    if id == 1 {
        Some("Aman".to_string())
    } else {
        None
    }
}
```

**Interview point:** Prefer returning `Result` for operations that can
fail and callers may handle. Use `Option` when a value may legitimately
be absent. Avoid using `panic!` as normal control flow.

## 11. Quick revision — interview cheat sheet

| Question | Short answer |
|---|---|
| Why Rust? | High performance with strong compile-time memory-safety guarantees in safe Rust. |
| Does Rust have a garbage collector? | No traditional tracing GC; ownership and `Drop` provide deterministic cleanup. |
| What is ownership? | The rule system that determines which variable owns a value. |
| What is borrowing? | Temporarily accessing a value through references without taking ownership. |
| What is `rustc`? | Rust compiler. |
| What is Cargo? | Build tool and package manager. |
| What is rustup? | Rust toolchain installer and manager. |
| What is rust-analyzer? | Language server that powers editor intelligence for Rust. |
| What is Clippy? | Rust linter. |
| What is rustfmt? | Rust code formatter. |
| What is an edition? | A crate-level set of language compatibility rules. |
| What is `rust-toolchain.toml`? | Project toolchain selection/configuration for rustup. |
| What is TOML? | Tom's Obvious, Minimal Language; a configuration format. |
| What is `Cargo.toml`? | Package manifest and dependency/configuration declaration. |
| What is `Cargo.lock`? | Records exact resolved dependency versions. |
| What does `cargo check` do? | Checks a project without producing the final executable. |
| What does `cargo build --release` do? | Builds using the release profile and its optimisations. |
| What is `E0308`? | Mismatched types. |
| What is `Result`? | A success-or-error value: `Ok` or `Err`. |
| What is `Option`? | A value that may be present (`Some`) or absent (`None`). |

## 12. Commands to remember

```bash
# Versions and toolchain
rustup --version
rustc --version
cargo --version
rustup show

# Project
cargo new delivery-service
cd delivery-service
cargo check
cargo build
cargo run
cargo test

# Quality
cargo fmt
cargo clippy

# Explain a compiler error
rustc --explain E0308

# Toolchain override
cargo +stable check
cargo +nightly check
```

## 13. Important corrections and caveats

-   The diagram's comparison is conceptual; it does not prove that Rust
    is always faster than GC languages.
-   Rust's safety guarantees apply to **safe Rust**. `unsafe` Rust can
    perform operations that require manual correctness reasoning.
-   `rust-toolchain.toml` selects the compiler toolchain; `Cargo.toml`
    selects the crate edition.
-   Different `.rs` files in one crate do not independently select
    editions. Different crates in a workspace can.
-   `let id = '';` is invalid because an empty character literal is not
    allowed. Use `""` for an empty string slice or `String::new()` for
    an owned empty string.
-   The screenshots show a type mismatch example (`u32` expected, `&str`
    found) and a five-step diagnostic-reading approach. They do not
    establish why a separate program behaves differently on Rust 1.100.1
    and 1.102.0; the exact source and complete compiler output are
    needed.

------------------------------------------------------------------------

**Module 1 complete:** Why Rust → source-to-executable → terminal →
rustup/toolchain → editor/rust-analyzer → Cargo → compiler errors.
