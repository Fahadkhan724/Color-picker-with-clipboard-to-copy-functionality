let saveColor = localStorage.getItem("color");
if (saveColor) {
  document.body.style.backgroundColor = saveColor;
}
let btn = document.getElementById("btn");
let msg = document.getElementById("msg");
let save = "";
btn.addEventListener("click", function () {
  let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
  msg.innerText = randomColor;
  localStorage.setItem("color", randomColor);
  localStorage.setItem("msg", msg);
  save = randomColor;
});

let copy = document.getElementById("copy");
copy.addEventListener("click", function () {
  navigator.clipboard.writeText(save);
  msg.innerHTML = `copied ${save}`;
});
