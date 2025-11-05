let userSeq =[];
let gameSeq = [];
let started=false;
let level=0;

let h3 = document.querySelector("h3");

let btns=["yellow","red","blue","green"];
document.addEventListener('keydown',function(){
    if(started==false){
        console.log("game is started");
        started=true;

        levelUp();
    }
})
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function levelUp(){
    userSeq=[];
    level++;
    h3.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`); 
    // console.log(randIdx);
    // console.log(randColor);   

    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }
    else{
        h3.innerHTML = `Game Over! You score was <b>${level}</b><br> Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        reset();
    }
}
function btnPressed(){
    let btn = this;
    userFlash(this);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPressed);
}

function reset(){
    started=false;
    level=0;
    userSeq=[];
    gameSeq=[];
}