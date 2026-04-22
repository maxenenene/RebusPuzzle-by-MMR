let startTime = Date.now();
let roundStartTime = Date.now();
let roundTimes = [];
let currentLevel = 0;

function savePlayerInfo(){
    const nameInput = document.getElementById('username').value;

    if (nameInput.trim()===""){
        alert("I said, PLEASE ENTER A USERNAME");
        return false;
    }

    if (/\s/.test(nameInput)){
        alert("Username invalid!");
        return false;
    }

    localStorage.setItem('username', nameInput);
    window.location.href = "game.html";
    return true;
};

const puzzles = [
    {src: "Misunderstood.jpg", answer: "misunderstood"},
    {src: "AreYouInTrouble.jpg", answer: "are you in trouble"},
    {src: "Breadwinner.jpg", answer: "breadwinner"},
    {src: "ForgiveAndForget.jpg", answer: "forgive and forget"},
    {src: "toInfinityAndBeyond.jpg", answer: "to infinity and beyond"}
];





function checkAnswer() {
    const userAnswer = document.getElementById('userAnswer').value.trim().toLowerCase();
    const displayImg = document.getElementById("rebusPuzzle");
    const comments = document.getElementById('comments');
    const inputAnswer = document.getElementById('userAnswer');
    const origButton = document.querySelector(".input-content button");
    const showCredits = document.getElementById("credits-scene");



if (userAnswer === puzzles[currentLevel].answer){

    currentLevel++;

  if (currentLevel < puzzles.length){
    displayImg.src = puzzles[currentLevel].src;
    inputAnswer.value = "";
    comments.textContent = "Correct! ദ്ദി ˉ͈̀꒳ˉ͈́ )";
  }else{
    const endTime = Date.now();
    const finalTotalTime = ((endTime - startTime)/1000).toFixed(2);
    const username = localStorage.getItem('username');
    comments.textContent = `Greetings and salutations, ${username}! Good job, you finished the whole thing in ${finalTotalTime}s!`;
    displayImg.style.display = "none";
    inputAnswer.style.display = "none";
    origButton.style.display = "none";

    saveScore(username, finalTotalTime);

    const creditButton = document.createElement("button");

    creditButton.textContent = "Show Credits";

    creditButton.onclick = function(){
        comments.style.display = "none";
        creditButton.style.display = "none";
        showCredits.style.display = "block";
        displayRoundBreakdown();


    };
  document.body.appendChild(creditButton);
}

} else {
    comments.textContent = "Oh..Please enter another answer..༼;´༎ຶ ۝ ༎ຶ༽";
    comments.className="incorrect";
}

}

function displayRoundBreakdown(){
    const creditScene = document.getElementById('credit-scene');
    const divStatsCreds = document.createElement('div');

    divStatsCreds.style.marginTop = "30px";
    divStatsCreds.style.padding = "15px";
    divStatsCreds.style.background = "rgb(36, 50, 84)";
    divStatsCreds.style.borderRadius = "10px";

    let html = "<h2>Speed Time:</h2><ul style='list-style:none: padding:0; '>";
    roundTimes.forEach((time, index) => {

        html += `<li style='margin: 10px 0;'><strong>Puzzle ${index + 1}:</ strong> ${time} seconds</1i>`;
    });
    html += "</ul>";

    divStatsCreds.innerHTML = html;
    creditScene.appendChild(divStatsCreds);
}

function saveScore(name, time){
    let leaderboard = JSON.parse(localStorage.getItem('rebusLeaderboard')) || [];
    leaderboard.push({ name: name, time: parseFloat(time)});
    leaderboard.sort((a, b) => a.time - b.time);
    leaderboard = leaderboard.slice(0, 3);

    localStorage.setItem('rebusLeaderboard', JSON.stringify(leaderboard));
    displayLeaderboard();

}

function displayLeaderboard(){
    const leaderboard = JSON.parse(localStorage.getItem('rebusLeaderboard')) || [];
    const tbody = document.querySelector('#leaderboard tbody');

    if(!tbody)return;
    tbody.innerHTML = "";

    leaderboard.forEach((entry, index) =>{
        const row = `<tr><td>${index + 1}.${entry.name}</td><td>${entry.time}s</td></tr>`;
        tbody.innerHTML += row;
    });
    }
window.onload = displayLeaderboard;