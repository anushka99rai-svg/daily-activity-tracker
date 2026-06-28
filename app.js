const yes=document.querySelector(".yes_ans");
const checkbox=document.querySelector(".checkbox");
const body=document.querySelector(".main_body");
const no=document.querySelector(".no_ans");
const msg_body=document.querySelector(".msg_body");
const icon=document.querySelector(".msg_icon");
const question=document.querySelector(".question");
icon.addEventListener("click",()=>{
    msg_body.style.display="none";
    body.style.display="flex";
})
no.addEventListener("click",()=>{
    checkbox.style.display="none";
    no.style.display="none"
    yes.style.display="none";
    question.innerText="You can do better. Keep pushing your limits 💪.";
})
yes.addEventListener("click",()=>{
    checkbox.style.display="none";
    no.style.display="none";
    yes.style.display="none";
    question.innerText="I knew that you could.\n So proud of you. \nWell done 🙌";
})