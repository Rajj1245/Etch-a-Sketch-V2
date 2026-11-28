const container = document.querySelector("#container");

const resetbtn = document.querySelector("#btn");

resetbtn.addEventListener("click", () => {
  const inp = prompt("enter the size of the grid");

  const siz = parseInt(inp);

  if (siz > 0 && siz <= 100) {
    container.innerHTML = "";
    CreateGrid(siz);
  } else if (inp !== null) {
    alert("enter a valid number between 1 and 100");
  }
});

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  const values = [];
  values.push(r, g, b);

  return values;
}

function changeBgColor(ele) {
  const [r, g, b] = getRandomColor();
  ele.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function CreateGrid(size) {
  const totalSquares = size * size;

  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div");

    square.classList.add("grid-square");

    square.style.width = `${100 / size}%`;
    square.style.height = `${100 / size}%`;

    container.appendChild(square);

    square.addEventListener("mouseover", () => changeBgColor(square));
  }
}
