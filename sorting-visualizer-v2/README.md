# 🔢 Sorting Visualizer with Performance Analysis

> **Minor Project Report** — B.Tech Computer Science & Engineering  
> **Submitted by:** Ayush Prajapati (23BCON1729)  
> **Guide:** Mr. Vibhav Dadhich, Teaching Assistant  
> **Department:** Computer Science and Engineering, JECRC University, Jaipur  
> **Session:** 2025–26

---

## 🌐 Live Demo

**👉 [Click here to open the Sorting Visualizer](https://YOUR-USERNAME.github.io/sorting-visualizer/)**

> Replace `YOUR-USERNAME` with your GitHub username after deploying

---

## 📸 Screenshots

| Home Page | Sorting in Progress | All 6 Algorithms |
|-----------|--------------------|--------------------|
| ![Home](screenshots/home.png) | ![Sorting](screenshots/sorting.png) | ![All](screenshots/all.png) |

---

## 📋 Abstract

The Sorting Visualizer is an interactive web-based application that provides dynamic, real-time visualization of six classical sorting algorithms. Users can observe step-by-step execution, compare performance metrics (comparisons, swaps, time elapsed), and understand time/space complexity through a built-in reference panel.

---

## ✨ Features (as per project report)

- ▶ **All 6 algorithms running simultaneously** in synchronized panels
- 🎨 **Color-coded bars**: Blue (unsorted) → Orange (comparing) → Red (swapping) → Green (sorted) → Purple (pivot)
- 📊 **Real-time performance metrics**: comparisons, swaps, elapsed time per algorithm
- 🏆 **Best algorithm highlighted** after each run
- 🔀 **4 input distribution modes**: Random, Nearly Sorted, Reversed, Many Duplicates
- 🎛️ **Adjustable array size** (10–100 elements)
- ⚡ **5 speed levels**: Very Slow → Blazing Fast
- ⏸️ **Pause / Resume** at any point
- 📖 **Complexity Reference Panel** with Best, Average, Worst case + Space + Stable + In-Place info

---

## 🧠 Algorithms Implemented

| Algorithm | Best | Average | Worst | Space | Stable | In-Place |
|-----------|------|---------|-------|-------|--------|----------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ Yes | ✅ Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | ❌ No | ✅ Yes |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ Yes | ✅ Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ Yes | ❌ No |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ No | ✅ Yes |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ No | ✅ Yes |

---

## 🛠️ Tools & Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure and layout of the visualizer |
| CSS3 | Dark theme styling, responsive grid design |
| JavaScript (ES6+) | Sorting algorithm logic, Canvas animation, real-time step tracking |
| HTML5 Canvas API | Real-time bar rendering using `requestAnimationFrame` |
| Git & GitHub | Version control and deployment |
| VS Code | Code editor / IDE |

---

## 📂 Project Structure

```
sorting-visualizer/
│
├── index.html      → Main page with all UI sections
├── style.css       → Dark theme, responsive layout
├── script.js       → All 6 algorithm implementations + animation engine
└── README.md       → Project documentation
```

---

## 🏃 How to Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/sorting-visualizer.git

# 2. Enter the project folder
cd sorting-visualizer

# 3. Open index.html in Chrome/Firefox/Edge — no server needed!
```

---

## 📖 How to Use

1. Choose **"All 6 Simultaneously"** or pick a single algorithm
2. Select **input distribution** (Random / Nearly Sorted / Reversed / Many Duplicates)
3. Set **array size** (10–100) and **speed** using the sliders
4. Click **Generate Array** to create a fresh array
5. Click **▶ Start Sorting** to begin the animation
6. Use **⏸ Pause** to freeze and study any moment
7. View **Performance Metrics** at the bottom — winner is highlighted 🏆
8. Check **Complexity Reference** table for time/space analysis

---

## 🎨 Bar Color Legend

| Color | Meaning |
|-------|---------|
| 🔵 Blue | Unsorted element |
| 🟠 Orange | Currently being compared |
| 🔴 Red | Being swapped |
| 🟢 Green | Confirmed in sorted position |
| 🟣 Purple | Pivot element (Quick Sort) |

---

## 🧪 Testing

### Black Box Testing
| Test Case | Input | Expected Output | Status |
|-----------|-------|----------------|--------|
| Sorting Algorithm Functionality | Click "Bubble Sort" after generating data | Bars animate and end sorted | ✅ Passed |
| Slider-Based Array Size Adjustment | Move slider from 50 to 100 | More bars appear | ✅ Passed |
| Edge Case – Empty Dataset | Size = 0 | No crash | ✅ Passed |

### White Box Testing
| Test Case | Method | Input | Status |
|-----------|--------|-------|--------|
| Bubble Sort Logic | bubbleSort() | [5,1,4,2,8] → [1,2,4,5,8] | ✅ Passed |
| Delay Adjustment | delay variable | Speed slider = 80 → delay = 20ms | ✅ Passed |
| Merge Sort Partitioning | mergeSteps() | Array size 8 | ✅ Passed |

---

## 🔮 Future Scope

- Add Tim Sort, Intro Sort, Radix Sort, Counting Sort
- Manual step-by-step mode (advance one step at a time)
- Synchronized code panel highlighting line-by-line execution
- Statistical averaging across multiple runs
- Mobile/cross-platform application
- Cloud storage for saving and sharing performance results

---

## 📄 References

1. Cormen, T.H. et al. — *Introduction to Algorithms* (3rd ed.), MIT Press, 2009
2. Knuth, D.E. — *The Art of Computer Programming, Vol. 3*, Addison-Wesley, 1998
3. GeeksforGeeks — Sorting Algorithms: https://www.geeksforgeeks.org/sorting-algorithms/
4. VisuAlgo — Sorting Visualizer: https://visualgo.net/en/sorting

---

## 📄 License

This project is developed for academic purposes only.  
© 2025–26 Ayush Prajapati — JECRC University, Jaipur
