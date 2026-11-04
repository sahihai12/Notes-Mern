import React, { useState, useEffect, useMemo, useRef } from 'react';
import styles from './shared.module.css';

type Frame = { visited: number[]; active: number | null; note?: string; found?: boolean };

const C = { base: '#64748b', active: '#f59e0b', visited: '#22c55e', edge: '#94a3b8' };

// fixed demo tree (also a valid BST)
const POS: Record<number, { x: number; y: number }> = {
  8: { x: 230, y: 34 }, 3: { x: 120, y: 96 }, 10: { x: 340, y: 96 },
  1: { x: 66, y: 158 }, 6: { x: 174, y: 158 }, 14: { x: 392, y: 158 },
  4: { x: 140, y: 214 }, 7: { x: 206, y: 214 }, 13: { x: 360, y: 214 },
};
const T: Record<number, { l: number | null; r: number | null }> = {
  8: { l: 3, r: 10 }, 3: { l: 1, r: 6 }, 10: { l: null, r: 14 },
  1: { l: null, r: null }, 6: { l: 4, r: 7 }, 14: { l: 13, r: null },
  4: { l: null, r: null }, 7: { l: null, r: null }, 13: { l: null, r: null },
};
const EDGES: [number, number][] = [];
for (const p of Object.keys(T).map(Number)) {
  if (T[p].l != null) EDGES.push([p, T[p].l!]);
  if (T[p].r != null) EDGES.push([p, T[p].r!]);
}

function traverse(kind: 'in' | 'pre' | 'post'): Frame[] {
  const order: number[] = [];
  const walk = (n: number | null) => {
    if (n == null) return;
    if (kind === 'pre') order.push(n);
    walk(T[n].l);
    if (kind === 'in') order.push(n);
    walk(T[n].r);
    if (kind === 'post') order.push(n);
  };
  walk(8);
  const frames: Frame[] = [{ visited: [], active: null, note: `${kind}-order traversal` }];
  const visited: number[] = [];
  for (const n of order) {
    frames.push({ visited: [...visited], active: n, note: `visit ${n}` });
    visited.push(n);
  }
  frames.push({ visited, active: null, note: `${kind}-order = [${order.join(', ')}] ✅` });
  return frames;
}

function levelOrder(): Frame[] {
  const frames: Frame[] = [{ visited: [], active: null, note: 'level-order (BFS)' }];
  const q = [8];
  const visited: number[] = [];
  const order: number[] = [];
  while (q.length) {
    const n = q.shift()!;
    order.push(n);
    frames.push({ visited: [...visited], active: n, note: `visit ${n}` });
    visited.push(n);
    if (T[n].l != null) q.push(T[n].l!);
    if (T[n].r != null) q.push(T[n].r!);
  }
  frames.push({ visited, active: null, note: `level-order = [${order.join(', ')}] ✅` });
  return frames;
}

function bstSearch(): Frame[] {
  const target = 7;
  const frames: Frame[] = [{ visited: [], active: null, note: `BST search for ${target}` }];
  const visited: number[] = [];
  let cur: number | null = 8;
  while (cur != null) {
    frames.push({ visited: [...visited], active: cur, note: `at ${cur}: ${target} ${target === cur ? '==' : target < cur ? '<' : '>'} ${cur}` });
    if (cur === target) { frames.push({ visited: [...visited, cur], active: cur, found: true, note: `Found ${target} ✅` }); break; }
    visited.push(cur);
    cur = target < cur ? T[cur].l : T[cur].r;
  }
  return frames;
}

const DEMOS: Record<string, { label: string; gen: () => Frame[] }> = {
  inorder: { label: 'Inorder traversal', gen: () => traverse('in') },
  preorder: { label: 'Preorder traversal', gen: () => traverse('pre') },
  postorder: { label: 'Postorder traversal', gen: () => traverse('post') },
  levelorder: { label: 'Level-order (BFS)', gen: levelOrder },
  bstSearch: { label: 'BST search (find 7)', gen: bstSearch },
};

export default function TreeViz({ demo = 'inorder', speed = 750 }: { demo?: keyof typeof DEMOS; speed?: number }) {
  const [which, setWhich] = useState<string>(demo in DEMOS ? demo : 'inorder');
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

  const colorFor = (n: number) => (frame.active === n ? C.active : frame.visited.includes(n) ? C.visited : C.base);

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ Binary Tree Visualizer</span>
        <span className={styles.counter}>step {Math.min(step, last)} / {last}</span>
      </div>

      <div className={styles.svgStage}>
        <svg viewBox="0 0 460 244" width="460" role="img" aria-label="binary tree">
          {EDGES.map(([a, b], i) => (
            <line key={i} x1={POS[a].x} y1={POS[a].y} x2={POS[b].x} y2={POS[b].y} stroke={C.edge} strokeWidth={2} />
          ))}
          {Object.keys(POS).map(Number).map((n) => (
            <g key={n}>
              <circle cx={POS[n].x} cy={POS[n].y} r={17} fill={colorFor(n)} />
              <text x={POS[n].x} y={POS[n].y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">{n}</text>
            </g>
          ))}
        </svg>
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
        <Legend color={C.base} text="unvisited" />
        <Legend color={C.active} text="current" />
        <Legend color={C.visited} text="visited" />
      </div>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return <span className={styles.legendItem}><span className={styles.swatch} style={{ background: color }} />{text}</span>;
}
