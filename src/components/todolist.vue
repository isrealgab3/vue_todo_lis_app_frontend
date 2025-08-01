<script setup>
import { reactive, watch } from 'vue'

const todos = reactive({
    items: []
})

const formValue = reactive({
    value: ''
})

// ✅ This will update the reactive value when user types
function changeFormValue(event) {
    formValue.value = event.target.value
}

function addNewTodo() {
    if (formValue.value) {
        todos.items.push({
            id: Date.now(),
            value: formValue.value
        })
        formValue.value = ""
    }
}

watch(
    () => todos.items,
    (newValue, oldValue) => {
        console.log(todos)
    },
    { deep: true }
)

function deleteTodo(itemId) {
    console.log(itemId)
    var filteredTodos = todos.items.filter((item) => {
        return item.id != itemId
    })
    // console.log(filteredTodos)

    todos.items = filteredTodos;
}

</script>

<template class="todoList">
    <div class="todoListContainer">
        <h1>Todo List</h1>
        <div class="todoListForm">
            <!-- ✅ Use @input for Vue, not native onchange -->
            <input @keydown.enter="addNewTodo" class="todoInput" type="text" placeholder="Enter Todo"
                @input="changeFormValue" :value="formValue.value" />
            <button class="addTodoBtn" @click="addNewTodo">Add Todo</button>
        </div>
        <ul class="todoListItems">
            <li class="todoListItem" v-for="(item, index) in todos.items" :key="item.id">
                <span class="todoListItemValue">{{ item.value }}</span>
                <button @click="deleteTodo(item.id)" class="todoListDeleteBtn">Delete</button>
            </li>
        </ul>
    </div>
</template>

<style>
html,
body {
    width: 100%;
    height: 100%;
    margin: 0;
    /* remove default margin */
    padding: 0;
    background: linear-gradient(to bottom right, #ffffff, #f0f0f0);

}

.todoListContainer {
    position: relative;
    width: 400px;
    background-color: #ffffff;
    border-radius: 10px;
    padding: 10px;
}

.todoListForm {
    width: 85%;
    margin-left: auto;
    margin-right: auto;
    display: flex;
    flex-direction: row;
    justify-content: center;
    gap: 5px;
}

.todoInput {
    border: 1px solid lightgray;
    outline: 1px solid rgb(238, 234, 234);
    border-radius: 5px;
    flex: 1;
    padding: 3px;
}

.addTodoBtn {
    background-color: #006ef5;
    color: white;
    border: none;
    outline: none;
}

.todoListItems {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;

}

.todoListItem {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    gap: 20px;
    align-items: center;
    white-space: nowrap;
    /* Don't wrap the text */
    overflow: hidden;
    /* Hide overflowing text */
    text-overflow: ellipsis;
    /* Add "..." at the end */
}

.todoListItemValue {
    font-family: sans-serif;
    font-size: 17px;
    font-weight: 300;
    text-align: left;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: inline-block;
    /* or block, if needed */
    max-width: 100%;
    /* constrain width for ellipsis to work */
    flex: 1;
    /* take available space in flex container */
}
</style>
