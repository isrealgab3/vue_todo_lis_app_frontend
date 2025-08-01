// src/store/userStore.js
import { reactive } from "vue";

const userStore = reactive({
    user: {}
});

function setUser(value) {
    userStore.user = value;
}

function getUser() {
    return userStore.user;
}

export { userStore, setUser, getUser };
