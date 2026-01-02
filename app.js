const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn")

// 🔹 ADD THIS
const filterBtns = document.querySelectorAll(".filter-btn")
let currentFilter = "all" // all | active | completed

let todoText; 
let todos = [];
let todosString = localStorage.getItem("todos")

if (todosString) {
    todos = JSON.parse(todosString);
    remaining.innerHTML = todos.filter((item)=> item.isCompleted != true).length;
}

const populateTodos = () => {
    let string = ""; 

    // 🔹 FILTER LOGIC ADDED (NO LOGIC CHANGE)
    let filteredTodos = todos.filter((todo) => {
        if (currentFilter === "active") return todo.isCompleted === false
        if (currentFilter === "completed") return todo.isCompleted === true
        return true
    })

    for (const todo of filteredTodos) {
        string += `<li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
            <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""} >
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>` 
    }

    todoListUl.innerHTML = string

    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed")
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    return todo
                })
            } else {
                element.parentNode.classList.remove("completed")
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    return todo
                })
            }

            remaining.innerHTML = todos.filter((item)=> item.isCompleted != true).length
            localStorage.setItem("todos", JSON.stringify(todos))
            populateTodos()
        })
    })

    clearCompletedBtn.addEventListener("click", ()=>{
        todos = todos.filter((todo)=> todo.isCompleted == false)
        localStorage.setItem("todos", JSON.stringify(todos))
        populateTodos()
    })

    let deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to delete this todo") 
            if(confirmation){ 
                todos = todos.filter((todo) => todo.id !== e.target.parentNode.id)
                remaining.innerHTML = todos.filter((item)=> item.isCompleted != true).length
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos()
            }
        })
    })
}

// 🔹 FILTER BUTTON LOGIC ADDED
filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"))
        btn.classList.add("active")
        currentFilter = btn.dataset.filter
        populateTodos()
    })
})

addTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value

    if(todoText.trim().length < 4){
        alert("You cannot add a todo that small!")
        return
    }

    inputTag.value = ""

    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }

    todos.push(todo)
    remaining.innerHTML = todos.filter((item)=> item.isCompleted != true).length
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

populateTodos()
