<script setup>
import Loading from 'vue3-loading-overlay'
import 'vue3-loading-overlay/dist/vue3-loading-overlay.css'
import { reactive, watch } from 'vue';
import { backendLocation } from "./appData.js";
import axios from 'axios';
import { useToast } from 'vue-toastification';
import { useRouter } from 'vue-router';

const toast = useToast()
const router = useRouter()

const isLoading = reactive({
    value: false
})

const validData = reactive({
    value: false
})

const formData = reactive({
    name: "",
    email: "",
    password: ""
})

function changeNameValue(e) {
    formData.name = e.target.value
}

function changeEmailValue(e) {
    formData.email = e.target.value
}

function changePasswordValue(e) {
    formData.password = e.target.value
}


watch(() => formData,
    ((newValue, oldValue) => {
        if (newValue.name && newValue.email && newValue.password) {
            validData.value = true
        } else {
            validData.value = false

        }
    }), { deep: true })



async function addUser() {
    try {
        if (validData.value) {

            const response = await axios.post(`${backendLocation}/add_user`, formData)
            console.log(response)
            if (response.data.success) {
                router.push("/login")

            } else {
                toast.dismiss()
                toast.error(response.data.message || response.message || "Something went wrong")
            }
        } else {
            toast.error("Fill Up All Inputs")
        }
    } catch (error) {
        toast.dismiss()
        toast.error(error.message)
    }
}






</script>


<template>
    <div class="signUpContainer">
        <h1 class="signUpHead">Todo List Sign Up</h1>
        <input class="signUpInput" placeholder="Enter Name" @input="changeNameValue" />
        <input class="signUpInput" placeholder="Enter Email" @input="changeEmailValue" />
        <input class="signUpInput" placeholder="Enter Password" @input="changePasswordValue" />
        <button @click="addUser" :class="validData.value ? 'activeSignUpBtn' : 'disabledSignUpBtn'">
            <span v-if="isLoading.value" class="spinner"></span>
            <span v-else>Sign Up</span>
        </button>


    </div>


</template>

<style>
.signUpContainer {
    background-color: rgb(246, 246, 249);
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 15px;
    border-radius: 10px;
    gap: 10px;
    /* align-items: center; */
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

}


.spinner {
    border: 3px solid rgba(255, 255, 255, 0.3);
    /* light border */
    border-top: 3px solid white;
    /* highlight on top */
    border-radius: 50%;
    width: 20px;
    height: 20px;
    animation: spin 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    display: inline-block;
    transition: transform 0.3s ease-in-out;
}


@keyframes spin {
    0% {
        transform: rotate(0deg) scale(1);
    }

    50% {
        transform: rotate(180deg) scale(1.1);
    }

    100% {
        transform: rotate(360deg) scale(1);
    }
}




.signUpHead {
    color: #006ef5;
    font-family: sans-serif;
    font-size: 35px;
}

.signUpInput {
    height: 35px;
    border-radius: 5px;
    border: none;
    outline: none;
    padding: 5px;
    font-family: sans-serif;
    transition: outline 200ms ease;
    /* <--- this line adds smoothness */
}

.signUpInput:focus {
    outline: 2px solid #7eafeb;
}


.activeSignUpBtn {
    background-color: #006ef5;
    color: white;
    border-radius: 3px;
    margin-top: 20px;
}

.disabledSignUpBtn {
    background-color: #a3c4f3;
    /* lighter blue to show it's inactive */
    color: #ffffffaa;
    /* faded white text */
    border-radius: 3px;
    margin-top: 20px;
    cursor: not-allowed;
    opacity: 0.6;
    pointer-events: none;
    /* prevents click */
    transition: all 0.3s ease;
}
</style>