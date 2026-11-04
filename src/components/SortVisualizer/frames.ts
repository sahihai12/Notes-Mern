// Frame generators for the SortVisualizer component.
// Each generator takes an input array (a permutation of 1..n) and returns a
// list of Frames. A Frame is one snapshot of the array plus which indices are
// being compared / moved / marked / already sorted, so the UI can colour bars.

export type Frame = {
  arr: number[];
  compared?: number[]; // being looked at / compared  → amber
  moved?: number[]; // just written / swapped      → red
  marker?: number; // pivot / key / cycleStart    → purple
  sorted?: number[]; // locked in final position     → green
  note?: string; // short explanation shown under the bars
};

const all = (n: number) => Array.from({ length: n }, (_, i) => i);
const range = (a: number, b: number) =>
  Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);

// ---------------------------------------------------------------- Bubble Sort
function bubble(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const sorted: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      frames.push({ arr: [...arr], compared: [j, j + 1], sorted: [...sorted], note: 'Compare neighbours' });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        frames.push({ arr: [...arr], moved: [j, j + 1], sorted: [...sorted], note: 'Swap (left was bigger)' });
      }
    }
    sorted.push(n - 1 - i); // largest of this pass is now parked
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ------------------------------------------------------------- Selection Sort
function selection(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const sorted: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      frames.push({ arr: [...arr], compared: [j], marker: min, sorted: [...sorted], note: 'Scan for the minimum' });
      if (arr[j] < arr[min]) min = j;
    }
    if (min !== i) {
      [arr[i], arr[min]] = [arr[min], arr[i]];
      frames.push({ arr: [...arr], moved: [i, min], sorted: [...sorted], note: 'Swap minimum into place' });
    }
    sorted.push(i);
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ------------------------------------------------------------- Insertion Sort
function insertion(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    frames.push({ arr: [...arr], marker: i, sorted: range(0, i), note: 'Pick next key' });
    while (j >= 0 && arr[j] > key) {
      frames.push({ arr: [...arr], compared: [j, j + 1], sorted: range(0, i), note: 'Shift bigger element right' });
      arr[j + 1] = arr[j];
      frames.push({ arr: [...arr], moved: [j + 1], sorted: range(0, i) });
      j--;
    }
    arr[j + 1] = key;
    frames.push({ arr: [...arr], moved: [j + 1], sorted: range(0, i + 1), note: 'Drop key into the gap' });
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ----------------------------------------------------------------- Merge Sort
function merge(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  function mergeRange(l: number, m: number, r: number) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      arr[k] = left[i] <= right[j] ? left[i++] : right[j++];
      frames.push({ arr: [...arr], moved: [k], note: `Merge [${l}..${r}]` });
      k++;
    }
    while (i < left.length) { arr[k] = left[i++]; frames.push({ arr: [...arr], moved: [k], note: `Merge [${l}..${r}]` }); k++; }
    while (j < right.length) { arr[k] = right[j++]; frames.push({ arr: [...arr], moved: [k], note: `Merge [${l}..${r}]` }); k++; }
  }
  function sort(l: number, r: number) {
    if (l >= r) return;
    const m = (l + r) >> 1;
    sort(l, m);
    sort(m + 1, r);
    mergeRange(l, m, r);
  }
  sort(0, arr.length - 1);
  frames.push({ arr: [...arr], sorted: all(arr.length), note: 'Sorted' });
  return frames;
}

// ----------------------------------------------------------------- Quick Sort
function quick(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const sorted: number[] = [];
  function partition(low: number, high: number) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      frames.push({ arr: [...arr], compared: [j], marker: high, sorted: [...sorted], note: 'Compare with pivot' });
      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          frames.push({ arr: [...arr], moved: [i, j], marker: high, sorted: [...sorted], note: 'Move smaller left' });
        }
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    frames.push({ arr: [...arr], moved: [i + 1, high], sorted: [...sorted], note: 'Place pivot' });
    sorted.push(i + 1);
    return i + 1;
  }
  function qs(low: number, high: number) {
    if (low < high) {
      const p = partition(low, high);
      qs(low, p - 1);
      qs(p + 1, high);
    } else if (low === high && !sorted.includes(low)) {
      sorted.push(low);
    }
  }
  qs(0, arr.length - 1);
  frames.push({ arr: [...arr], sorted: all(arr.length), note: 'Sorted' });
  return frames;
}

// ------------------------------------------------------------------ Heap Sort
function heap(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const sorted: number[] = [];
  function heapify(size: number, i: number) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < size) {
      frames.push({ arr: [...arr], compared: [i, l], sorted: [...sorted], note: 'Compare parent & child' });
      if (arr[l] > arr[largest]) largest = l;
    }
    if (r < size) {
      frames.push({ arr: [...arr], compared: [largest, r], sorted: [...sorted], note: 'Compare parent & child' });
      if (arr[r] > arr[largest]) largest = r;
    }
    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      frames.push({ arr: [...arr], moved: [i, largest], sorted: [...sorted], note: 'Sift down' });
      heapify(size, largest);
    }
  }
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    frames.push({ arr: [...arr], moved: [0, end], sorted: [...sorted], note: 'Max → end' });
    sorted.push(end);
    heapify(end, 0);
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ------------------------------------------------------------------ Shell Sort
function shell(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      frames.push({ arr: [...arr], marker: i, compared: [i, i - gap], note: `gap = ${gap}` });
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap];
        frames.push({ arr: [...arr], moved: [j, j - gap], note: `gap = ${gap}: shift` });
        j -= gap;
      }
      arr[j] = temp;
      frames.push({ arr: [...arr], moved: [j], note: `gap = ${gap}: place` });
    }
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ------------------------------------------------------------------ Cycle Sort
function cycle(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  for (let cs = 0; cs < n - 1; cs++) {
    let item = arr[cs];
    let pos = cs;
    for (let i = cs + 1; i < n; i++) {
      frames.push({ arr: [...arr], compared: [i], marker: cs, note: 'Count smaller elements' });
      if (arr[i] < item) pos++;
    }
    if (pos === cs) continue;
    while (item === arr[pos]) pos++;
    [arr[pos], item] = [item, arr[pos]];
    frames.push({ arr: [...arr], moved: [pos], note: 'Write to final spot' });
    while (pos !== cs) {
      pos = cs;
      for (let i = cs + 1; i < n; i++) {
        frames.push({ arr: [...arr], compared: [i], marker: cs, note: 'Count smaller elements' });
        if (arr[i] < item) pos++;
      }
      while (item === arr[pos]) pos++;
      [arr[pos], item] = [item, arr[pos]];
      frames.push({ arr: [...arr], moved: [pos], note: 'Write to final spot' });
    }
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// --------------------------------------------------------------- Counting Sort
function counting(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);
  for (let i = 0; i < n; i++) {
    frames.push({ arr: [...arr], compared: [i], note: 'Count each value' });
    count[arr[i]]++;
  }
  for (let i = 1; i <= max; i++) count[i] += count[i - 1];
  const out = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const v = arr[i];
    const pos = count[v] - 1;
    count[v]--;
    out[pos] = v;
    frames.push({ arr: [...out], moved: [pos], note: 'Place into sorted output' });
  }
  frames.push({ arr: [...out], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ------------------------------------------------------------------ Radix Sort
function radix(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const max = Math.max(...arr);
  const names = ['ones', 'tens', 'hundreds', 'thousands'];
  let pass = 0;
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10, pass++) {
    const out = new Array(n);
    const count = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      const d = Math.floor(arr[i] / exp) % 10;
      count[d]++;
      frames.push({ arr: [...arr], compared: [i], note: `Bucket by ${names[pass] || 'digit'} digit` });
    }
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = n - 1; i >= 0; i--) {
      const d = Math.floor(arr[i] / exp) % 10;
      out[count[d] - 1] = arr[i];
      count[d]--;
    }
    for (let i = 0; i < n; i++) arr[i] = out[i];
    frames.push({ arr: [...arr], moved: all(n), note: `After ${names[pass] || 'digit'}-digit pass` });
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

// ----------------------------------------------------------------- Bucket Sort
function bucket(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const max = Math.max(...arr);
  const bucketCount = Math.max(1, Math.floor(Math.sqrt(n)));
  const buckets: number[][] = Array.from({ length: bucketCount }, () => []);
  for (let i = 0; i < n; i++) {
    const idx = Math.min(bucketCount - 1, Math.floor(((arr[i] - 1) / max) * bucketCount));
    buckets[idx].push(arr[i]);
    frames.push({ arr: [...arr], compared: [i], note: `Scatter → bucket ${idx + 1}` });
  }
  buckets.forEach((b) => b.sort((a, b2) => a - b2));
  const out: number[] = [];
  let k = 0;
  for (const b of buckets) {
    for (const v of b) {
      out.push(v);
      const display = [...out, ...arr.slice(out.length)];
      frames.push({ arr: display, moved: [k], note: 'Gather sorted buckets' });
      k++;
    }
  }
  frames.push({ arr: [...out], sorted: all(n), note: 'Sorted' });
  return frames;
}

// -------------------------------------------------------------------- Tim Sort
function tim(input: number[]): Frame[] {
  const arr = [...input];
  const frames: Frame[] = [];
  const n = arr.length;
  const RUN = 4; // small run size so the runs are visible
  function insertionRun(l: number, r: number) {
    for (let i = l + 1; i <= r; i++) {
      const key = arr[i];
      let j = i - 1;
      frames.push({ arr: [...arr], marker: i, note: `Insertion sort run [${l}..${r}]` });
      while (j >= l && arr[j] > key) {
        arr[j + 1] = arr[j];
        frames.push({ arr: [...arr], moved: [j + 1], note: 'Shift within run' });
        j--;
      }
      arr[j + 1] = key;
      frames.push({ arr: [...arr], moved: [j + 1] });
    }
  }
  function mergeRuns(l: number, m: number, r: number) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      arr[k] = left[i] <= right[j] ? left[i++] : right[j++];
      frames.push({ arr: [...arr], moved: [k], note: 'Merge runs' });
      k++;
    }
    while (i < left.length) { arr[k] = left[i++]; frames.push({ arr: [...arr], moved: [k], note: 'Merge runs' }); k++; }
    while (j < right.length) { arr[k] = right[j++]; frames.push({ arr: [...arr], moved: [k], note: 'Merge runs' }); k++; }
  }
  for (let s = 0; s < n; s += RUN) insertionRun(s, Math.min(s + RUN - 1, n - 1));
  for (let size = RUN; size < n; size *= 2) {
    for (let l = 0; l < n; l += 2 * size) {
      const m = Math.min(l + size - 1, n - 1);
      const r = Math.min(l + 2 * size - 1, n - 1);
      if (m < r) mergeRuns(l, m, r);
    }
  }
  frames.push({ arr: [...arr], sorted: all(n), note: 'Sorted' });
  return frames;
}

export const GENERATORS: Record<string, (input: number[]) => Frame[]> = {
  bubble,
  selection,
  insertion,
  merge,
  quick,
  heap,
  shell,
  cycle,
  counting,
  radix,
  bucket,
  tim,
};

export const ALGO_LABELS: Record<string, string> = {
  bubble: 'Bubble Sort',
  selection: 'Selection Sort',
  insertion: 'Insertion Sort',
  merge: 'Merge Sort',
  quick: 'Quick Sort',
  heap: 'Heap Sort',
  shell: 'Shell Sort',
  cycle: 'Cycle Sort',
  counting: 'Counting Sort',
  radix: 'Radix Sort',
  bucket: 'Bucket Sort',
  tim: 'Tim Sort',
};
