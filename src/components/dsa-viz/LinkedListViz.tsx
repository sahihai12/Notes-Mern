import React, { useState, useEffect, useMemo, useRef } from 'react';
import styles from './shared.module.css';

type Frame = {
  values: number[];
  flipped?: number[]; // indices of links (i between node i and i+1) drawn reversed
  pointers?: Record<string, number | null>;
  done?: boolean;
  cycleBackTo?: number; // index the tail loops back to
  note?: string;
};

const C = { base: '#64748b', done: '#22c55e' };
const PCOLORS: Record<string, string> = { prev: '#a855f7', curr: '#f59e0b', S: '#3b82f6', F: '#ef4444' };

// ------------------------------------------------------------------ reversal
function reversal(): Frame[] {
  const values = [1, 2, 3, 4];
  const n = values.length;
  const frames: Frame[] = [{ values, flipped: [], pointers: { prev: null, curr: 0 }, note: 'prev = null, curr = node 1' }];
  const flipped: number[] = [];
  for (let i = 0; i < n; i++) {
    if (i > 0) flipped.push(i - 1); // link (i-1) now points left
    frames.push({
      values,
      flipped: [...flipped],
      pointers: { prev: i, curr: i + 1 < n ? i + 1 : null },
      note: `node ${values[i]}.next = ${i === 0 ? 'null' : values[i - 1]} → advance prev & curr`,
    });
  }
  frames.push({ values, flipped: [...flipped], done: true, note: `Reversed! New head = ${values[n - 1]} ✅` });
  return frames;
}

// -------------------------------------------------- Floyd's cycle detection
function floyd(): Frame[] {
  const values = [1, 2, 3, 4, 5, 6];
  const next = [1, 2, 3, 4, 5, 2]; // tail (index 5) loops back to index 2 (value 3)
  const frames: Frame[] = [{ values, cycleBackTo: 2, pointers: { S: 0, F: 0 }, note: 'slow & fast both start at head' }];
  let slow = 0, fast = 0;
  for (let k = 0; k < 8; k++) {
    slow = next[slow];
    fast = next[next[fast]];
    frames.push({ values, cycleBackTo: 2, pointers: { S: slow, F: fast }, note: `slow → ${values[slow]}, fast → ${values[fast]}` });
    if (slow === fast) {
      frames.push({ values, cycleBackTo: 2, done: true, pointers: { S: slow, F: fast }, note: `slow meets fast at ${values[slow]} → cycle detected ✅` });
      break;
    }
  }
  return frames;
}

const DEMOS: Record<string, { label: string; gen: () => Frame[] }> = {
  reversal: { label: 'Reverse a linked list', gen: reversal },
  floyd: { label: "Floyd's cycle detection", gen: floyd },
};

export default function LinkedListViz({ demo = 'reversal', speed = 800 }: { demo?: keyof typeof DEMOS; speed?: number }) {
  const [which, setWhich] = useState<string>(demo in DEMOS ? demo : 'reversal');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [delay, setDelay] = useState(speed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const frames = useMemo(() => DEMOS[which].gen(), [which]);
  const last = frames.length - 1;
  const frame = frames[Math.min(step, last)];

  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    timer.current = setTimeout(() => setStep((s) => s + 1), delay);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [playing, step, last, delay]);
  useEffect(() => { const id = setTimeout(() => setPlaying(true), 400); return () => clearTimeout(id); }, []);

  const ptrsAt = (i: number) =>
    frame.pointers ? Object.entries(frame.pointers).filter(([, idx]) => idx === i).map(([n]) => n) : [];

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ Linked List Visualizer</span>
        <span className={styles.counter}>step {Math.min(step, last)} / {last}</span>
      </div>

      <div className={styles.stage}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, minHeight: 90, paddingTop: 24, flexWrap: 'wrap' }}>
          {frame.values.map((v, i) => (
            <React.Fragment key={i}>
              <div style={{ position: 'relative', minWidth: 42, height: 42, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff', background: frame.done ? C.done : C.base }}>
                {ptrsAt(i).length > 0 && (
                  <span style={{ position: 'absolute', top: -22, fontSize: '0.66rem', fontWeight: 800, whiteSpace: 'nowrap' }}>
                    {ptrsAt(i).map((p) => <span key={p} style={{ color: PCOLORS[p] || 'inherit', marginRight: 3 }}>▼{p}</span>)}
                  </span>
                )}
                {v}
              </div>
              {i < frame.values.length - 1 && (
                <span style={{ fontSize: '1.2rem', color: 'var(--ifm-color-emphasis-600)', padding: '0 4px' }}>
                  {frame.flipped?.includes(i) ? '←' : '→'}
                </span>
              )}
              {i === frame.values.length - 1 && frame.cycleBackTo == null && (
                <span style={{ fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-500)', paddingLeft: 4 }}>→ null</span>
              )}
            </React.Fragment>
          ))}
        </div>
        {frame.cycleBackTo != null && (
          <div style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: 6 }}>
            ⟲ tail ({frame.values[frame.values.length - 1]}) loops back to {frame.values[frame.cycleBackTo]}
          </div>
        )}
      </div>

      <div className={styles.note}>{frame.note ?? ' '}</div>

      <div className={styles.controls}>
        <button className={styles.btn} onClick={() => { if (step >= last) setStep(0); setPlaying((p) => !p); }}>
          {playing ? '⏸ Pause' : step >= last ? '↻ Replay' : '▶ Play'}
        </button>
        <button className={styles.btn} onClick={() => { setPlaying(false); setStep((s) => Math.min(s + 1, last)); }}>⏭ Step</button>
        <button className={styles.btn} onClick={() => { setPlaying(false); setStep(0); }}>⏮ Reset</button>
        <select className={styles.select} value={which} onChange={(e) => { setWhich(e.target.value); setStep(0); setPlaying(false); }}>
          {Object.entries(DEMOS).map(([k, d]) => <option key={k} value={k}>{d.label}</option>)}
        </select>
        <label className={styles.speed}>
          Speed
          <input type="range" min={120} max={1200} step={60} value={1320 - delay} onChange={(e) => setDelay(1320 - Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.legend}>
        <Legend color={PCOLORS.prev} text="prev" />
        <Legend color={PCOLORS.curr} text="curr" />
        <Legend color={PCOLORS.S} text="slow" />
        <Legend color={PCOLORS.F} text="fast" />
      </div>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return <span className={styles.legendItem}><span className={styles.swatch} style={{ background: color }} />{text}</span>;
}
