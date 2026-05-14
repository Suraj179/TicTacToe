let state = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
]

const difficulties = ['Noovice', 'Intermediate', 'Expert'];

let level = difficulties[1];
let human = "O";
let bot = "X";
let turn = human;

let humanScore = 0;
let botScore = 0;

let humanPic = "images/karma.png";
let humanWonPic = "images/karmaWon.png";

let botPic = "images/sonam.png";
let botWonPic = "images/sonanamWon.png";

const colorDark = "#31393c";
const colorOrange = "#f79824";

function start() {
    intiGame();
}

start();

function isWinner(x, state) {
    //check if the state is won by x. if won then return True with array of ids that lead to win.
    //x is "X" or "O"
    //state is 3 by 3 matrix containe either "X", "O", ""(empty)

    let ans = false;
    let ids = [];//this list will contain id of slot that enabled to win.
    if (state[0][0] == x && state[0][1] == x && state[0][2] == x) {
        ans = true;
        ids = ["00", "01", "02"];
    }
    else if (state[1][0] === x && state[1][1] === x && state[1][2] === x) {
        ans = true;
        ids = ["10", "11", "12"];
    }
    else if (state[2][0] === x && state[2][1] === x && state[2][2] === x) {
        ans = true;
        ids = ["20", "21", "22"];
    }
    else if (state[0][0] === x && state[1][0] === x && state[2][0] === x) {
        ans = true;
        ids = ["00", "10", "20"];
    }
    else if (state[0][1] === x && state[1][1] === x && state[2][1] === x) {
        ans = true;
        ids = ["01", "11", "21"];
    }
    else if (state[0][2] === x && state[1][2] === x && state[2][2] === x) {
        ids = ["02", "12", "22"];
        ans = true;
    }
    else if (state[0][0] === x && state[1][1] === x && state[2][2] === x) {
        ans = true;
        ids = ["00", "11", "22"];
    }
    else if (state[0][2] === x && state[1][1] === x && state[2][0] === x) {
        ans = true;
        ids = ["02", "11", "20"];
    }

    return [ans, ids];
}

function avialableSlot(currentState) {
    //return the list that contain id(string) of avialable slot
    ans = []
    for (let i = 0; i < currentState.length; i++) {
        for (let j = 0; j < state[0].length; j++) {
            if (currentState[i][j] == "") {
                let id = (i).toString() + (j).toString();
                ans.push(id);
            }
        }
    }
    return ans;
}

function nooviceMove() {
    //choose id randomly from avialable slots 
    let slots = avialableSlot(state);
    let index = Math.floor(Math.random() * (slots.length));
    return slots[index];
}

function intermediateMove() {
    let slots = avialableSlot(state);
    if (slots.length >= 7) {
        let index = Math.floor(Math.random() * (slots.length));
        return slots[index];
    } else {
        return expertMove();
    }
}

function expertMove() {
    //returns the id(string) that bot should click in their next move
    //if the currentState and nextState is same the it will return empty string. Id with empty string will be manages by calling function
    let currentState = state;
    let [score, nextState] = miniMax(bot, state);

    for (let i = 0; i < currentState.length; i++) {
        for (let j = 0; j < currentState[i].length; j++) {
            if (currentState[i][j] != nextState[i][j]) {
                let id = (i).toString() + (j).toString();
                return id;
            }
        }
    }
    return "";
}

function miniMax(Trun, currentState) {


    if (isWinner(human, currentState)[0]) {
        return [-1, currentState];
    }
    else if (isWinner(bot, currentState)[0]) {
        return [1, currentState];
    }
    else if (avialableSlot(currentState).length == 0) {
        return [0, currentState];
    }

    if (Trun === human) {
        let bestScore = 1000;
        let bestState = currentState;
        const states = nextState(currentState, human);
        states.forEach((state) => {
            const [score, nextState] = miniMax(bot, state);
            if (score < bestScore) {
                bestScore = score;
                bestState = state;
            }
        });
        return [bestScore, bestState];
    }
    else if (Trun === bot) {
        let bestScore = -1000;
        let bestState = currentState;
        const states = nextState(currentState, bot);
        states.forEach((state) => {
            const [score, nextState] = miniMax(human, state);
            if (score > bestScore) {
                bestScore = score;
                bestState = state;
            }
        });
        return [bestScore, bestState];
    }
}

function nextState(currentState, player) {
    //it return list of all possible state. returning data structure will be list containing 3 by 3 matrix
    const ans = []//should contain all next possible state
    const avialableSpace = avialableSlot(currentState);
    //available space is list containing id(string) of avialableSlot

    avialableSpace.forEach((id) => {
        let nextstate = currentState.map(row => row.slice());
        // const [r, c] = id.split(',').map(Number);
        const r = Number(id[0]);
        const c = Number(id[1]);
        nextstate[r][c] = player;
        ans.push(nextstate);
    })
    return ans;
}

function playButton(event) {
    event.preventDefault();

    const name = document.getElementById('name');
    if (name.value === '') {
        name.style.border = "2px solid red";
        name.placeholder = "please Enter your name...";
    }
    else {
        document.querySelector("#you .profile h2 ").textContent = name.value;
        human = document.querySelector("form select").value;
        bot = human === "O" ? "X" : "O";
        turn = human;

        document.getElementById("humanLogo").textContent = human;
        document.getElementById("botLogo").textContent = bot;

        console.log("human=", human, "   bot=", bot);
        document.querySelector(".overlay").classList.add('hidden');
    }

}

function intiGame() {

    const option = document.querySelectorAll("#symbol option");
    option[0].textContent = human;
    // option[0].value=human;
    // option[1].value=bot;
    option[1].textContent = bot;
    //Add event litsener to the button of from "play"
    document.querySelector("form button").addEventListener("click", (event) => playButton(event));

    /*Add event litsener to all the game state buttons*/
    const slot = document.querySelectorAll("td")
    slot.forEach(s => s.addEventListener("click", () => clickedBox(s.id)));
    document.getElementById("restart").addEventListener("click", () => restart());

    //draw botLogo and Human Logo respectively
    // document.getElementById("humanLogo").textContent=human;
    // document.getElementById("botLogo").textContent=bot;

    //Assign level values to select option
    const selectOption = document.querySelectorAll("#level option");
    for (let i = 0; i < selectOption.length; i++) {
        selectOption[i].value = difficulties[i];
    }
    //setup level
    const levelSelect = document.getElementById("level");
    level = levelSelect.value;
    levelSelect.addEventListener("change", () => changeLevel());

}

function changeLevel() {
    level = document.getElementById("level").value;
    // console.log("level=",level);
    if (level === difficulties[0]) {
        botPic = "images/sonam.png";
        botWonPic = "images/sonamWon.png";
    } else if (level === difficulties[1]) {
        botPic = "images/losel.png";
        botWonPic = "images/loselWon.png"
    } else if (level === difficulties[2]) {
        botPic = "images/suraj.png";
        botWonPic = "images/surajWon.png"
    }
    restart();
}
function restart() {
    //reset the state
    state = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ]

    //rechanging th e player pic to initial state
    document.querySelector("#you .profile img").src = humanPic;
    document.querySelector("#bot .profile img").src = botPic;
    turn = human;

    //reset the fontWeight that was made bold when game was either won by BOT or Human
    const td = document.querySelectorAll("td");
    td.forEach((box) => {
        box.style.fontWeight = "lighter";
        box.style.color = colorDark;

    })
    displayState();
}
function clickedBox(boxId) {
    //Dont allow reclick if box is already been clicked by other or obx is not empty

    if (document.getElementById(boxId).textContent !== "") {
        return
    }
    let r = Number(boxId[0]);
    let c = Number(boxId[1]);
    /*Identify the player's trun and update the game state accordingly. Then change the trun and then update the display */
    if (turn === human) {
        updateState(human, r, c);
        turn = bot;
        displayState();
        if (isWinner(human, state)[0]) {
            won();
        }
        else {

            botPlay();
        }
    }
    else if (turn === bot) {
        updateState(bot, r, c);
        turn = human;

        displayState();
        if (isWinner(bot, state)[0]) {
            lose();
        }
    }
    if (avialableSlot(state).length === 0) {
        gameOver();
    }
}

function gameOver() {
    //gameOver is condition when their is no avialable slot for both tha players.
    //if player has won and no avialable space are left then we should how game won condition.
    //if gave is over the non of the slots should further work
    // console.log("GameOver");
    const slot = document.querySelectorAll("td")
    slot.forEach(s => s.removeEventListener("click", () => clickedBox(s.id)));
}

function won() {
    //call this when player win the game. it will update the display and reset the game
    humanScore += 1;
    const score = document.querySelector("#you .scoreBoard p");
    if (humanScore > 0) {
        score.textContent = humanScore;
    }
    const img = document.querySelector("#you .profile img");
    img.src = "images/karmaWon.png";

    const ids = isWinner(human, state)[1];
    ids.forEach((e) => {
        document.getElementById(e).style.fontWeight = "bold";
        document.getElementById(e).style.color = colorOrange;

    })
    gameOver();
}

function lose() {
    // console.log("lose the game");
    botScore += 1;
    const score = document.querySelector("#bot .scoreBoard p");
    if (botScore > 0) {
        score.textContent = botScore;
    }
    // console.log(score);

    document.querySelector("#bot .profile img").src = botWonPic;

    const ids = isWinner(bot, state)[1];
    ids.forEach((e) => {
        document.getElementById(e).style.fontWeight = "bold";
        document.getElementById(e).style.color = colorOrange;
    })
    gameOver();
}


function botPlay() {
    //turn is bot
    //get boxid where bot wants to click
    let avialable = avialableSlot(state);
    if (avialable.length === 0) {
        gameOver();
        return;
    }

    //create delay for bots move for more realistic


    let id = "";
    //if level is expert then use bestMove()
    if (level === difficulties[2]) {
        id = expertMove();
    } else if (level === difficulties[0]) {
        id = nooviceMove();
    }
    else if (level === difficulties[1]) {
        id = intermediateMove();
    }

    if (id === "") {
        gameOver();
        return;
    }
    //pass boxid to clickedBox(boxid)
    clickedBox(id);
}

function updateState(player, x, y) {
    /*x,y are index of box and player is "O" or "X" */
    state[x][y] = player;
    // console.log("updateState");
}

function displayState() {
    // console.log("display State()");
    for (let i = 0; i < state.length; i++) {
        for (let j = 0; j < state[i].length; j++) {
            const boxId = i.toString() + j.toString();
            document.getElementById(boxId).textContent = state[i][j];
        }
    }
}
