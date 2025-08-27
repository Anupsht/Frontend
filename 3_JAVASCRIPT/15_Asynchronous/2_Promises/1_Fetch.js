console.log("Task a");


fetch("https://dummyjson.com/quotes/random")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    console.log(data);
  })
  .catch(function (error) {
    console.error("error", error);
  })
  .finally(function () {
    console.log("Task b");
  });

console.log("Task c");
