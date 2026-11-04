import React, { useState, useEffect, useMemo, useRef } from 'react';
import styles from './shared.module.css';

type Frame = { visited: number[]; frontier: number[]; active: number | null; note?: string };

const C = { base: '#64748b', active: '#f59e0b', visited: '#22c55e', frontier: '#3b82f6', edge: '#94a3b8' };

const POS: Record<number, { x: number; y: number }> = {
  0: { x: 80, y: 60 }, 1: { x: 210, y: 40 }, 2: { x: 340, y: 60 },
  3: { x: 120, y: 165 }, 4: { x: 260, y: 165 }, 5: { x: 380, y: 150 },
};
const ADJ: Record<number, number[]> = {
  0: [1, 3], 1: [0, 2, 4], 2: [1, 5], 3: [0, 4], 4: [1, 3, 5], 5: [2, 4],
};
const EDGES: [number, number][] = [];
{
  const seen = new Set<string>();
  for (const a of Object.keys(ADJ).map(Number))
    for (const b of ADJ[a]) {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (!seen.has(key)) { seen.add(key); EDGES.push([a, b]); }
    }
}

function bfs(): Frame[] {
  const frames: Frame[] = [{ visited: [], frontier: [0], active: null, note: 'BFS from 0 — enqueue start' }];
  const q = [0];
  const seen = new Set([0]);
  const visited: number[] = [];
  while (q.length) {
    const n = q.shift()!;
    frames.push({ visited: [...visited], frontier: [...q], active: n, note: `dequeue ${n}, visit it` });
    visited.push(n);
    for (const nb of ADJ[n]) {
      if (!seen.has(nb)) { seen.add(nb); q.push(nb); frames.push({ visited: [...visited], frontier: [...q], active: n, note: `enqueue neighbour ${nb}` }); }
    }
  }
  frames.push({ visited, frontier: [], active: null, note: `BFS order = [${visited.join(', ')}] ✅` });
  return frames;
}

function dfs(): Frame[] {
  const frames: Frame[] = [{ visited: [], frontier: [0], active: null, note: 'DFS from 0 — push start' }];
  const st = [0];
  const seen = new Set<number>();
  const visited: number[] = [];
  while (st.length) {
    const n = st.pop()!;
    if (seen.has(n)) continue;
    seen.add(n);
    frames.push({ visited: [...visited], frontier: [...st], active: n, note: `pop ${n}, visit it` });
    visited.push(n);
    for (let i = ADJ[n].length - 1; i >= 0; i--) {
      const nb = ADJ[n][i];
      if (!seen.has(nb)) { st.push(nb); }
    }
    frames.push({ visited: [...visited], frontier: [...st], active: n, note: `push unvisited neighbours of ${n}` });
  }
  frames.push({ visited, frontier: [], active: null, note: `DFS order = [${visited.join(', ')}] ✅` });
  return frames;
}

const DEMOS: Record<string, { label: string; gen: () => Frame[] }> = {
  bfs: { label: 'BFS (queue)', gen: bfs },
  dfs: { label: 'DFS (stack)', gen: dfs },
};

export default function GraphViz({ demo = 'bfs', speed = 800 }: { demo?: keyof typeof DEMOS; speed?: number }) {
  const [which, setWhich] = useState<string>(demo in DEMOS ? demo : 'bfs');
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

  const colorFor = (n: number) =>
    frame.active === n ? C.active : frame.visited.includes(n) ? C.visited : frame.frontier.includes(n) ? C.frontier : C.base;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ Graph Traversal Visualizer</span>
        <span className={styles.counter}>step {Math.min(step, last)} / {last}</span>
      </div>

      <div className={styles.svgStage}>
        <svg viewBox="0 0 460 210" width="460" role="img" aria-label="graph">
          {EDGES.map(([a, b], i) => (
            <line key={i} x1={POS[a].x} y1={POS[a].y} x2={POS[b].x} y2={POS[b].y} stroke={C.edge} strokeWidth={2} />
          ))}
          {Object.keys(POS).map(Number).map((n) => (
            <g key={n}>
              <circle cx={POS[n].x} cy={POS[n].y} r={18} fill={colorFor(n)} />
              <text x={POS[n].x} y={POS[n].y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">{n}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className={styles.note}>
        {frame.note ?? ' '}{frame.frontier.length ? `  ·  ${which === 'bfs' ? 'queue' : 'stack'}: [${frame.frontier.join(', ')}]` : ''}
      </div>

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
        <Legend color={C.base} text="unseen" />
        <Legend color={C.frontier} text="in queue / stack" />
        <Legend color={C.active} text="current" />
        <Legend color={C.visited} text="visited" />
      </div>
    </div>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  return <span className={styles.legendItem}><span className={styles.swatch} style={{ background: color }} />{text}</span>;
}
