let userscore =0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score"); 
const compscorepara=document.querySelector("#comp-score"); 
const gamecompchoice =()=>{
    const options=["rock" , "paper","scissor" ];
     const ranidx=Math.floor(Math.random()*3);  //computer random value leta h floor decimal hatata h or math random 0 ki vaue deta h
        return options[ranidx];

    };

    const drawgame =()=>{
        console.log("game is drawn");
        msg.innerText =`Game is drawn`;
          msg.style.backgroundColor ="pink";
    }
    const showwinner =(userwin , userchoice , compchoice)=>{
        if(userwin){
            userscore++;
      userscorepara.innerText=userscore;
        msg.innerText=`Win , your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor ="green";
        }
        else{
        compscore++;
          compscorepara.innerText=compscore;
msg.innerText=` Losse , your ${compchoice} beats ${userchoice}`;
msg.style.backgroundColor ="red";
        }
    }

const playgame=(userchoice)=>{
console.log("user choice=  " , userchoice);
    const compchoice= gamecompchoice();
     console.log("computer -choice =  " ,compchoice);

     if(userchoice === compchoice){
        drawgame();
     }else{
        let userwin =true;
        if(userchoice === "rock"){
            // scissor , paper
             userwin= compchoice ==="scissor"?true:false;
        }
        else if(userchoice==="paper"){
            // scissor , rock
             userwin=compchoice==="rock"?true:false;        }
            else{
                userwin=compchoice==="paper"?false:true;
            }
        
     
     showwinner(userwin , userchoice , compchoice);
}};

choices.forEach((choice) => {
    choice.addEventListener("click" ,()=> {
        const userchoice=choice.getAttribute("id");
    
    playgame(userchoice);
    });

});