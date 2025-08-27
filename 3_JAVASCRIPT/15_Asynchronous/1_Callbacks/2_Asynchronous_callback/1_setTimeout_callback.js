function Taskb() {
    console.log("Step b");
  }
  
  console.log("Task a")
  setTimeout(Taskb,3000);
  console.log("Task c")
  
  //Execution Flow in JavaScript
  /*
  1. Synchronous code in the "Call Stack" executes first.
  2. Tasks in the "Microtask Queue" (Promises, async/await, process.nextTick) execute next.
  3. Tasks from the "Callback Queue" (setTimeout, setInterval, event listeners) execute after Microtasks.
  4. The "Event Loop" is responsible for moving pending tasks from the "Microtask Queue" or "Callback Queue" to the "Call Stack" for execution.
  https://www.jsv9000.app/
  */