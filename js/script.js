//temporary storage
let todos= [];


function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    console.log("Input:", todoInput.value);
    console.log("Date:", todoDate.value);

    //validation
    if(todoInput.value === '' || todoDate.value === ''){
        alert("Please fill in the both fields.");
    } else {
        //add Todo item the list
        todos.push({ text: todoInput.value, date: todoDate.value,});
        todoInput.value= '';
        todoDate.value= '';

        renderTodos();  
    }
}

//function to render todo items to the DOM
function renderTodos () {
    const todoList= document.getElementById('todo-list');

    // clear existing list
    todoList.innerHTML = '';

// Render each todo item
todos.forEach((todo, _) => {
  todoList.innerHTML += `
    <li>
      <p class="text-2xl">${todo.text} <span class="text-xs text-gray-500">(${todo.date})</span></p>
      <hr />
    </li>`;
});
}

// function to clear all todo items
function clearTodos() {
    todos = [];
    renderTodos();
}

// placeholder for future filter function
function filterTodos() {

}