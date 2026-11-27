import { Work1 } from "../modules/module1.js";
import { Work2 } from "../modules/module2.js";

const work1Button = document.getElementById("work1Button");
const work2Button = document.getElementById("work2Button");
const result = document.getElementById("result");

work1Button.addEventListener("click", () => {
    const work = new Work1(result);
    work.start();
});

work2Button.addEventListener("click", () => {
    const work = new Work2(result);
    work.start();
});