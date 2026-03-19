const screen = document.querySelector(".screen");
const btnContainer = document.querySelector(".btn-container");

const btnsArr = [
  "C",
  "B",
  "",
  "",
  7,
  8,
  9,
  "-",
  4,
  5,
  6,
  "+",
  1,
  2,
  3,
  "*",
  0,
  ".",
  "/",
  "=",
];

let val1, operator, val2;

btnsArr.forEach((btn) => {
  renderBtn(btn);
});

btnContainer.addEventListener("click", operate);

function renderBtn(item) {
  const el = document.createElement("div");
  el.classList.add("btn");
  if (item === "C" || item === "B") {
    el.classList.add("special");
  } else if (item === "*" || item == "/" || item == "+" || item == "-") {
    el.classList.add("operator");
  } else if (
    item == 1 ||
    item == 2 ||
    item == 3 ||
    item == 4 ||
    item == 5 ||
    item == 6 ||
    item == 7 ||
    item == 8 ||
    item == 9 ||
    item === 0
  ) {
    el.classList.add("number");
  } else if (item == ".") {
    el.classList.add("dot");
  }
  el.textContent = item;
  btnContainer.appendChild(el);
}

function operate(e) {
  const target = e.target;
  const targetValue = target.textContent;
  if (!target.classList.contains("btn") || !targetValue) return;

  if (targetValue == "C") cleanScreen();
  if (targetValue == "B") removeOneCharacter();

  // Первое значение
  if (target.classList.contains("number") && !operator) {
    screen.textContent += targetValue;
    val1 = screen.textContent;
    console.log({ val1 });
  }
  // оператор после первого значения
  if (val1 && !val2 && target.classList.contains("operator")) {
    operator = targetValue;
    val1 = screen.textContent;
    console.log({ operator });
  }
  // второе значение
  if (operator && target.classList.contains("number")) {
    if (val2) {
      screen.textContent += targetValue;
      val2 = screen.textContent;
    }
    if (!val2) {
      screen.textContent = targetValue;
      val2 = screen.textContent;
    }
    console.log({ val2 });
  }
  // оператор после второго значения
  if (target.classList.contains("operator") && val2) {
    val1 = calculate(val1, operator, val2);
    val2 = null;
    operator = targetValue;
    screen.textContent = val1;
    console.table({ val1, operator, val2 });
  }
  // Знак равно
  if (val1 && operator && val2 && targetValue == "=") {
    val1 = calculate(val1, operator, val2);
    val2 = null;
    operator = null;
    screen.textContent = val1;
    console.table({ val1, operator, val2 });
  }
  // точка
  if (!(screen.textContent.includes(".")) && target.classList.contains("dot") ) {
    screen.textContent += targetValue;
  }
}

function calculate(a, b, c) {
  switch (b) {
    case "+":
      return add(a, c);
    case "-":
      return substraction(a, c);
    case "*":
      return mul(a, c);
    case "/":
      return division(a, c);
  }
}

function cleanScreen() {
  screen.textContent = "";
  val1 = null;
  operator = null;
  val2 = null;
}

function removeOneCharacter() {
  screen.textContent = screen.textContent.slice(0, -1);
}
function add(val1, val2) {
  return +val1 + +val2;
}

function mul(val1, val2) {
  return (val1 * val2).toFixed(2);
}

function division(val1, val2) {
  return (val1 / val2).toFixed(2);
}

function substraction(val1, val2) {
  return val1 - val2;
}
