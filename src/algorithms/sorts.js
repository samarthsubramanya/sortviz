// Each sort function takes a number array and returns an array of "steps".
// A step snapshots the full array plus which *values* (arrays hold unique
// values, so a value also works as a stable identity key for animation)
// are being compared, swapped/overwritten, or are already in final position.
//
// step shape: { array: number[], comparing: number[], swapping: number[], sorted: number[] }

function snap(array, { comparing = [], swapping = [], sorted = [] } = {}) {
  return { array: array.slice(), comparing, swapping, sorted };
}

function finalSorted(array) {
  return [snap(array, { sorted: array.slice() })];
}

// ---------------------------------------------------------------- Bubble
export function bubbleSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  const sorted = [];
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      steps.push(snap(a, { comparing: [a[j], a[j + 1]], sorted }));
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
        steps.push(snap(a, { swapping: [a[j], a[j + 1]], sorted }));
      }
    }
    sorted.unshift(a[n - i - 1]);
    if (!swapped) break;
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ------------------------------------------------------------ Cocktail
export function cocktailShakerSort(input) {
  const a = input.slice();
  const steps = [];
  let start = 0;
  let end = a.length - 1;
  const sorted = [];
  while (start < end) {
    let lastSwap = start;
    for (let i = start; i < end; i++) {
      steps.push(snap(a, { comparing: [a[i], a[i + 1]], sorted }));
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        steps.push(snap(a, { swapping: [a[i], a[i + 1]], sorted }));
        lastSwap = i;
      }
    }
    sorted.push(a[end]);
    end = lastSwap;
    lastSwap = end;
    for (let i = end; i > start; i--) {
      steps.push(snap(a, { comparing: [a[i - 1], a[i]], sorted }));
      if (a[i - 1] > a[i]) {
        [a[i - 1], a[i]] = [a[i], a[i - 1]];
        steps.push(snap(a, { swapping: [a[i - 1], a[i]], sorted }));
        lastSwap = i;
      }
    }
    sorted.push(a[start]);
    start = lastSwap;
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ----------------------------------------------------------- Selection
export function selectionSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  const sorted = [];
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      steps.push(snap(a, { comparing: [a[min], a[j]], sorted }));
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      steps.push(snap(a, { swapping: [a[i], a[min]], sorted }));
    }
    sorted.push(a[i]);
  }
  sorted.push(a[n - 1]);
  steps.push(...finalSorted(a));
  return steps;
}

// ----------------------------------------------------------- Insertion
export function insertionSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    steps.push(snap(a, { comparing: [a[i], a[j]], sorted: a.slice(0, i) }));
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      steps.push(snap(a, { swapping: [a[j], a[j + 1]] }));
      j--;
    }
    a[j + 1] = key;
    steps.push(snap(a, { swapping: [key] }));
  }
  steps.push(...finalSorted(a));
  return steps;
}

// --------------------------------------------------------------- Shell
export function shellSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = a[i];
      let j = i;
      steps.push(snap(a, { comparing: [a[i], a[i - gap]] }));
      while (j >= gap && a[j - gap] > temp) {
        a[j] = a[j - gap];
        steps.push(snap(a, { swapping: [a[j]] }));
        j -= gap;
      }
      a[j] = temp;
      steps.push(snap(a, { swapping: [temp] }));
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// --------------------------------------------------------------- Merge
export function mergeSort(input) {
  const a = input.slice();
  const steps = [];

  function merge(lo, mid, hi) {
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      steps.push(snap(a, { comparing: [left[i], right[j]] }));
      if (left[i] <= right[j]) {
        a[k] = left[i];
        i++;
      } else {
        a[k] = right[j];
        j++;
      }
      steps.push(snap(a, { swapping: [a[k]] }));
      k++;
    }
    while (i < left.length) {
      a[k] = left[i];
      steps.push(snap(a, { swapping: [a[k]] }));
      i++; k++;
    }
    while (j < right.length) {
      a[k] = right[j];
      steps.push(snap(a, { swapping: [a[k]] }));
      j++; k++;
    }
  }

  function sort(lo, hi) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    sort(lo, mid);
    sort(mid + 1, hi);
    merge(lo, mid, hi);
  }

  sort(0, a.length - 1);
  steps.push(...finalSorted(a));
  return steps;
}

// ---------------------------------------------------- Quick (Lomuto)
export function quickSortLomuto(input) {
  const a = input.slice();
  const steps = [];

  function partition(lo, hi) {
    const pivot = a[hi];
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      steps.push(snap(a, { comparing: [a[j], pivot] }));
      if (a[j] < pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        steps.push(snap(a, { swapping: [a[i], a[j]] }));
      }
    }
    [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
    steps.push(snap(a, { swapping: [a[i + 1], a[hi]] }));
    return i + 1;
  }

  function sort(lo, hi) {
    if (lo < hi) {
      const p = partition(lo, hi);
      sort(lo, p - 1);
      sort(p + 1, hi);
    }
  }

  sort(0, a.length - 1);
  steps.push(...finalSorted(a));
  return steps;
}

// ----------------------------------------------------- Quick (Hoare)
export function quickSortHoare(input) {
  const a = input.slice();
  const steps = [];

  function partition(lo, hi) {
    const pivot = a[Math.floor((lo + hi) / 2)];
    let i = lo - 1;
    let j = hi + 1;
    while (true) {
      do { i++; steps.push(snap(a, { comparing: [a[i], pivot] })); } while (a[i] < pivot);
      do { j--; steps.push(snap(a, { comparing: [a[j], pivot] })); } while (a[j] > pivot);
      if (i >= j) return j;
      [a[i], a[j]] = [a[j], a[i]];
      steps.push(snap(a, { swapping: [a[i], a[j]] }));
    }
  }

  function sort(lo, hi) {
    if (lo < hi) {
      const p = partition(lo, hi);
      sort(lo, p);
      sort(p + 1, hi);
    }
  }

  sort(0, a.length - 1);
  steps.push(...finalSorted(a));
  return steps;
}

// ---------------------------------------------------------------- Heap
export function heapSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  const sorted = [];

  function heapify(size, root) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;
    if (left < size) {
      steps.push(snap(a, { comparing: [a[left], a[largest]], sorted }));
      if (a[left] > a[largest]) largest = left;
    }
    if (right < size) {
      steps.push(snap(a, { comparing: [a[right], a[largest]], sorted }));
      if (a[right] > a[largest]) largest = right;
    }
    if (largest !== root) {
      [a[root], a[largest]] = [a[largest], a[root]];
      steps.push(snap(a, { swapping: [a[root], a[largest]], sorted }));
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    steps.push(snap(a, { swapping: [a[0], a[i]], sorted }));
    sorted.unshift(a[i]);
    heapify(i, 0);
  }
  sorted.unshift(a[0]);
  steps.push(...finalSorted(a));
  return steps;
}

// --------------------------------------------------------------- Gnome
export function gnomeSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  let i = 0;
  while (i < n) {
    if (i === 0) {
      i++;
      continue;
    }
    steps.push(snap(a, { comparing: [a[i], a[i - 1]] }));
    if (a[i] >= a[i - 1]) {
      i++;
    } else {
      [a[i], a[i - 1]] = [a[i - 1], a[i]];
      steps.push(snap(a, { swapping: [a[i], a[i - 1]] }));
      i--;
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ---------------------------------------------------------------- Comb
export function combSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  let gap = n;
  let swapped = true;
  const shrink = 1.3;
  while (gap > 1 || swapped) {
    gap = Math.floor(gap / shrink);
    if (gap < 1) gap = 1;
    swapped = false;
    for (let i = 0; i + gap < n; i++) {
      steps.push(snap(a, { comparing: [a[i], a[i + gap]] }));
      if (a[i] > a[i + gap]) {
        [a[i], a[i + gap]] = [a[i + gap], a[i]];
        steps.push(snap(a, { swapping: [a[i], a[i + gap]] }));
        swapped = true;
      }
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// -------------------------------------------------------------- Cycle
export function cycleSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  const sorted = [];
  for (let cycleStart = 0; cycleStart < n - 1; cycleStart++) {
    let item = a[cycleStart];
    let pos = cycleStart;
    for (let i = cycleStart + 1; i < n; i++) {
      steps.push(snap(a, { comparing: [a[i], item], sorted }));
      if (a[i] < item) pos++;
    }
    if (pos === cycleStart) {
      sorted.push(a[cycleStart]);
      continue;
    }
    while (item === a[pos]) pos++;
    [a[pos], item] = [item, a[pos]];
    steps.push(snap(a, { swapping: [a[pos]], sorted }));
    while (pos !== cycleStart) {
      pos = cycleStart;
      for (let i = cycleStart + 1; i < n; i++) {
        steps.push(snap(a, { comparing: [a[i], item], sorted }));
        if (a[i] < item) pos++;
      }
      while (item === a[pos]) pos++;
      [a[pos], item] = [item, a[pos]];
      steps.push(snap(a, { swapping: [a[pos]], sorted }));
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ------------------------------------------------------------- Pancake
export function pancakeSort(input) {
  const a = input.slice();
  const steps = [];
  const sorted = [];

  function flip(k) {
    let lo = 0;
    while (lo < k) {
      [a[lo], a[k]] = [a[k], a[lo]];
      steps.push(snap(a, { swapping: [a[lo], a[k]], sorted }));
      lo++; k--;
    }
  }

  for (let size = a.length; size > 1; size--) {
    let maxIdx = 0;
    for (let i = 1; i < size; i++) {
      steps.push(snap(a, { comparing: [a[i], a[maxIdx]], sorted }));
      if (a[i] > a[maxIdx]) maxIdx = i;
    }
    if (maxIdx !== size - 1) {
      flip(maxIdx);
      flip(size - 1);
    }
    sorted.unshift(a[size - 1]);
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ---------------------------------------------------------------- Bogo
export function bogoSort(input) {
  const a = input.slice();
  const steps = [];
  const MAX_ITERS = 4000;

  function isSorted() {
    for (let i = 0; i < a.length - 1; i++) {
      steps.push(snap(a, { comparing: [a[i], a[i + 1]] }));
      if (a[i] > a[i + 1]) return false;
    }
    return true;
  }

  let iters = 0;
  while (!isSorted() && iters < MAX_ITERS) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    steps.push(snap(a, { swapping: a.slice() }));
    iters++;
  }
  if (iters >= MAX_ITERS) a.sort((x, y) => x - y);
  steps.push(...finalSorted(a));
  return steps;
}

// -------------------------------------------------------------- Bucket
export function bucketSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  if (n === 0) return finalSorted(a);
  const max = Math.max(...a);
  const min = Math.min(...a);
  const bucketCount = Math.max(1, Math.floor(Math.sqrt(n)));
  const range = (max - min + 1) / bucketCount;
  const buckets = Array.from({ length: bucketCount }, () => []);

  for (const v of a) {
    let idx = Math.floor((v - min) / range);
    if (idx >= bucketCount) idx = bucketCount - 1;
    buckets[idx].push(v);
    steps.push(snap(a, { comparing: [v] }));
  }

  let k = 0;
  for (const bucket of buckets) {
    bucket.sort((x, y) => x - y);
    for (const v of bucket) {
      a[k] = v;
      steps.push(snap(a, { swapping: [a[k]] }));
      k++;
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// --------------------------------------------------------------- Radix
export function radixSortLSD(input) {
  const a = input.slice();
  const steps = [];
  if (a.length === 0) return finalSorted(a);
  const max = Math.max(...a);
  let exp = 1;
  while (Math.floor(max / exp) > 0) {
    const output = new Array(a.length).fill(0);
    const count = new Array(10).fill(0);
    for (let i = 0; i < a.length; i++) {
      const digit = Math.floor(a[i] / exp) % 10;
      count[digit]++;
      steps.push(snap(a, { comparing: [a[i]] }));
    }
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = a.length - 1; i >= 0; i--) {
      const digit = Math.floor(a[i] / exp) % 10;
      output[count[digit] - 1] = a[i];
      count[digit]--;
    }
    for (let i = 0; i < a.length; i++) {
      a[i] = output[i];
      steps.push(snap(a, { swapping: [a[i]] }));
    }
    exp *= 10;
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ------------------------------------------------------------ Counting
export function countingSort(input) {
  const a = input.slice();
  const steps = [];
  if (a.length === 0) return finalSorted(a);
  const max = Math.max(...a);
  const min = Math.min(...a);
  const count = new Array(max - min + 1).fill(0);
  for (const v of a) {
    count[v - min]++;
    steps.push(snap(a, { comparing: [v] }));
  }
  let k = 0;
  for (let i = 0; i < count.length; i++) {
    while (count[i] > 0) {
      a[k] = i + min;
      steps.push(snap(a, { swapping: [a[k]] }));
      k++;
      count[i]--;
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ------------------------------------------------------------- OddEven
export function oddEvenSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  let sorted = false;
  while (!sorted) {
    sorted = true;
    for (let i = 1; i <= n - 2; i += 2) {
      steps.push(snap(a, { comparing: [a[i], a[i + 1]] }));
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        steps.push(snap(a, { swapping: [a[i], a[i + 1]] }));
        sorted = false;
      }
    }
    for (let i = 0; i <= n - 2; i += 2) {
      steps.push(snap(a, { comparing: [a[i], a[i + 1]] }));
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        steps.push(snap(a, { swapping: [a[i], a[i + 1]] }));
        sorted = false;
      }
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// -------------------------------------------------------------- Stooge
export function stoogeSort(input) {
  const a = input.slice();
  const steps = [];

  function sort(lo, hi) {
    steps.push(snap(a, { comparing: [a[lo], a[hi]] }));
    if (a[lo] > a[hi]) {
      [a[lo], a[hi]] = [a[hi], a[lo]];
      steps.push(snap(a, { swapping: [a[lo], a[hi]] }));
    }
    if (hi - lo + 1 > 2) {
      const third = Math.floor((hi - lo + 1) / 3);
      sort(lo, hi - third);
      sort(lo + third, hi);
      sort(lo, hi - third);
    }
  }

  if (a.length > 1) sort(0, a.length - 1);
  steps.push(...finalSorted(a));
  return steps;
}

// ------------------------------------------------------------- Bitonic
export function bitonicSort(input) {
  // Pads to the next power of two with +Infinity sentinels (removed at the end).
  let a = input.slice();
  const steps = [];
  const original = a.length;
  let size = 1;
  while (size < original) size *= 2;
  while (a.length < size) a.push(Infinity);

  function compareAndSwap(i, j, dir) {
    const vi = a[i], vj = a[j];
    if (vi === Infinity && vj === Infinity) return;
    steps.push(snap(a.filter((v) => v !== Infinity), { comparing: [vi, vj].filter((v) => v !== Infinity) }));
    if ((dir === 1 && a[i] > a[j]) || (dir === 0 && a[i] < a[j])) {
      [a[i], a[j]] = [a[j], a[i]];
      steps.push(snap(a.filter((v) => v !== Infinity), { swapping: [a[i], a[j]].filter((v) => v !== Infinity) }));
    }
  }

  function merge(lo, cnt, dir) {
    if (cnt > 1) {
      const k = Math.floor(cnt / 2);
      for (let i = lo; i < lo + k; i++) compareAndSwap(i, i + k, dir);
      merge(lo, k, dir);
      merge(lo + k, k, dir);
    }
  }

  function sort(lo, cnt, dir) {
    if (cnt > 1) {
      const k = Math.floor(cnt / 2);
      sort(lo, k, 1);
      sort(lo + k, k, 0);
      merge(lo, cnt, dir);
    }
  }

  sort(0, a.length, 1);
  a = a.filter((v) => v !== Infinity);
  steps.push(...finalSorted(a));
  return steps;
}

// ----------------------------------------------------------- Tree Sort
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export function treeSort(input) {
  const a = input.slice();
  const steps = [];
  let root = null;

  function insert(node, value) {
    if (!node) return new TreeNode(value);
    steps.push(snap(a, { comparing: [node.value, value] }));
    if (value < node.value) node.left = insert(node.left, value);
    else node.right = insert(node.right, value);
    return node;
  }

  for (const v of a) root = insert(root, v);

  const result = [];
  function inorder(node) {
    if (!node) return;
    inorder(node.left);
    result.push(node.value);
    steps.push(snap(result.concat(a.slice(result.length)), { swapping: [node.value] }));
    inorder(node.right);
  }
  inorder(root);
  steps.push(...finalSorted(result));
  return steps;
}

// -------------------------------------------------------------- TimSort
export function timSort(input) {
  const a = input.slice();
  const steps = [];
  const n = a.length;
  const RUN = 32;

  function insertionRun(lo, hi) {
    for (let i = lo + 1; i <= hi; i++) {
      const key = a[i];
      let j = i - 1;
      steps.push(snap(a, { comparing: [a[i], a[j]] }));
      while (j >= lo && a[j] > key) {
        a[j + 1] = a[j];
        steps.push(snap(a, { swapping: [a[j + 1]] }));
        j--;
      }
      a[j + 1] = key;
      steps.push(snap(a, { swapping: [key] }));
    }
  }

  function merge(lo, mid, hi) {
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      steps.push(snap(a, { comparing: [left[i], right[j]] }));
      if (left[i] <= right[j]) a[k++] = left[i++];
      else a[k++] = right[j++];
      steps.push(snap(a, { swapping: [a[k - 1]] }));
    }
    while (i < left.length) { a[k++] = left[i++]; steps.push(snap(a, { swapping: [a[k - 1]] })); }
    while (j < right.length) { a[k++] = right[j++]; steps.push(snap(a, { swapping: [a[k - 1]] })); }
  }

  for (let i = 0; i < n; i += RUN) insertionRun(i, Math.min(i + RUN - 1, n - 1));
  for (let size = RUN; size < n; size *= 2) {
    for (let lo = 0; lo < n; lo += size * 2) {
      const mid = Math.min(lo + size - 1, n - 1);
      const hi = Math.min(lo + size * 2 - 1, n - 1);
      if (mid < hi) merge(lo, mid, hi);
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// --------------------------------------------------------- Pigeonhole
export function pigeonholeSort(input) {
  const a = input.slice();
  const steps = [];
  if (a.length === 0) return finalSorted(a);
  const min = Math.min(...a);
  const max = Math.max(...a);
  const holes = new Array(max - min + 1).fill(0).map(() => []);
  for (const v of a) {
    holes[v - min].push(v);
    steps.push(snap(a, { comparing: [v] }));
  }
  let k = 0;
  for (const hole of holes) {
    for (const v of hole) {
      a[k] = v;
      steps.push(snap(a, { swapping: [a[k]] }));
      k++;
    }
  }
  steps.push(...finalSorted(a));
  return steps;
}

// ------------------------------------------------------------- Strand
export function strandSort(input) {
  let a = input.slice();
  const steps = [];
  const result = [];

  function snapState() {
    return result.concat(a);
  }

  while (a.length) {
    const sub = [a[0]];
    const rest = [];
    for (let i = 1; i < a.length; i++) {
      steps.push(snap(snapState(), { comparing: [a[i], sub[sub.length - 1]] }));
      if (a[i] >= sub[sub.length - 1]) sub.push(a[i]);
      else rest.push(a[i]);
    }
    // merge sub into result
    let i = 0, j = 0;
    const merged = [];
    while (i < result.length && j < sub.length) {
      if (result[i] <= sub[j]) merged.push(result[i++]);
      else merged.push(sub[j++]);
    }
    while (i < result.length) merged.push(result[i++]);
    while (j < sub.length) merged.push(sub[j++]);
    result.length = 0;
    result.push(...merged);
    a = rest;
    steps.push(snap(snapState(), { swapping: sub.slice() }));
  }
  steps.push(...finalSorted(result));
  return steps;
}

export const ALGORITHMS = [
  {
    key: 'bubble',
    name: 'Bubble Sort',
    category: 'Exchange',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Repeatedly steps through the list, swapping adjacent elements that are out of order.',
    run: bubbleSort,
  },
  {
    key: 'cocktail',
    name: 'Cocktail Shaker Sort',
    category: 'Exchange',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'A bidirectional bubble sort that alternates passes from front to back and back to front.',
    run: cocktailShakerSort,
  },
  {
    key: 'selection',
    name: 'Selection Sort',
    category: 'Selection',
    time: { best: 'n²', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Repeatedly selects the smallest remaining element and moves it into place.',
    run: selectionSort,
  },
  {
    key: 'insertion',
    name: 'Insertion Sort',
    category: 'Insertion',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Builds the sorted array one item at a time by inserting each into its correct position.',
    run: insertionSort,
  },
  {
    key: 'shell',
    name: 'Shell Sort',
    category: 'Insertion',
    time: { best: 'n log n', avg: 'n^1.3', worst: 'n²' },
    space: '1',
    description: 'A generalization of insertion sort that compares elements far apart, shrinking the gap over time.',
    run: shellSort,
  },
  {
    key: 'merge',
    name: 'Merge Sort',
    category: 'Merge',
    time: { best: 'n log n', avg: 'n log n', worst: 'n log n' },
    space: 'n',
    description: 'Divides the array into halves, recursively sorts them, then merges the sorted halves.',
    run: mergeSort,
  },
  {
    key: 'quick-lomuto',
    name: 'Quick Sort (Lomuto)',
    category: 'Partition',
    time: { best: 'n log n', avg: 'n log n', worst: 'n²' },
    space: 'log n',
    description: 'Partitions around a pivot (last element, Lomuto scheme) and recursively sorts each side.',
    run: quickSortLomuto,
  },
  {
    key: 'quick-hoare',
    name: 'Quick Sort (Hoare)',
    category: 'Partition',
    time: { best: 'n log n', avg: 'n log n', worst: 'n²' },
    space: 'log n',
    description: 'Partitions using two converging indices (Hoare scheme), typically fewer swaps than Lomuto.',
    run: quickSortHoare,
  },
  {
    key: 'heap',
    name: 'Heap Sort',
    category: 'Selection',
    time: { best: 'n log n', avg: 'n log n', worst: 'n log n' },
    space: '1',
    description: 'Builds a max-heap then repeatedly extracts the maximum to the end of the array.',
    run: heapSort,
  },
  {
    key: 'gnome',
    name: 'Gnome Sort',
    category: 'Exchange',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Similar to insertion sort, moving an element backward until it is in place, like a garden gnome sorting pots.',
    run: gnomeSort,
  },
  {
    key: 'comb',
    name: 'Comb Sort',
    category: 'Exchange',
    time: { best: 'n log n', avg: 'n²/2^p', worst: 'n²' },
    space: '1',
    description: 'Improves bubble sort by comparing elements with a shrinking gap to eliminate small values near the end.',
    run: combSort,
  },
  {
    key: 'cycle',
    name: 'Cycle Sort',
    category: 'Selection',
    time: { best: 'n²', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Minimizes the number of writes by computing the exact final position for every element.',
    run: cycleSort,
  },
  {
    key: 'pancake',
    name: 'Pancake Sort',
    category: 'Selection',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Sorts by repeatedly flipping a prefix of the array, like flipping stacks of pancakes.',
    run: pancakeSort,
  },
  {
    key: 'bogo',
    name: 'Bogo Sort',
    category: 'Joke',
    time: { best: 'n', avg: 'n·n!', worst: '∞' },
    space: '1',
    description: 'Randomly shuffles the array until it happens to be sorted. Capped here so it actually finishes!',
    run: bogoSort,
  },
  {
    key: 'bucket',
    name: 'Bucket Sort',
    category: 'Distribution',
    time: { best: 'n + k', avg: 'n + k', worst: 'n²' },
    space: 'n + k',
    description: 'Distributes elements into buckets by value range, sorts each bucket, then concatenates them.',
    run: bucketSort,
  },
  {
    key: 'radix',
    name: 'Radix Sort (LSD)',
    category: 'Distribution',
    time: { best: 'n·k', avg: 'n·k', worst: 'n·k' },
    space: 'n + k',
    description: 'Sorts integers digit by digit from least to most significant using counting sort as a subroutine.',
    run: radixSortLSD,
  },
  {
    key: 'counting',
    name: 'Counting Sort',
    category: 'Distribution',
    time: { best: 'n + k', avg: 'n + k', worst: 'n + k' },
    space: 'n + k',
    description: 'Counts occurrences of each value, then reconstructs the array directly from the counts.',
    run: countingSort,
  },
  {
    key: 'odd-even',
    name: 'Odd-Even Sort',
    category: 'Exchange',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: '1',
    description: 'Alternates between comparing odd-indexed and even-indexed adjacent pairs until sorted.',
    run: oddEvenSort,
  },
  {
    key: 'stooge',
    name: 'Stooge Sort',
    category: 'Joke',
    time: { best: 'n^2.7', avg: 'n^2.7', worst: 'n^2.7' },
    space: 'log n',
    description: 'A deliberately inefficient recursive sort that re-sorts overlapping two-thirds of the array.',
    run: stoogeSort,
  },
  {
    key: 'bitonic',
    name: 'Bitonic Sort',
    category: 'Network',
    time: { best: 'log² n', avg: 'n log² n', worst: 'n log² n' },
    space: 'n log² n',
    description: 'A parallel sorting-network algorithm that builds and merges bitonic sequences (padded to a power of two).',
    run: bitonicSort,
  },
  {
    key: 'tree',
    name: 'Tree Sort',
    category: 'Insertion',
    time: { best: 'n log n', avg: 'n log n', worst: 'n²' },
    space: 'n',
    description: 'Inserts every element into a binary search tree, then reads them back out via an in-order traversal.',
    run: treeSort,
  },
  {
    key: 'tim',
    name: 'Tim Sort',
    category: 'Hybrid',
    time: { best: 'n', avg: 'n log n', worst: 'n log n' },
    space: 'n',
    description: 'Splits the array into runs sorted with insertion sort, then merges the runs (a simplified version of Python/Java\'s sort).',
    run: timSort,
  },
  {
    key: 'pigeonhole',
    name: 'Pigeonhole Sort',
    category: 'Distribution',
    time: { best: 'n + N', avg: 'n + N', worst: 'n + N' },
    space: 'n + N',
    description: 'Places each element directly into a "hole" indexed by its value, then collects holes in order.',
    run: pigeonholeSort,
  },
  {
    key: 'strand',
    name: 'Strand Sort',
    category: 'Merge',
    time: { best: 'n', avg: 'n²', worst: 'n²' },
    space: 'n',
    description: 'Repeatedly pulls increasing "strands" from the input and merges them into the sorted output.',
    run: strandSort,
  },
];
