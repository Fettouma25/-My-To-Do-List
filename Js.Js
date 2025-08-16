

const input = document.querySelector("input");
const button = document.querySelector("button");
const ul = document.querySelector("ul");


 button.addEventListener("click",function(){

  if(input.value!==" "){

     const li=document.createElement("li");
    const div=document.createElement("div");
     div.textContent=input.value;
      const button1 = document.createElement("button");
    button1.classList.add("deleteButton");
    button1.textContent = "🗑️";
     li.append(div);
      li.appendChild(button1);
     ul.append(li);
      button1.addEventListener("click", function () {
       div.classList.toggle("completed");
        
    });
  }
  
  input.value = "";
 });