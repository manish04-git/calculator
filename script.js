var nums = document.querySelectorAll("#keyboard>div");
var bag = document.querySelector("#display");

for (var i = 0; i < nums.length; i++) {
  nums[i].addEventListener("click", myFunction);
}
function myFunction() {
  var targetNumber = event.target.innerText;
  console.log("hello");

  switch (targetNumber) {
    case "C":
      bag.innerText = "";
      break;
    case "=":
      bag.innerText = eval(bag.innerText);
      break;
    default:
      bag.innerText += targetNumber;
  }
}
