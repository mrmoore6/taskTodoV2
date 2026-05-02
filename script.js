const enterBtn = document.getElementById("enterBtn");
const taskInput = document.getElementById("task");
const list = document.getElementById("list");
const counter = document.getElementById("counter");
const filterBtns = document.querySelectorAll(".filterBtn");

function updateCounter(){
    const count = list.querySelectorAll("li").length;
    counter.textContent = count + (count === 1 ? " task" : " tasks") + " remaining";
}
    

enterBtn.addEventListener("click", function(){
    if(taskInput.value !== ""){
        const time = document.createElement("span");
        const task = document.createElement("li");
        const deleteBtn = document.createElement("button");
        const checkBox = document.createElement("input");
        const taskText = document.createElement("span");
        
        deleteBtn.textContent = "X";
        time.textContent = new Date().toLocaleTimeString();
        taskText.textContent = taskInput.value;
        checkBox.type = "checkbox";

        
        
        checkBox.addEventListener("change", function(){
            if(checkBox.checked){
                taskText.style.textDecoration = "line-through";
            }
            else {
                taskText.style.textDecoration = "none";
            }
        });

        deleteBtn.addEventListener("click", function(){
            task.classList.add("fade-out");
            setTimeout(function(){
             task.remove();
             updateCounter();
            }, 750);
        });

       

        task.appendChild(taskText);
        task.appendChild(checkBox);
        task.appendChild(time);
        task.appendChild(deleteBtn);
        list.appendChild(task);
        updateCounter();

        taskInput.value = "";
       

       

    }
});

     taskInput.addEventListener("keydown", function(){
            if(event.key == "Enter"){
                enterBtn.click();
            }
        });

        filterBtns.forEach(function(button){
            button.addEventListener("click", function(){
                filterBtns.forEach(function(btn){
                    btn.classList.remove("active")
                });
                button.classList.add("active")

                const filter = button.dataset.filter;
                const tasks = list.querySelectorAll("li");
                
                tasks.forEach(function(task){
                    if(filter == "all"){
                        task.style.display = "flex";
                    } else if(filter == "active") {
                        const checked = task.querySelector("input").checked;
                        task.style.display = checked ? "none" : "flex";
                    } else if(filter == "completed"){
                        const checked = task.querySelector("input").checked;
                        task.style.display = checked ? "flex" : "none";
                    }
                });
            });
        });
        


    
