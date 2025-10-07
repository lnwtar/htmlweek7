window.onload = pageLoad;

function pageLoad() {
    document.getElementById("start").onclick = startGame;
}

function startGame() {
    alert("Ready");
    addBox();
    timeStart();
}

function timeStart() {
    const TIMER_TICK = 1000;
    const min = 0.5; // 0.5 minute
    let second = min * 60;
    const clokDisplay = document.getElementById('clock');
    const timer = setInterval(timeCount, TIMER_TICK);

    function timeCount() {
        const allbox = document.querySelectorAll("#layer div");

        // ถ้ากล่องหมดก่อนเวลา => ชนะ
        if (allbox.length === 0) {
            clearInterval(timer);
            alert("You Win!");
            clearScreen();
            return;
        }

        // ถ้าเวลาหมดแต่ยังมีกล่องอยู่ => แพ้
        if (second <= 0) {
            clearInterval(timer);
            alert("Game Over");
            clearScreen();
            return;
        }

        clokDisplay.innerHTML = second;
        second--;
    }
}

function addBox() {
    const nummbox = document.getElementById("numbox").value;
    const gameLayer = document.getElementById("layer");
    const colorDrop = document.getElementById("color").value; 

    // ล้างของเก่าก่อน
    gameLayer.innerHTML = "";

    for (let i = 0; i < nummbox; i++) {
        const tempbox = document.createElement("div");
        tempbox.className = "square " + colorDrop;
        tempbox.id = "box" + i;
        tempbox.style.left = Math.random() * (500 - 25) + "px";
        tempbox.style.top = Math.random() * (500 - 25) + "px";
        gameLayer.appendChild(tempbox);
        bindBox(tempbox);
    }
}

function bindBox(box) {
    box.onclick = function () {
        box.parentNode.removeChild(box);
    };
}

function clearScreen() {
    document.getElementById("layer").innerHTML = "";
    document.getElementById("clock").innerHTML = "0";
}




