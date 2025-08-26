var timer = 60;
var score = 0;
var timeInterval;

function increaseScore() {
    score += 5;
    document.querySelector("#scoreVal").textContent = score;
}

function decreaseScore() {
    score -= 10;
    document.querySelector("#scoreVal").textContent = score;
}

function getNewHit() {
    var hitNum = Math.floor(Math.random() * 10);
    document.querySelector("#hit").textContent = hitNum;
}

function runTimer() {
    timeInterval = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector("#timer").textContent = timer;
        } else {
            clearInterval(timeInterval);
            document.querySelector("#panel-btm").innerHTML = `<h1 id="game-over">Game Over 🎮</h1>
             <button id="playAgain">Play Again 🔄</button>`;
            // Add event for play again button
            document.querySelector("#playAgain").addEventListener("click", restartGame);
        }
    }, 1000);
}

function makeBubble() {
    var clutter = "";
    for (i = 1; i <= 140; i++) {
        var randomNum = Math.floor(Math.random() * 10);
        clutter += `    <div class="bubble">${randomNum}</div>`;
    }
    document.querySelector("#panel-btm").innerHTML = clutter;
}

function hitBubble() {
    // Add click event to all bubbles
    document.querySelectorAll(".bubble").forEach(bubble => {
        bubble.addEventListener("click", function () {
            let bubbleHitNum = Number(this.textContent);
            let targetNum = Number(document.querySelector("#hit").textContent);
            // alert("You clicked: " + this.textContent);
            if (bubbleHitNum == targetNum) {
                increaseScore();
                makeBubble();
                getNewHit();
                hitBubble();
            } else {
                showPopup("Wrong Bubble ❌ -10");
                decreaseScore();
                makeBubble();
                getNewHit();
                hitBubble();
            }

        });
    });
}

function restartGame() {
    // Reset values
    timer = 60;
    score = 0;
    document.querySelector("#timer").textContent = timer;
    document.querySelector("#scoreVal").textContent = score;

    // Restart
    getNewHit();
    makeBubble();
    hitBubble();
    runTimer();
}

function showPopup(message) {
    // Create popup element
    let popup = document.createElement("div");
    popup.className = "popup";
    popup.textContent = message;

    // Add popup to body
    document.body.appendChild(popup);

    // Remove after 1 second
    setTimeout(() => {
        popup.remove();
    }, 1000);
}


getNewHit();
runTimer();
makeBubble();
hitBubble();


