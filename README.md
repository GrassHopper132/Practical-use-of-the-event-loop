# Practical-use-of-the-event-loop
# ALAB 308A.1.1: Practical Use of the Event Loop

## Overview
This repository contains the completed code for the "Practical Use of the Event Loop" assignment. The project explores core JavaScript engine mechanics, including call stack memory limits, recursive optimization, and event loop manipulation for asynchronous browser rendering.

## Project Objectives
The script is divided into three practical implementations:
1. **Stack Overflow:** Recursively pushing function calls to the execution context stack to mathematically measure the maximum call stack size of the current JavaScript environment.
2. **Trampolines:** Implementing a trampoline function to safely execute heavily nested recursive logic (deep array flattening) by wrapping calls in thunks, effectively bypassing maximum call stack limits by transferring the memory load to the heap.
3. **Deferred Execution:** Utilizing `setTimeout(..., 0)` to defer CPU-intensive calculations (finding prime numbers up to 10,000) to the macro-task queue. This prevents main-thread blocking and yields execution back to the browser's render engine, allowing the UI to update progressively.

## Files Included
* `index.html` - The structural entry point containing the UI container for the prime number calculation.
* `index.js` - The main script containing the logic for all three parts of the assignment.

## How to Run
**Important:** Because Part 3 interacts directly with the browser's Document Object Model (DOM), this project *cannot* be executed in a server-side environment like Node.js (running `node index.js` will result in a `ReferenceError: document is not defined`).

To run the project properly:
1. Clone this repository to your local machine.
2. Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, etc.).
3. Watch the webpage progressively render the calculated prime numbers.
4. Right-click the page, select **Inspect**, and navigate to the **Console** tab to view the results of Part 1 (Stack Overflow limits) and Part 2 (Trampolined Array Flattening).

## Critical Analysis & Real-World Application
While this lab successfully demonstrates the mechanics of the JavaScript engine, it is important to acknowledge the unspoken truths regarding how these patterns are handled in modern production environments:
* **Handling Stack Overflows:** Wrapping recursive functions in `try/catch` blocks is an anti-pattern. If a program exceeds the stack size, the underlying algorithm is flawed (e.g., missing base case, dataset too large). The solution is to refactor to iterative loops, not suppress the fatal error.
* **Trampolining:** While an elegant computer science concept, trampolining trades stack space for heap space by constantly allocating closures. For massive datasets, this causes garbage collection pauses or heap crashes. Furthermore, native C++ engine methods like `Array.prototype.flat(Infinity)` have made custom deep-flattening functions largely obsolete.
* **The Event Loop vs. The UI:** Deferring 10,000 steps via `setTimeout` artificially bottlenecks the calculation because HTML5 specifications enforce a minimum 4ms delay for nested timeouts. In a real-world scenario, heavy CPU tasks should never remain on the main thread; they should be offloaded to **Web Workers**, which run on separate CPU cores and communicate with the UI thread without blocking rendering.

## Author
**Carlos Rhymer**
Software Engineer
