// ============================================================
//  Sorting Visualizer — Ayush Prajapati (23BCON1729)
//  JECRC University, Jaipur | Session 2025-26
// ============================================================

// ── Algorithm metadata ───────────────────────────────────────
const ALGO_INFO = {
  bubble:    { name: 'Bubble Sort',    color: '#5c84c0' },
  selection: { name: 'Selection Sort', color: '#c05c8a' },
  insertion: { name: 'Insertion Sort', color: '#5caaC0' },
  merge:     { name: 'Merge Sort',     color: '#7c5cc0' },
  quick:     { name: 'Quick Sort',     color: '#c08a5c' },
  heap:      { name: 'Heap Sort',      color: '#5cc07c' },
};
const ALL_ALGOS = ['bubble','selection','insertion','merge','quick','heap'];

// Bar state colors  (0=unsorted 1=comparing 2=swapping 3=sorted 4=pivot)
const BAR_COLORS = ['#378ADD','#EF9F27','#D85A30','#4CAF50','#9C27B0'];

// Animation delays per speed level (ms)
const DELAYS = [700, 250, 80, 25, 6];

// ── App state ─────────────────────────────────────────────────
let masterArr = [];
let panels    = {};   // keyed by algo id
let running   = false;
let paused    = false;
let animId    = null;
let delay     = 80;
let activeAlgos = [];

// ── DOM refs ──────────────────────────────────────────────────
const algoSelect  = document.getElementById('algoSelect');
const distSelect  = document.getElementById('distSelect');
const sizeSlider  = document.getElementById('sizeSlider');
const speedSlider = document.getElementById('speedSlider');
const sizeVal     = document.getElementById('sizeVal');
const speedVal    = document.getElementById('speedVal');
const genBtn      = document.getElementById('genBtn');
const startBtn    = document.getElementById('startBtn');
const pauseBtn    = document.getElementById('pauseBtn');
const resetBtn    = document.getElementById('resetBtn');
const vizSection  = document.getElementById('vizSection');
const metricsGrid = document.getElementById('metricsGrid');

// ── Array generation ─────────────────────────────────────────
function generateArray() {
  const n    = +sizeSlider.value;
  const dist = distSelect.value;
  let arr = Array.from({ length: n }, (_, i) => Math.floor((i / n) * 90) + 8);

  if (dist === 'random') {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } else if (dist === 'nearly') {
    // shuffle only ~10% of elements
    for (let k = 0; k < Math.floor(n * 0.1); k++) {
      const i = Math.floor(Math.random() * n);
      const j = Math.floor(Math.random() * n);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } else if (dist === 'reversed') {
    arr.reverse();
  } else if (dist === 'duplicates') {
    const vals = [10, 25, 40, 55, 70, 85];
    arr = Array.from({ length: n }, () => vals[Math.floor(Math.random() * vals.length)]);
  }
  return arr;
}

// ── Step generators ───────────────────────────────────────────

function bubbleSteps(a) {
  const s = [], ar = [...a], n = a.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      const st = new Array(n).fill(0).map((_, k) => k >= n - i ? 3 : 0);
      st[j] = 1; st[j+1] = 1;
      s.push({ type:'cmp', arr:[...ar], states:[...st] });
      if (ar[j] > ar[j+1]) {
        [ar[j], ar[j+1]] = [ar[j+1], ar[j]];
        const st2 = new Array(n).fill(0).map((_, k) => k >= n-i ? 3 : 0);
        st2[j]=2; st2[j+1]=2;
        s.push({ type:'swap', arr:[...ar], states:[...st2] });
      }
    }
    const stEnd = new Array(n).fill(0).map((_, k) => k >= n-1-i ? 3 : 0);
    s.push({ type:'mark', arr:[...ar], states:[...stEnd] });
  }
  s.push({ type:'done', arr:[...ar] });
  return s;
}

function selectionSteps(a) {
  const s=[], ar=[...a], n=a.length;
  for (let i=0; i<n-1; i++) {
    let mi=i;
    const base = new Array(n).fill(0).map((_,k)=>k<i?3:0);
    for (let j=i+1; j<n; j++) {
      const st=[...base]; st[mi]=4; st[j]=1;
      s.push({ type:'cmp', arr:[...ar], states:[...st] });
      if (ar[j]<ar[mi]) mi=j;
    }
    if (mi!==i) {
      [ar[i],ar[mi]]=[ar[mi],ar[i]];
      const st2=[...base]; st2[i]=2; st2[mi]=2;
      s.push({ type:'swap', arr:[...ar], states:[...st2] });
    }
    const st3=[...base]; st3[i]=3;
    s.push({ type:'mark', arr:[...ar], states:[...st3] });
  }
  s.push({ type:'done', arr:[...ar] });
  return s;
}

function insertionSteps(a) {
  const s=[], ar=[...a], n=a.length;
  for (let i=1; i<n; i++) {
    let j=i;
    while (j>0) {
      const st = new Array(n).fill(0).map((_,k)=>k<i&&k!==j?3:0);
      st[j]=1; st[j-1]=1;
      s.push({ type:'cmp', arr:[...ar], states:[...st] });
      if (ar[j]<ar[j-1]) {
        [ar[j],ar[j-1]]=[ar[j-1],ar[j]];
        const st2=[...st]; st2[j]=2; st2[j-1]=2;
        s.push({ type:'swap', arr:[...ar], states:[...st2] });
        j--;
      } else break;
    }
  }
  s.push({ type:'done', arr:[...ar] });
  return s;
}

function mergeSteps(a) {
  const s=[], ar=[...a];
  function merge(l,r) {
    if (r-l<=1) return;
    const m=Math.floor((l+r)/2);
    merge(l,m); merge(m,r);
    let left=ar.slice(l,m), right=ar.slice(m,r), i=0, j=0, k=l;
    while (i<left.length && j<right.length) {
      const st=new Array(ar.length).fill(0); st[l+i]=1; st[m+j]=1;
      s.push({ type:'cmp', arr:[...ar], states:[...st] });
      if (left[i]<=right[j]) ar[k++]=left[i++];
      else ar[k++]=right[j++];
      const st2=new Array(ar.length).fill(0);
      for (let x=l;x<k;x++) st2[x]=2;
      s.push({ type:'swap', arr:[...ar], states:[...st2] });
    }
    while (i<left.length) ar[k++]=left[i++];
    while (j<right.length) ar[k++]=right[j++];
    const st3=new Array(ar.length).fill(0);
    for (let x=l;x<r;x++) st3[x]=3;
    s.push({ type:'mark', arr:[...ar], states:[...st3] });
  }
  merge(0, ar.length);
  s.push({ type:'done', arr:[...ar] });
  return s;
}

function quickSteps(a) {
  const s=[], ar=[...a];
  function qsort(l,r) {
    if (l>=r) return;
    const pivot=ar[r]; let pi=l;
    for (let i=l;i<r;i++) {
      const st=new Array(ar.length).fill(0); st[r]=4; st[i]=1;
      s.push({ type:'cmp', arr:[...ar], states:[...st] });
      if (ar[i]<=pivot) {
        [ar[i],ar[pi]]=[ar[pi],ar[i]];
        const st2=new Array(ar.length).fill(0); st2[r]=4; st2[i]=2; st2[pi]=2;
        s.push({ type:'swap', arr:[...ar], states:[...st2] });
        pi++;
      }
    }
    [ar[pi],ar[r]]=[ar[r],ar[pi]];
    const st3=new Array(ar.length).fill(0); st3[pi]=3;
    s.push({ type:'mark', arr:[...ar], states:[...st3] });
    qsort(l,pi-1); qsort(pi+1,r);
  }
  qsort(0, ar.length-1);
  s.push({ type:'done', arr:[...ar] });
  return s;
}

function heapSteps(a) {
  const s=[], ar=[...a], n=a.length;
  function heapify(size, root) {
    let largest=root, l=2*root+1, r=2*root+2;
    const st=new Array(n).fill(0);
    if (l<size) { st[root]=1; st[l]=1; s.push({ type:'cmp', arr:[...ar], states:[...st] }); }
    if (l<size && ar[l]>ar[largest]) largest=l;
    if (r<size) { const st2=new Array(n).fill(0); st2[root]=1; st2[r]=1; s.push({ type:'cmp', arr:[...ar], states:[...st2] }); }
    if (r<size && ar[r]>ar[largest]) largest=r;
    if (largest!==root) {
      [ar[root],ar[largest]]=[ar[largest],ar[root]];
      const st3=new Array(n).fill(0); st3[root]=2; st3[largest]=2;
      s.push({ type:'swap', arr:[...ar], states:[...st3] });
      heapify(size, largest);
    }
  }
  for (let i=Math.floor(n/2)-1; i>=0; i--) heapify(n, i);
  for (let i=n-1; i>0; i--) {
    [ar[0],ar[i]]=[ar[i],ar[0]];
    const st=new Array(n).fill(0); st[0]=2; st[i]=3;
    s.push({ type:'swap', arr:[...ar], states:[...st] });
    heapify(i, 0);
    const stM=new Array(n).fill(0).map((_,k)=>k>=i?3:0);
    s.push({ type:'mark', arr:[...ar], states:[...stM] });
  }
  s.push({ type:'done', arr:[...ar] });
  return s;
}

function buildSteps(algo, arr) {
  switch(algo) {
    case 'bubble':    return bubbleSteps(arr);
    case 'selection': return selectionSteps(arr);
    case 'insertion': return insertionSteps(arr);
    case 'merge':     return mergeSteps(arr);
    case 'quick':     return quickSteps(arr);
    case 'heap':      return heapSteps(arr);
  }
  return [];
}

// ── Panel rendering ───────────────────────────────────────────
function createPanel(algo) {
  const info = ALGO_INFO[algo];
  const div  = document.createElement('div');
  div.className = 'viz-panel';
  div.id = `panel-${algo}`;
  div.innerHTML = `
    <div class="viz-header">
      <span class="viz-title">${info.name}</span>
      <span class="viz-badge" id="badge-${algo}">Ready</span>
    </div>
    <canvas id="canvas-${algo}" height="180"></canvas>
    <div class="viz-stats">
      <span>Comparisons: <strong id="cmp-${algo}">0</strong></span>
      <span>Swaps: <strong id="swp-${algo}">0</strong></span>
      <span>Time: <strong id="time-${algo}">—</strong></span>
    </div>
    <div class="legend">
      <div class="legend-item"><span class="dot" style="background:var(--c-unsorted,#378ADD)"></span>Unsorted</div>
      <div class="legend-item"><span class="dot" style="background:var(--c-comparing,#EF9F27)"></span>Comparing</div>
      <div class="legend-item"><span class="dot" style="background:var(--c-swapping,#D85A30)"></span>Swapping</div>
      <div class="legend-item"><span class="dot" style="background:var(--c-sorted,#4CAF50)"></span>Sorted</div>
      ${algo==='quick'?'<div class="legend-item"><span class="dot" style="background:#9C27B0"></span>Pivot</div>':''}
    </div>`;
  return div;
}

function drawPanel(algo) {
  const p   = panels[algo];
  const canvas = document.getElementById(`canvas-${algo}`);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.parentElement.clientWidth - 28;
  const W = canvas.width, H = canvas.height;
  const n = p.arr.length;
  const bw = Math.max(1, Math.floor((W - n) / n));
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < n; i++) {
    const x = i * (bw + 1);
    const h = Math.floor((p.arr[i] / 100) * (H - 4));
    ctx.fillStyle = BAR_COLORS[p.states[i] || 0];
    ctx.fillRect(x, H - h, bw, h);
  }
}

function updatePanelStats(algo) {
  const p = panels[algo];
  const cEl  = document.getElementById(`cmp-${algo}`);
  const sEl  = document.getElementById(`swp-${algo}`);
  const tEl  = document.getElementById(`time-${algo}`);
  const bEl  = document.getElementById(`badge-${algo}`);
  if (cEl) cEl.textContent = p.comparisons;
  if (sEl) sEl.textContent = p.swaps;
  if (tEl) tEl.textContent = p.done ? ((p.endTime - p.startTime)/1000).toFixed(2)+'s' : '...';
  if (bEl) {
    if (p.done) { bEl.textContent='Done ✅'; bEl.className='viz-badge done'; }
    else if (running && !paused) bEl.textContent='Sorting...';
    else bEl.textContent='Ready';
  }
}

// ── Build UI ──────────────────────────────────────────────────
function buildUI() {
  const chosen = algoSelect.value;
  activeAlgos  = chosen === 'all' ? ALL_ALGOS : [chosen];

  vizSection.innerHTML = '';
  vizSection.className = activeAlgos.length > 1 ? 'grid-all' : '';
  metricsGrid.innerHTML = '';
  panels = {};

  masterArr = generateArray();

  activeAlgos.forEach(algo => {
    panels[algo] = {
      arr:         [...masterArr],
      states:      new Array(masterArr.length).fill(0),
      steps:       [],
      stepIdx:     0,
      comparisons: 0,
      swaps:       0,
      done:        false,
      startTime:   0,
      endTime:     0,
    };
    vizSection.appendChild(createPanel(algo));
    drawPanel(algo);
  });

  buildMetrics();

  running = false; paused = false;
  cancelAnimationFrame(animId);
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resetBtn.disabled = true;
  pauseBtn.textContent = '⏸ Pause';
}

function buildMetrics() {
  metricsGrid.innerHTML = '';
  activeAlgos.forEach(algo => {
    const p   = panels[algo];
    const div = document.createElement('div');
    div.className = 'metric-card';
    div.id = `metric-${algo}`;
    div.innerHTML = `
      <div class="metric-algo">${ALGO_INFO[algo].name}</div>
      <div class="metric-row"><span>Comparisons</span><strong id="m-cmp-${algo}">0</strong></div>
      <div class="metric-row"><span>Swaps</span><strong id="m-swp-${algo}">0</strong></div>
      <div class="metric-row"><span>Time</span><strong id="m-time-${algo}">—</strong></div>
      <div class="metric-row"><span>Status</span><strong id="m-status-${algo}">Waiting</strong></div>`;
    metricsGrid.appendChild(div);
  });
}

function updateMetrics() {
  // find best (least comparisons) among done panels
  let minCmp = Infinity, bestAlgo = null;
  activeAlgos.forEach(algo => {
    const p = panels[algo];
    if (p.done && p.comparisons < minCmp) { minCmp = p.comparisons; bestAlgo = algo; }
  });

  activeAlgos.forEach(algo => {
    const p = panels[algo];
    const setTxt = (id, val) => { const el=document.getElementById(id); if(el) el.textContent=val; };
    setTxt(`m-cmp-${algo}`, p.comparisons);
    setTxt(`m-swp-${algo}`, p.swaps);
    setTxt(`m-time-${algo}`, p.done ? ((p.endTime-p.startTime)/1000).toFixed(2)+'s' : (running?'...':'—'));
    const statusEl = document.getElementById(`m-status-${algo}`);
    if (statusEl) {
      if (p.done) {
        statusEl.textContent = algo===bestAlgo && activeAlgos.length>1 ? '🏆 Best' : '✅ Done';
        statusEl.style.color = algo===bestAlgo && activeAlgos.length>1 ? '#4CAF50' : '';
      } else {
        statusEl.textContent = running && !paused ? 'Running' : 'Waiting';
        statusEl.style.color = '';
      }
    }
  });
}

// ── Animation loop ────────────────────────────────────────────
function applyStep(algo, step) {
  const p = panels[algo];
  p.arr    = [...step.arr];
  p.states = [...step.states];
  if (step.type === 'cmp')  p.comparisons++;
  if (step.type === 'swap') p.swaps++;
  if (step.type === 'done') {
    p.states   = new Array(p.arr.length).fill(3);
    p.done     = true;
    p.endTime  = performance.now();
  }
}

let lastTime = 0;

function tick(ts) {
  if (!running || paused) return;

  if (ts - lastTime >= delay) {
    lastTime = ts;

    let anyActive = false;

    activeAlgos.forEach(algo => {
      const p = panels[algo];
      if (p.done) return;

      // build steps lazily
      if (p.steps.length === 0) {
        p.steps    = buildSteps(algo, masterArr);
        p.startTime = performance.now();
      }

      if (p.stepIdx < p.steps.length) {
        applyStep(algo, p.steps[p.stepIdx++]);
        drawPanel(algo);
        updatePanelStats(algo);
        updateMetrics();
        anyActive = true;
      }
    });

    if (!anyActive) {
      running = false;
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      updateMetrics();
      return;
    }
  }

  animId = requestAnimationFrame(tick);
}

// ── Event listeners ───────────────────────────────────────────
genBtn.addEventListener('click', buildUI);

algoSelect.addEventListener('change', buildUI);
distSelect.addEventListener('change', buildUI);

sizeSlider.addEventListener('input', () => {
  sizeVal.textContent = sizeSlider.value;
  buildUI();
});

speedSlider.addEventListener('input', () => {
  const labels = ['Very Slow','Slow','Medium','Fast','Blazing'];
  speedVal.textContent = labels[+speedSlider.value - 1];
  delay = DELAYS[+speedSlider.value - 1];
});

startBtn.addEventListener('click', () => {
  running = true; paused = false;
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  resetBtn.disabled = false;
  delay = DELAYS[+speedSlider.value - 1];
  lastTime = 0;
  animId = requestAnimationFrame(tick);
});

pauseBtn.addEventListener('click', () => {
  if (!paused) {
    paused = true;
    pauseBtn.textContent = '▶ Resume';
  } else {
    paused = false;
    pauseBtn.textContent = '⏸ Pause';
    lastTime = 0;
    animId = requestAnimationFrame(tick);
  }
  activeAlgos.forEach(algo => updatePanelStats(algo));
});

resetBtn.addEventListener('click', () => {
  cancelAnimationFrame(animId);
  buildUI();
});

window.addEventListener('resize', () => {
  activeAlgos.forEach(algo => drawPanel(algo));
});

// ── Init ──────────────────────────────────────────────────────
buildUI();
