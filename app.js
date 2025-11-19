let heading=document.querySelector('h2');


let gameSeq=[];
let userSeq=[];
let btns=['red','yellow','green','purple'];


let gameStart=false;
let level=0;

document.addEventListener('keypress',function(){
    if(gameStart==false){
        console.log('game started');
        gameStart=true;
    }

    levelUp();
})

function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
},250)
}

function userFlash(btn){
    btn.classList.add('userFlash');
    setTimeout(function(){
        btn.classList.remove('userFlash');
},250)
}


function levelUp(){
    userSeq=[];
    level++;
    heading.innerText=`Level ${level}`;


    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}

function checkAns(idx){

    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        heading.innerHTML=`Game over ! Your score was ${level} <br>Press any key to start again`;
        document.querySelector('body').style.backgroundColor='red';
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor='white';
        },150);
        gameReset();
    }
}


function gameReset(){
    gameStart=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}


function btnPress(){
    let btn=this;
    userFlash(btn);
    let userColor=btn.getAttribute('id')
    userSeq.push(userColor);

    console.log(userColor);

    checkAns(userSeq.length-1);
}

let allBtn=document.querySelectorAll('.btn');

for(btn of allBtn){
    btn.addEventListener('click',btnPress);
}

