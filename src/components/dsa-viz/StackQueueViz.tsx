import React, { useState, useEffect, useMemo, useRef } from 'react';
import styles from './shared.module.css';

type Frame = { items: (number | string)[]; active?: number[]; note?: string; output?: string };
type Demo = { label: string; orientation: 'stack' | 'queue'; gen: () => Frame[] };

const C = { base: '#64748b', active: '#f59e0b', done: '#22c55e' };

// ---------------------------------------------------- valid parentheses (stack)
function validParens(): Frame[] {
  const s = '([{}])';
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const st: string[] = [];
  const frames: Frame[] = [{ items: [], note: `Scan "${s}" left to right` }];
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      st.push(ch);
      frames.push({ items: [...st], active: [st.length - 1], note: `'${ch}' is opening → push` });
    } else {
      frames.push({ items: [...st], active: [st.length - 1], note: `'${ch}' closes '${st[st.length - 1]}' → pop` });
      st.pop();
      frames.push({ items: [...st], note: `matched — pop` });
    }
  }
  frames.push({ items: [], note: st.length === 0 ? 'Stack empty → valid ✅' : 'Leftover → invalid ❌' });
  return frames;
}

// -------------------------------------------- next greater element (monotonic)
function monotonicNGE(): Frame[] {
  const arr = [2, 1, 2, 4, 3];
  const res = new Array(arr.length).fill(-1);
  const st: number[] = []; // indices, values kept decreasing
  const frames: Frame[] = [{ items: [], note: `Find Next Greater Element for [${arr.join(', ')}]`, output: `result: [${res.join(', ')}]` }];
  for (let i = 0; i < arr.length; i++) {
    frames.push({ items: st.map((k) => arr[k]), note: `Look at ${arr[i]} (index ${i})`, output: `result: [${res.join(', ')}]` });
    while (st.length && arr[st[st.length - 1]] < arr[i]) {
      const p = st.pop()!;
      res[p] = arr[i];
      frames.push({ items: st.map((k) => arr[k]), active: [st.length], note: `${arr[i]} > ${arr[p]} → NGE of ${arr[p]} is ${arr[i]}`, output: `result: [${res.join(', ')}]` });
    }
    st.push(i);
    frames.push({ items: st.map((k) => arr[k]), active: [st.length - 1], note: `push ${arr[i]}`, output: `result: [${res.join(', ')}]` });
  }
  frames.push({ items: st.map((k) => arr[k]), note: `Remaining have no greater element`, output: `result: [${res.join(', ')}] ✅` });
  return frames;
}

// ---------------------------------------------------------- BFS levels (queue)
function queueBFS(): Frame[] {
  const adj: Record<number, number[]> = { 1: [2, 3], 2: [4, 5], 3: [6], 4: [], 5: [], 6: [] };
  const q: number[] = [1];
  const visited: number[] = [];
  const frames: Frame[] = [{ items: [...q], note: `Start BFS from node 1`, output: `visited: []` }];
  while (q.length) {
    const node = q.shift()!;
    visited.push(node);
    frames.push({ items: [...q], active: [], note: `Dequeue ${node}, visit it`, output: `visited: [${visited.join(', ')}]` });
    for (const nb of adj[node]) {
      q.push(nb);
      frames.push({ items: [...q], active: [q.length - 1], note: `Enqueue neighbour ${nb}`, output: `visited: [${visited.join(', ')}]` });
    }
  }
  frames.push({ items: [], note: `Queue empty → done`, output: `visit order: [${visited.join(', ')}] ✅` });
  return frames;
}

const DEMOS: Record<string, Demo> = {
  validParens: { label: 'Stack — Valid Parentheses', orientation: 'stack', gen: validParens },
  monotonicNGE: { label: 'Monotonic Stack — Next Greater', orientation: 'stack', gen: monotonicNGE },
  queueBFS: { label: 'Queue — BFS levels', orientation: 'queue', gen: queueBFS },
};

export default function StackQueueViz({ demo = 'validParens', speed = 750 }: { demo?: keyof typeof DEMOS; speed?: number }) {
  const [which, setWhich] = useState<string>(demo in DEMOS ? demo : 'validParens');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [delay, setDelay] = useState(speed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const d = DEMOS[which];
  const frames = useMemo(() => d.gen(), [which]);
  const last = frames.length - 1;
  const frame = frames[Math.min(step, last)];

  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    timer.current = setTimeout(() => setStep((s) => s + 1), delay);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [playing, step, last, delay]);
  useEffect(() => { const id = setTimeout(() => setPlaying(true), 400); return () => clearTimeout(id); }, []);

  const isStack = d.orientation === 'stack';
  const boxes = frame.items.map((v, i) => (
    <div key={i} style={{
      minWidth: 40, height: 38, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, color: '#fff', background: frame.active?.includes(i) ? C.active : C.base,
    }}>{v}</div>
  ));

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ Stack / Queue Visualizer</span>
        <span className={styles.counter}>step {Math.min(step, last)} / {last}</span>
      </div>

      <div className={styles.stage}>
        <div style={{ display: 'flex', alignItems: isStack ? 'flex-end' : 'center', gap: 12, minHeight: 150 }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--ifm-color-emphasis-600)', width: 54 }}>
            {isStack ? 'top ↑' : 'front →'}
          </div>
          <div style={{
            display: 'flex', gap: 6,
            flexDirection: isStack ? 'column-reverse' : 'row',
            alignItems: 'center',
            border: '2px dashed var(--ifm-color-emphasis-300)', borderRadius: 8, padding: 8, minHeight: isStack ? 150 : 54, minWidth: 60,
          }}>
            {boxes.length ? boxes : <span style={{ fontSize: '0.72rem', color: 'var(--ifm-color-emphasis-500)' }}>empty</span>}
          </div>
        </div>
        {frame.output && <div style={{ marginTop: 10, fontFamily: 'var(--ifm-font-family-monospace)', fontSize: '0.82rem' }}>{frame.output}</div>}
      </div>

      <div className={styles.note}>{frame.note ?? ' '}</div>

      <div className={styles.controls}>
        <button className={styles.btn} onClick={() => { if (step >= last) setStep(0); setPlaying((p) => !p); }}>
          {playing ? '⏸ Pause' : step >= last ? '↻ Replay' : '▶ Play'}
        </button>
        <button className={styles.btn} onClick={() => { setPlaying(false); setStep((s) => Math.min(s + 1, last)); }}>⏭ Step</button>
        <button className={styles.btn} onClick={() => { setPlaying(false); setStep(0); }}>⏮ Reset</button>
        <select className={styles.select} value={which} onChange={(e) => { setWhich(e.target.value); setStep(0); setPlaying(false); }}>
          {Object.entries(DEMOS).map(([k, dd]) => <option key={k} value={k}>{dd.label}</option>)}
        </select>
        <label className={styles.speed}>
          Speed
          <input type="range" min={120} max={1200} step={60} value={1320 - delay} onChange={(e) => setDelay(1320 - Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.legend}>
        <Legend color={C.base} text="in container" />
        <Legend color={C.active} text="active (push/pop)" />
      </div>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return <span className={styles.legendItem}><span className={styles.swatch} style={{ background: color }} />{text}</span>;
}
