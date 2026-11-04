import React, { useState, useEffect, useMemo, useRef } from 'react';
import styles from './shared.module.css';

type Cell = [number, number];
type Frame = { grid: (number | null)[][]; active: Cell | null; deps: Cell[]; note?: string };

const C = { filled: '#334155', active: '#f59e0b', dep: '#3b82f6', empty: 'var(--ifm-color-emphasis-200)' };

function buildLCS(a: string, b: string): Frame[] {
  const R = a.length + 1, Cn = b.length + 1;
  const grid: (number | null)[][] = Array.from({ length: R }, () => Array(Cn).fill(null));
  const frames: Frame[] = [];
  for (let i = 0; i < R; i++) grid[i][0] = 0;
  for (let j = 0; j < Cn; j++) grid[0][j] = 0;
  frames.push({ grid: grid.map((r) => [...r]), active: null, deps: [], note: 'Base row/col = 0 (empty prefix → LCS 0)' });
  for (let i = 1; i < R; i++) {
    for (let j = 1; j < Cn; j++) {
      const match = a[i - 1] === b[j - 1];
      const deps: Cell[] = match ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]];
      grid[i][j] = match ? (grid[i - 1][j - 1] as number) + 1 : Math.max(grid[i - 1][j] as number, grid[i][j - 1] as number);
      frames.push({
        grid: grid.map((r) => [...r]), active: [i, j], deps,
        note: match ? `'${a[i - 1]}' == '${b[j - 1]}' → diagonal + 1 = ${grid[i][j]}` : `'${a[i - 1]}' ≠ '${b[j - 1]}' → max(up, left) = ${grid[i][j]}`,
      });
    }
  }
  frames.push({ grid: grid.map((r) => [...r]), active: null, deps: [], note: `LCS length = ${grid[R - 1][Cn - 1]} ✅` });
  return frames;
}

function buildEdit(a: string, b: string): Frame[] {
  const R = a.length + 1, Cn = b.length + 1;
  const grid: (number | null)[][] = Array.from({ length: R }, () => Array(Cn).fill(null));
  const frames: Frame[] = [];
  for (let i = 0; i < R; i++) grid[i][0] = i;
  for (let j = 0; j < Cn; j++) grid[0][j] = j;
  frames.push({ grid: grid.map((r) => [...r]), active: null, deps: [], note: 'Base: turn a prefix into "" costs its length' });
  for (let i = 1; i < R; i++) {
    for (let j = 1; j < Cn; j++) {
      if (a[i - 1] === b[j - 1]) {
        grid[i][j] = grid[i - 1][j - 1] as number;
        frames.push({ grid: grid.map((r) => [...r]), active: [i, j], deps: [[i - 1, j - 1]], note: `'${a[i - 1]}' == '${b[j - 1]}' → free, copy diagonal (${grid[i][j]})` });
      } else {
        grid[i][j] = 1 + Math.min(grid[i - 1][j - 1] as number, grid[i - 1][j] as number, grid[i][j - 1] as number);
        frames.push({ grid: grid.map((r) => [...r]), active: [i, j], deps: [[i - 1, j - 1], [i - 1, j], [i, j - 1]], note: `'${a[i - 1]}' ≠ '${b[j - 1]}' → 1 + min(diag, up, left) = ${grid[i][j]}` });
      }
    }
  }
  frames.push({ grid: grid.map((r) => [...r]), active: null, deps: [], note: `Edit distance = ${grid[R - 1][Cn - 1]} ✅` });
  return frames;
}

const DEMOS: Record<string, { label: string; a: string; b: string; gen: (a: string, b: string) => Frame[] }> = {
  lcs: { label: 'LCS ("ABCD", "ACBD")', a: 'ABCD', b: 'ACBD', gen: buildLCS },
  edit: { label: 'Edit distance ("horse" → "ros")', a: 'horse', b: 'ros', gen: buildEdit },
};

export default function DPGridViz({ demo = 'lcs', speed = 550 }: { demo?: keyof typeof DEMOS; speed?: number }) {
  const [which, setWhich] = useState<string>(demo in DEMOS ? demo : 'lcs');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [delay, setDelay] = useState(speed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const d = DEMOS[which];
  const frames = useMemo(() => d.gen(d.a, d.b), [which]);
  const last = frames.length - 1;
  const frame = frames[Math.min(step, last)];

  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    timer.current = setTimeout(() => setStep((s) => s + 1), delay);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [playing, step, last, delay]);
  useEffect(() => { const id = setTimeout(() => setPlaying(true), 400); return () => clearTimeout(id); }, []);

  const rowHead = ['∅', ...d.a.split('')];
  const colHead = ['∅', ...d.b.split('')];
  const isActive = (i: number, j: number) => frame.active && frame.active[0] === i && frame.active[1] === j;
  const isDep = (i: number, j: number) => frame.deps.some(([r, c]) => r === i && c === j);

  const cellBg = (i: number, j: number, v: number | null) => {
    if (isActive(i, j)) return C.active;
    if (isDep(i, j)) return C.dep;
    if (v != null) return C.filled;
    return C.empty;
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>▶ DP Table Visualizer</span>
        <span className={styles.counter}>step {Math.min(step, last)} / {last}</span>
      </div>

      <div className={styles.svgStage} style={{ padding: 12 }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
          <thead>
            <tr>
              <th style={th()} />
              {colHead.map((c, j) => <th key={j} style={th()}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {frame.grid.map((row, i) => (
              <tr key={i}>
                <th style={th()}>{rowHead[i]}</th>
                {row.map((v, j) => (
                  <td key={j} style={{
                    width: 34, height: 34, textAlign: 'center', border: '1px solid var(--ifm-color-emphasis-300)',
                    background: cellBg(i, j, v), color: v != null && (isActive(i, j) || isDep(i, j) || v != null) ? '#fff' : 'var(--ifm-color-emphasis-600)',
                    fontWeight: 700, fontSize: '0.85rem', transition: 'background 0.15s ease',
                  }}>{v ?? ''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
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
          <input type="range" min={120} max={1000} step={60} value={1120 - delay} onChange={(e) => setDelay(1120 - Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.legend}>
        <Legend color={C.dep} text="cells it reads" />
        <Legend color={C.active} text="cell being filled" />
        <Legend color={C.filled} text="computed" />
      </div>
    </div>
  );
}

function th(): React.CSSProperties {
  return { width: 34, height: 30, textAlign: 'center', fontSize: '0.78rem', color: 'var(--ifm-color-primary)', fontWeight: 800 };
}
function Legend({ color, text }: { color: string; text: string }) {
  return <span className={styles.legendItem}><span className={styles.swatch} style={{ background: color }} />{text}</span>;
}
