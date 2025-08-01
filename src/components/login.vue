<script setup>
import axios from 'axios';
import { reactive, watch } from 'vue';
import { useToast } from 'vue-toastification';
import { backendLocation } from './appData';
import { useRouter } from 'vue-router';
import { setUser } from './userStore';

const validData = reactive({ value: false });
const isLoading = reactive({ value: false });
const toast = useToast()
const router = useRouter();

const formData = reactive({
    email: "",
    password: ""
});

function changeEmailValue(e) {
    formData.email = e.target.value;
}

function changePasswordValue(e) {
    formData.password = e.target.value;
}

watch(formData, (newValue) => {
    validData.value = !!(newValue.email && newValue.password);
}, { deep: true });

async function loginUser() {
    if (validData.value) {
        const response = await axios.post(`${backendLocation}/get_user`, formData)
        console.log(response)
        if (response?.data?.success) {
            // do soemthing
            const user = response?.data?.user;
            setUser(user)

            router.push({
                path: "/todoHome",
            
            })

        } else {
            toast.error(response?.data?.message || "Something went wrong")
        }

    } else {
        toast.error("Please fill up all forms")
    }
}
</script>

<template>
    <div class="signUpContainer">
        <h1 class="signUpHead">Todo List Login</h1>
        <input @input="changeEmailValue" class="signUpInput" placeholder="Enter Email" />
        <input @input="changePasswordValue" class="signUpInput" placeholder="Enter Password" />

        <button :class="validData.value ? 'activeSignUpBtn' : 'disabledSignUpBtn'" @click="loginUser">
            <span v-if="isLoading.value" class="spinner"></span>
            <span v-else>Login</span>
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