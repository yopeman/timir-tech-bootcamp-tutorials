/*
task = {
    id: 0,
    text: '',
    completed: false, 
    priority: 'high', // 'medium', 'low'
}

add task
complete task
get completed task
get pending task
get task by priority
*/

let todoList = {}
todoList.tasks = []

todoList.add = function (text, priority) {
    let task = {
        id: this.tasks.length+1,
        text,
        completed: false,
        priority: priority.toLowerCase()
    }

    this.tasks.push(task)
    return task
}

todoList.complete = function (id) {
    let task = this.tasks.find(t => t.id === id)
    if (task) {
        task.completed = true
        return true
    }
    return false
}

todoList.getPendingTasks = function () {
    let pendingTasks = this.tasks.filter(t => t.completed === false)
    return pendingTasks
}

todoList.getCompletedTasks = function () {
    let pendingTasks = this.tasks.filter(t => t.completed === true)
    return pendingTasks
}

todoList.getTasksByPriority = function (priority) {
    priority = priority.toLowerCase()

    if (!['low', 'medium', 'high'].includes(priority)) {
        return []
    }

    return this.tasks.filter(t => t.priority === priority)
}

// todoList.add('reading the book', 'low')
// todoList.add('doing home work', 'medium')
// todoList.add('sleeping', 'high')

// todoList.complete(1)

// console.log(todoList.getTasksByPriority('medium'))

const taskDiv = document.getElementById('tasks')
taskDiv.innerHTML = `
    <table border="1" style="border-collapse: collapse;">
        <tr>
            <th>ID</th> <th>Task</th> <th>Is completed</th> <th>Priority</th> <th>Action</th>
        </tr>
    </table>
`

todoList.displayTasks = function (tasks) {
    let txt = `
        <table border="1" style="border-collapse: collapse;">
            <tr>
                <th>ID</th> <th>Task</th> <th>Is completed</th> <th>Priority</th> <th>Action</th>
            </tr>
    `

    tasks.forEach(t => {
        txt += `
            <tr>
                <td>${t.id}</td> <td>${t.text}</td> <td>${t.completed ? 'Completed' : 'Not Completed'}</td> <td>${t.priority}</td> <td><button onclick="taskCompleted(${t.id})">Done</button></td>
            </tr>
        `
    })

    txt += `</table><br>`
    taskDiv.innerHTML = txt
}

const addBtn = document.getElementById('add-btn')
addBtn.addEventListener('click', function() {
    const textField = document.getElementById('input-textfield')
    const priority = document.getElementById('priority-option').value

    if (!textField.value.trim()) {
        return
    }

    todoList.add(textField.value, priority)
    todoList.displayTasks(todoList.tasks)
    textField.value = ''
})

const taskCompleted = (taskId) => {
    const result = todoList.complete(taskId)
    if (result) {
        todoList.displayTasks(todoList.tasks)
    }
}

const filterTasks = (filetTxt) => {
    let tasks = []
    switch (filetTxt) {
        case 'all-tasks':
            tasks = todoList.tasks
            break
        case 'pending-tasks':
            tasks = todoList.getPendingTasks()
            break
        case 'completed-tasks':
            tasks = todoList.getCompletedTasks()
            break
        case 'higher-priority-tasks':
            tasks = todoList.getTasksByPriority('high')
            break
        case 'medium-priority-tasks':
            tasks = todoList.getTasksByPriority('medium')
            break
        case 'lower-priority-tasks':
            tasks = todoList.getTasksByPriority('low')
            break
        default:
            return
    }

    todoList.displayTasks(tasks)
}