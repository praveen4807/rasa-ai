function toggleMenu(){
  const nav=document.querySelector(".navbar nav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

/* CHAT */
function openChat(){
  document.getElementById("chatBox").style.display="flex";
}

function closeChat(){
  document.getElementById("chatBox").style.display="none";
}

function sendMessage(){
  let input=document.getElementById("userInput");
  let msg=input.value.trim();

  if(msg==="") return;

  addMessage(msg,"user");

  input.value="";

  setTimeout(()=>{
    addMessage("This is a demo AI response.","bot");
  },800);
}

function addMessage(text,type){
  let box=document.getElementById("chatBody");
  let div=document.createElement("div");

  div.className=type;
  div.innerText=text;

  box.appendChild(div);
  box.scrollTop=box.scrollHeight;
}