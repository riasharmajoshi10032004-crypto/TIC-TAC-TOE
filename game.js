let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newbtn=document.querySelector("#newbtn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
 let turn0=true;
 let count=0;

 const winPatterns=[                         
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
 ];
 const resetgame=()=>{
    let turn0=true;
    enableboxes();
    msgcontainer.classList.add("hide");


 };
 const gamedraw=()=>{
    msg.innerText="Game was draw";
    msgcontainer.classList.remove("hide");
    disableboxes();

 };

 boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="0";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        count++;

       let iswinner= checkwinner();
       if(count===9&& !iswinner){
        gamedraw();
       }
        

    });

 });
 const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
 };
  const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
 };
 const showwinner=(winner)=>{
    msg.innerText=`Congratulations! Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();

 };

 const checkwinner=()=>{
    for(let pattern of winPatterns){
        let pos1= boxes[pattern[0]].innerText;
        let pos2= boxes[pattern[1]].innerText;
        let pos3= boxes[pattern[2]].innerText;

        if(pos1!=""&&pos2!=""&&pos3!=""){
            if(pos1==pos2&&pos2==pos3){
                console.log("winner",pos1);

                showwinner(pos1);
                return true;
            }
        }
    }

 };
 newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);