let boxes = document.querySelectorAll(".boxes");
let resetbtn = document.querySelector("#Reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg");
let msg = document.querySelector("#win");

let turn = true; // playerX ,playerO

const winPattern = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [2, 5, 8], [0, 4, 8], [1, 4, 7], [2, 4, 6]];

const resetGame = () => {
    turn = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((boxes) => {
    boxes.addEventListener("click", () => {
        if (turn) {
            //playerO
            boxes.innerText = "O";
            turn = false;

        } else {
            //player X
            boxes.innerText = "X";
            turn = true;
        }
        boxes.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner");
                showWinner(pos1val);
            }
        }
    }
};

newGamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
