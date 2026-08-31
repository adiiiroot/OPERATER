document.addEventListener("DOMContentLoaded",()=>{
    const todoinput=document.getElementById("todo");
    const addtask=document.getElementById("addtask");
    const todolist=document.getElementById("todo-list");

	let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

	tasks.forEach((task)=>rendertask(task));

	addtask.addEventListener("click",function(){
		const newTask=todoinput.value.trim();
		if(newTask === "") return;

		const taskItem={
			id:Date.now(),
			text:newTask,
			completed:false
		};

		tasks.push(taskItem);
		rendertask(taskItem);
		savetask();
		todoinput.value="";
	});

	function rendertask(task){ 

    const li=document.createElement("li");
    li.setAttribute("data-id",task.id);
    li.innerHTML=`
    <span>${task.text}</span>
    <button class="delete">Delete</button>
    `;
    if(task.completed) li.classList.add("completed");

    li.addEventListener("click",function(e){
        if(e.target.tagName==="BUTTON") return;
        task.completed=!task.completed;
        li.classList.toggle("completed");

        savetask();
    });   
    li.querySelector("button").addEventListener('click',(e)=>{
      e.stopPropagation();
      tasks=tasks.filter((item)=>item.id !== task.id);
        li.remove();
        savetask();
    });


    todolist.appendChild(li);


  

  }


  function savetask(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
  }





});