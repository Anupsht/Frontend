async function fetchData() {
    try {
      let response = await fetch("https://dummyjson.com/quotes?limit=0&skip=0");
      let data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("error", error);
    } finally{
      console.log("Task b")
    }
  }
  
  console.log("Task a")
  fetchData();
  console.log("Task c")