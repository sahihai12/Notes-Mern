---
id: typescript-react
title: TypeScript with React
---

# TypeScript with React

> Mastering TypeScript in React is about more than just typing variables—it's about typing the component lifecycle, hooks, and user interactions.

## 1. Typing Component Props
Using an `interface` is the standard way to define the shape of your props.

```tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

const CustomButton = ({ label, onClick, variant = "primary" }: ButtonProps) => {
  return <button onClick={onClick}>{label}</button>;
};
```

## 2. Typing Hooks (useState & useRef)
- **useState:** Usually inferred, but needs explicit typing for complex objects or nulls.
  ```tsx
  const [user, setUser] = useState<User | null>(null);
  ```
- **useRef:** Crucial for DOM elements.
  ```tsx
  const inputRef = useRef<HTMLInputElement>(null);
  ```

## 3. Handling Events
React uses its own Event wrapper system. You must use the correct types for event handlers.

```tsx
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

// For Forms
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
};
```

## 4. `React.ReactNode` vs `React.ReactElement`
- **ReactNode:** Can be anything (string, number, element, array, null). Use this for `children`.
- **ReactElement:** Must be a JSX element.

---

## Interview Prep
**Q1: How do you type the `children` prop in a functional component?**
**Answer:** Use `React.ReactNode`. It is the most inclusive type for anything that can be rendered in React.

**Q2: Why is `useRef<HTMLInputElement>(null)` initialized with `null`?**
**Answer:** Because when the component first mounts, the ref hasn't been attached to the DOM element yet. Initializing with `null` ensures the type is `RefObject` rather than a mutable ref.

---

**Next Step:** [TypeScript with Node & Express](./09-typescript-node-express.md)
