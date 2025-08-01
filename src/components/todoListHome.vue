<script setup>
import { useRoute, useRouter } from 'vue-router';
import { getUser } from './userStore';
import { onMounted, reactive, ref, watch } from 'vue';
import { useToast } from 'vue-toastification';
import axios from 'axios';
import { backendLocation } from './appData';

const toast = useToast();
const router = useRouter();

const user = getUser()
console.log(user._id)



const todos = ref([])

const todoInputValue = reactive({
    value: ""
})

function setTodos(newValue) {
    todos.value = newValue;
}

function setTodoInput(e) {
    todoInputValue.value = e?.target?.value
}


async function addTodo() {
    try {
        if (todoInputValue.value) {
            const response = await axios.post(`${backendLocation}/add_todo`, { id: user._id, todo: todoInputValue.value })
            if (response?.data?.success) {
                toast.success(response?.message || "Todo Addedd Successfully")
                setTodos(response?.data?.user?.todos)
            } else {
                toast.error(response.data.message || "Something Went Wrong")
            }
        }
    } catch (error) {
        toast.dismiss()
        toast.error(error.message)
    }
}

watch(() => todos.value,
    (newValue, oldValue) => {
        console.log(newValue)
    })

onMounted(() => {
    if (!user?._id) {
        router.push("/login")
    } else {
        setTodos(user.todos)
    }
})

async function deleteTodo(todoId) {
    try {
        const response = await axios.post(`${backendLocation}/delete_todo`, {
            id: user._id,
            todoId: todoId
        })

        if (response.data.success) {
            toast.success("Todo Deleted Successfully")
            setTodos(response?.data?.user?.todos)
        } else {
            toast.error(response.data.message)
        }
    } catch (error) {
        toast.error(error.message)
    }

}

</script>

<template>
    <div class="todoListHomeContainer">
        <div class="todoListHomeHead">{{ user?.name }} Todo List</div>
        <div class="addTodoBox">
            <input class="addTodoInput" @change="setTodoInput" placeholder="add Todo" />
            <button class="addTodoBtn" @click="addTodo">Add Todo</button>
        </div>
        <span v-if="todos.length > 0">
            <ul v-for="(todo, index) in todos" class="todoListItems">

                <li class="todoListItem">
                    <span class="todoListText">
                        {{ todo.todo }}
                    </span>
                    <button @click="deleteTodo(todo._id)" class="deleteTodoBtn">Delete</button>
                </li>

            </ul>
        </span>
        <span v-else class="noTodoText">
            No Todo Added Yet</span>
    </div>
</template>



<style scoped>
.todoListHomeContainer {
    background-color: rgb(246, 246, 249);
    width: 400px;
    border-radius: 10px;
    padding: 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    margin: auto;
}

.todoListHomeHead {
    color: #006ef5;
    font-family: sans-serif;
    font-size: 25px;
    font-weight: bold;
}

.addTodoBox {
    width: 80%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-left: auto;
    margin-right: auto;
    gap: 5px;
    align-items: center;
    margin-top: 20px;
}

.addTodoInput {
    border-radius: 5px;
    border: none;
    outline: none;
    padding: 5px;
    font-family: sans-serif;
    transition: outline 200ms ease;
    flex: 1;
    height: 26px;
}

.addTodoInput:focus {
    outline: 2px solid #7eafeb;
}

.addTodoBtn {
    background-color: #006ef5;
    color: white;
    height: 40px;
}

.todoListItems {
    display: flex;
    flex-direction: column;
    gap: 10px;
    list-style: none;
    padding: 5px;
    font-family: sans-serif;
}


.todoListItem {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 5px;

}

.todoListText {
    font-family: sans-serif;
    font-size: 15px;
    text-align: left;
    text-wrap: nowrap;
    white-space: nowrap;
    /* Don't wrap the text */
    overflow: hidden;
    /* Hide overflowing text */
    text-overflow: ellipsis;
    /* Add "..." at the end */
}

.deleteTodoBtn {
    background-color: rgb(250, 58, 58);
    color: white;
    border: none;
    outline: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.noTodoText{
    font-family: sans-serif;
    font-weight: bold;
    font-size: 16px;
    margin-top: 10px;
}
</style>