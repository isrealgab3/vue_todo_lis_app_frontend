// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import SignUp from "../components/signUp.vue";
import Login from "../components/login.vue";
import todoListHome from "../components/todoListHome.vue";

const routes = [
  {
    path: "/signup",
    name: "signUp",
    component: SignUp,
  },
  {
    path: "/login",
    name: "login",
    component: Login,
  },
   {
    path: "/todoHome",
    name: "todoHome",
    component: todoListHome,
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
