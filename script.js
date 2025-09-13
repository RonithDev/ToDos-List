const textfield = document.getElementById("ToDos");
const addButton = document.getElementById("Add");
const div=document.querySelector(".TaskList");
let completed_task=0;
addButton.addEventListener("click", () => {
    let value = textfield.value ;
    if(textfield.value === ""){alert("Text field is required!");}
    else
    {
        let ele = document.createElement("li");

// text span
        let span = document.createElement("span");
        span.innerText = value;
        span.classList.add("task-text");

// buttons container
        let actions = document.createElement("span");
        actions.classList.add("actions");

// complete button
        let completeBtn = document.createElement("button");
        completeBtn.innerText = "✔";
        completeBtn.classList.add("complete-btn");
        completeBtn.addEventListener("click", () => {
            ele.classList.toggle("completed");
        });

// delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "X";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", () => {
            ele.remove();
        });

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        ele.appendChild(span);
        ele.appendChild(actions);
        div.appendChild(ele);

        textfield.value = "";
    }
})