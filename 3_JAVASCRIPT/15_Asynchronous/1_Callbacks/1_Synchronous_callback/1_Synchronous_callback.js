function myTimeout(callback, n) {
    let d = Date.now(); 
    console.log(d)
    while (true) {
      let now = Date.now();
      let time = now - d;
      if (time == n) {
        break;
      }
    }
    callback();
  }
  
  function fxnTask() {
    console.log("Task b");
  }
  
  console.log("Task a");
  
  myTimeout(fxnTask, 3000);
  
  console.log("Task c");