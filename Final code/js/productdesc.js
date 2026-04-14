let counter = 1;

function increment() {
  counter++;
}

function decrement() {
  counter--;
}

function get() {
  return counter;
}

const inc = document.getElementById("increment");
const input = document.getElementById("input");
const dec = document.getElementById("decrement");

inc.addEventListener("click", () => {
  increment();
  input.value = get();
});

dec.addEventListener("click", () => {
  if (input.value === 1 ) {
    console.log("iHI");
    input.value = 1;
  }
  if (input.value >=2 ) {
    decrement();
    input.value = get();
  }
  
});

