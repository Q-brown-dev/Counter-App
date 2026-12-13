
const sub = document.getElementById("sub");
const add = document.getElementById("add");
const reset = document.getElementById("reset");
const displayElement = document.getElementById("display");

let display = 0;

add.addEventListener("click", () => {
    display++;
    displayElement.textContent = display;
});

sub.addEventListener("click", () => {
    display--;
    displayElement.textContent = display;
});

reset.addEventListener("click", () => {
    display = 0;
    displayElement.textContent = display;
});
