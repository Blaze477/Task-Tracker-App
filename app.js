// let myTask = document.createElement("button")
let inputElement = document.querySelector(".taskInput");
let submitBtn = document.querySelector(".submitBtn");
let taskList = document.querySelector(".taskList");
submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
 
    if(inputElement.value === ""){
        alert("You have not entered a task");
        return;
    }

let task = inputElement.value;
let li = document.createElement("li");
let editBtn = document.createElement("button");
editBtn.className = "edit"
let deleteBtn = document.createElement("button");
deleteBtn.className = "delete"

editBtn.textContent = "Edit task";
deleteBtn.textContent = "Delete task";

li.textContent= task;
li.appendChild(editBtn);
li.appendChild(deleteBtn);
taskList.appendChild(li); 

deleteBtn.addEventListener("click", ()=> {
taskList.removeChild(li);
});


editBtn.addEventListener("click",() =>{
   li.textContent = "" //it removes the li element.
let inputElement = document.createElement("input"); //it creates a new input element
inputElement.className = "input"
inputElement.placeholder = "Update your task"; //added a placeholder to the input element
li.appendChild(inputElement); //appended the input element to the li element.
let saveBtn = document.createElement("button"); // created a save button element
saveBtn.className = "save"
saveBtn.textContent = "save"; //added a textcontent to the save button
li.appendChild(saveBtn); //appended the save button to the li element.

saveBtn.addEventListener("click", ()=> {
 if (inputElement.value === ""){ /* 
    brought in the if conditional statement whereby the input element value is empty then the system alerts to me.
    */
    alert("you have not entered a task")
    return; //no more execution to takes place
 };
li.textContent = inputElement.value; //added the input value to the text content of the li 
li.appendChild(editBtn); //appended the editBtn to the li element 
li.appendChild(deleteBtn); //appended the deleteBtn to the li element
});

});
});
