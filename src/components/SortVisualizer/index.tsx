import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { GENERATORS, ALGO_LABELS, type Frame } from './frames';
import styles from './styles.module.css';

// Deterministic PRNG (mulberry32) so the initial array is identical on the
// server and the client — no React hydration mismatch, and no Math.random().
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeArray(size: number, seed: number): number[] {
  const rand = mulberry32(seed);
  const a = Array.from({ length: size }, (_, i) => i + 1);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const COLORS = {
  base: '#64748b',
  compared: '#f59e0b',
  moved: '#ef4444',
  marker: '#a855f7',
  sorted: '#22c55e',
};

interface Props {
  algorithm: keyof typeof GENERATORS;
  size?: number;
  /** starting delay between frames, in ms */
  speed?: number;
}

export default function SortVisualizer({ algorithm, size = 16, speed = 130 }: Props) {
  const [seed, setSeed] = useState(1234);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [delay, setDelay] = useState(speed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const base = useMemo(() => makeArray(size, seed), [size, seed]);
  const frames: Frame[] = useMemo(() => {
    const gen = GENERATORS[algorithm];
    return gen ? gen(base) : [{ arr: base }];
  }, [algorithm, base]);

  const maxVal = useMemo(() => Math.max(...base), [base]);
  const last = frames.length - 1;
  const frame = frames[Math.min(step, last)];

  // advance the animation
  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    timer.current = setTimeout(() => setStep((s) => s + 1), delay);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, step, last, delay]);

  // autoplay once, on the client only (avoids SSR/hydration mismatch)
  useEffect(() => {
    const id = setTimeout(() => setPlaying(true), 350);
    return () => clearTimeout(id);
  }, []);

  const reset = useCallback(() => {
    setPlaying(false);
    setStep(0);
  }, []);

  const shuffle = useCallback(() => {
    setPlaying(false);
    setStep(0);
    setSeed((s) => s + 1);
  }, []);

  const togglePlay = useCallback(() => {
    if (step >= last) setStep(0); // replay from start if finished
    setPlaying((p) => !p);
  }, [step, last]);

  const colorFor = (i: number): string => {
    if (frame.moved?.includes(i)) return COLORS.moved;
    if (frame.compared?.includes(i)) return COLORS.compared;
    if (frame.marker === i) return COLORS.marker;
    if (frame.sorted?.includes(i)) return COLORS.sorted;
    return COLORS.base;
  };

  const arr = frame.arr;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ {ALGO_LABELS[algorithm] ?? 'Sort'} — live visualization</span>
        <span className={styles.counter}>
          step {Math.min(step, last)} / {last}
        </span>
      </div>

      <div className={styles.bars} style={{ ['--n' as any]: arr.length }}>
        {arr.map((v, i) => (
          <div
            key={i}
            className={styles.bar}
            style={{ height: `${(v / maxVal) * 100}%`, background: colorFor(i) }}
            title={`${v}`}
          >
            {arr.length <= 20 && <span className={styles.label}>{v}</span>}
          </div>
        ))}
      </div>

      <div className={styles.note}>{frame.note ?? ' '}</div>

      <div className={styles.controls}>
        <button className={styles.btn} onClick={togglePlay}>
          {playing ? '⏸ Pause' : step >= last ? '↻ Replay' : '▶ Play'}
        </button>
        <button
          className={styles.btn}
          onClick={() => {
            setPlaying(false);
            setStep((s) => Math.min(s + 1, last));
          }}
        >
          ⏭ Step
        </button>
        <button className={styles.btn} onClick={reset}>
          ⏮ Reset
        </button>
        <button className={styles.btn} onClick={shuffle}>
          🔀 Shuffle
        </button>
        <label className={styles.speed}>
          Speed
          <input
            type="range"
            min={20}
            max={400}
            step={10}
            // invert so dragging right = faster
            value={420 - delay}
            onChange={(e) => setDelay(420 - Number(e.target.value))}
          />
        </label>
      </div>

      <div className={styles.legend}>
        <Legend color={COLORS.base} text="unsorted" />
        <Legend color={COLORS.compared} text="comparing" />
        <Legend color={COLORS.moved} text="swapping / writing" />
        <Legend color={COLORS.marker} text="pivot / key" />
        <Legend color={COLORS.sorted} text="sorted" />
      </div>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return (
    <span className={styles.legendItem}>
      <span className={styles.swatch} style={{ background: color }} />
      {text}
    </span>
  );
}
