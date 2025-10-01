const button = document.querySelector(".adBtn");
const taskInput =document.querySelector(".taskInput");
const taskList =document.querySelector(".taskList");
const dateNow = document.querySelector(".textDate")

////// counter per contare le task

const number=document.querySelector(".number");

let taskCount=0;

const updateCounter=()=>{
  taskCount=document.querySelectorAll("li:not(.completed)").length;
   number.textContent=taskCount;
}

////////////////

button.addEventListener("click",()=>{
   const text = taskInput.value.trim();
   if(text==="") return;
   
   const li=document.createElement("li");
   li.textContent=text;
   
   
   // taglia come completata la task 
    li.addEventListener("click",()=>{
li.classList.toggle("completed");
      })

   //creo il bottone per rimuovere
   const deleteBtn =document.createElement("button");
   deleteBtn.textContent= "X";
  
   //rimuovo il li al click della x
   deleteBtn.addEventListener("click",(e)=>{
      e.stopPropagation();
      li.remove();
      updateCounter();
     
   })
      //inserisco il bottone dentro il li
      li.appendChild(deleteBtn);
      
      //aggiungo li alla lista
      taskList.appendChild(li);

      //pulisco l'input
      taskInput.value="";

updateCounter();
     
});

const newDate=()=>{

   let date = new Date();
   
   return date.toLocaleDateString("it-IT");

};
dateNow.textContent=newDate();