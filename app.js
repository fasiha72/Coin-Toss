function tossCoin() {
    let para = document.getElementById("result");
    let tossResult = Math.random() < 0.3 ? "Heads" : "Tails";
    para.textContent = "Result: " + tossResult;
}