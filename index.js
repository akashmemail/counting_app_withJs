let count = 0;
let count_display = document.getElementById("zero");

function decrement() {
  count--;
  console.log(count);
  count_display.innerText = count;
}
function increment() {
  count++;
  console.log(count);
  count_display.innerText = count;
}
function reset() {
  count = 0;
  console.log(count);
  count_display.innerText = count;
}

let counts = 3;
let count_three = document.getElementById("three");

function decrement1() {
  counts--;
  console.log(counts);
  count_three.innerText = counts;
}
function increment1() {
  counts++;
  console.log(counts);
  count_three.innerText = counts;
}
function reset1() {
  counts = 3;
  console.log(counts);
  count_three.innerText = counts;
}

let countSix = 6;
let count_six = document.getElementById("six");

function increment2() {
  countSix++;
  count_six.innerText = countSix;
}

function decrement2() {
  countSix--;
  count_six.innerText = countSix;
}

function reset2() {
  countSix = 6;
  count_six.innerText = countSix;
}
