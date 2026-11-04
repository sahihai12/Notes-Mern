import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import styles from './shared.module.css';

type Frame = {
  arr: number[];
  pointers?: Record<string, number>;
  window?: [number, number];
  highlight?: number[];
  done?: number[];
  note?: string;
};

const C = {
  base: '#64748b',
  highlight: '#f59e0b',
  done: '#22c55e',
  window: '#3b82f6',
};

// ------------------------------------------------------------ binary search
function binarySearch(): Frame[] {
  const arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const target = 11;
  const frames: Frame[] = [];
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    frames.push({ arr, pointers: { lo, hi, mid }, highlight: [mid], note: `Check mid=${mid} (value ${arr[mid]}) vs target ${target}` });
    if (arr[mid] === target) {
      frames.push({ arr, pointers: { mid }, done: [mid], note: `Found ${target} at index ${mid} ✅` });
      return frames;
    }
    if (arr[mid] < target) { lo = mid + 1; frames.push({ arr, pointers: { lo, hi }, note: `${arr[mid]} < ${target} → search right half` }); }
    else { hi = mid - 1; frames.push({ arr, pointers: { lo, hi }, note: `${arr[mid]} > ${target} → search left half` }); }
  }
  return frames;
}

// ------------------------------------------------------ sliding window (k=3)
function slidingWindow(): Frame[] {
  const arr = [2, 1, 5, 1, 3, 2];
  const k = 3;
  const frames: Frame[] = [];
  let sum = 0, best = -Infinity, bestL = 0;
  for (let r = 0; r < arr.length; r++) {
    sum += arr[r];
    if (r < k - 1) {
      frames.push({ arr, window: [0, r], highlight: [r], note: `Building first window… sum=${sum}` });
      continue;
    }
    const l = r - k + 1;
    frames.push({ arr, window: [l, r], highlight: [r], note: `Window [${l}..${r}] sum=${sum}` });
    if (sum > best) { best = sum; bestL = l; }
    sum -= arr[l];
  }
  frames.push({ arr, window: [bestL, bestL + k - 1], done: [bestL, bestL + 1, bestL + 2], note: `Max window sum = ${best} ✅` });
  return frames;
}

// ------------------------------------------------- two pointers (two sum)
function twoPointers(): Frame[] {
  const arr = [1, 2, 4, 7, 11, 15];
  const target = 15;
  const frames: Frame[] = [];
  let L = 0, R = arr.length - 1;
  while (L < R) {
    const sum = arr[L] + arr[R];
    frames.push({ arr, pointers: { L, R }, highlight: [L, R], note: `${arr[L]} + ${arr[R]} = ${sum} (target ${target})` });
    if (sum === target) {
      frames.push({ arr, pointers: { L, R }, done: [L, R], note: `Pair found: ${arr[L]} + ${arr[R]} = ${target} ✅` });
      return frames;
    }
    if (sum < target) { L++; frames.push({ arr, pointers: { L, R }, note: `sum < target → move L right` }); }
    else { R--; frames.push({ arr, pointers: { L, R }, note: `sum > target → move R left` }); }
  }
  return frames;
}

// ----------------------------------------------------------------- Kadane
function kadane(): Frame[] {
  const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  const frames: Frame[] = [];
  let cur = arr[0], best = arr[0], start = 0, bestL = 0, bestR = 0;
  frames.push({ arr, pointers: { i: 0 }, window: [0, 0], highlight: [0], note: `Start: cur=${cur}, best=${best}` });
  for (let i = 1; i < arr.length; i++) {
    if (cur + arr[i] < arr[i]) { cur = arr[i]; start = i; } else { cur += arr[i]; }
    if (cur > best) { best = cur; bestL = start; bestR = i; }
    frames.push({ arr, pointers: { i }, window: [start, i], highlight: [i], note: `i=${i}: cur=${cur}, best=${best}` });
  }
  frames.push({ arr, window: [bestL, bestR], done: Array.from({ length: bestR - bestL + 1 }, (_, k) => bestL + k), note: `Max subarray sum = ${best} ✅` });
  return frames;
}

// ------------------------------------------------------ Dutch national flag
function dutchFlag(): Frame[] {
  const arr = [2, 0, 2, 1, 1, 0];
  const frames: Frame[] = [];
  let low = 0, mid = 0, high = arr.length - 1;
  while (mid <= high) {
    frames.push({ arr: [...arr], pointers: { low, mid, high }, highlight: [mid], note: `Look at mid=${mid} (value ${arr[mid]})` });
    if (arr[mid] === 0) {
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      frames.push({ arr: [...arr], pointers: { low, mid, high }, note: `0 → swap to front` });
      low++; mid++;
    } else if (arr[mid] === 2) {
      [arr[high], arr[mid]] = [arr[mid], arr[high]];
      frames.push({ arr: [...arr], pointers: { low, mid, high }, note: `2 → swap to back` });
      high--;
    } else {
      frames.push({ arr: [...arr], pointers: { low, mid, high }, note: `1 → leave in place` });
      mid++;
    }
  }
  frames.push({ arr: [...arr], done: arr.map((_, i) => i), note: `Sorted: 0s | 1s | 2s ✅` });
  return frames;
}

const DEMOS: Record<string, { label: string; gen: () => Frame[] }> = {
  binarySearch: { label: 'Binary Search (target 11)', gen: binarySearch },
  slidingWindow: { label: 'Sliding Window (max sum, k=3)', gen: slidingWindow },
  twoPointers: { label: 'Two Pointers (two sum = 15)', gen: twoPointers },
  kadane: { label: "Kadane's (max subarray)", gen: kadane },
  dutchFlag: { label: 'Dutch National Flag', gen: dutchFlag },
};

export default function ArrayViz({ demo = 'binarySearch', speed = 750 }: { demo?: keyof typeof DEMOS; speed?: number }) {
  const [which, setWhich] = useState<string>(demo in DEMOS ? demo : 'binarySearch');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [delay, setDelay] = useState(speed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const frames = useMemo(() => DEMOS[which].gen(), [which]);
  const last = frames.length - 1;
  const frame = frames[Math.min(step, last)];
  const maxLen = useMemo(() => Math.max(...frames.map((f) => f.arr.length)), [frames]);

  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    timer.current = setTimeout(() => setStep((s) => s + 1), delay);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [playing, step, last, delay]);

  useEffect(() => { const id = setTimeout(() => setPlaying(true), 400); return () => clearTimeout(id); }, []);

  const colorFor = (i: number): string => {
    if (frame.done?.includes(i)) return C.done;
    if (frame.highlight?.includes(i)) return C.highlight;
    if (frame.window && i >= frame.window[0] && i <= frame.window[1]) return C.window;
    return C.base;
  };
  const ptrsAt = (i: number) =>
    frame.pointers ? Object.entries(frame.pointers).filter(([, idx]) => idx === i).map(([n]) => n).join(' ') : '';

  const switchDemo = (d: string) => { setWhich(d); setStep(0); setPlaying(false); };

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ Array Visualizer</span>
        <span className={styles.counter}>step {Math.min(step, last)} / {last}</span>
      </div>

      <div className={styles.stage}>
        <div className={styles.cells} style={{ minWidth: maxLen * 46 }}>
          {frame.arr.map((v, i) => (
            <div key={i} className={styles.cell} style={{ background: colorFor(i) }}>
              {ptrsAt(i) && <span className={styles.ptr}>▼{ptrsAt(i)}</span>}
              {v}
              <span className={styles.idx}>{i}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.note}>{frame.note ?? ' '}</div>

      <div className={styles.controls}>
        <button className={styles.btn} onClick={() => { if (step >= last) setStep(0); setPlaying((p) => !p); }}>
          {playing ? '⏸ Pause' : step >= last ? '↻ Replay' : '▶ Play'}
        </button>
        <button className={styles.btn} onClick={() => { setPlaying(false); setStep((s) => Math.min(s + 1, last)); }}>⏭ Step</button>
        <button className={styles.btn} onClick={() => { setPlaying(false); setStep(0); }}>⏮ Reset</button>
        <select className={styles.select} value={which} onChange={(e) => switchDemo(e.target.value)}>
          {Object.entries(DEMOS).map(([k, d]) => <option key={k} value={k}>{d.label}</option>)}
        </select>
        <label className={styles.speed}>
          Speed
          <input type="range" min={120} max={1200} step={60} value={1320 - delay} onChange={(e) => setDelay(1320 - Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.legend}>
        <Legend color={C.base} text="idle" />
        <Legend color={C.window} text="window / range" />
        <Legend color={C.highlight} text="active / comparing" />
        <Legend color={C.done} text="answer" />
      </div>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return <span className={styles.legendItem}><span className={styles.swatch} style={{ background: color }} />{text}</span>;
}
