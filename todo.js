const tasks = document.getElementById("tasks");
const input = document.getElementById("input");
const btn = document.getElementById("btn");
let x = 0;
btn.addEventListener("click",(e)=>{
    if(input.value === ""){
        return;
    }

    const value = input.value;
  
    tasks.innerHTML+=`<section class='task1'><div class='task'>${++x}.${value}</div><span class = "Edit">Edit</span><span class = "remove">Remove</span></section>`
   input.value = "";
});

tasks.addEventListener("click",(e)=>{
    console.log(e.target);
        if(e.target.classList.contains("remove")){
            e.target.parentElement.remove();
        }else if(e.target.classList.contains("Edit")){
            let text = e.target.parentElement.querySelector("div");
            let newtext = prompt("Edit your task:",text.textContent);
            if(newtext){
                text.textContent = newtext;
            }
           
        }

});



