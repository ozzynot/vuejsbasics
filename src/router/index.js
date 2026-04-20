//Create a router instance
import {createRouter, createWebHistory} from "vue-router";

//Import the components
import Home from '@/views/Home.vue'
import BlogPosts from "@/views/BlogPosts.vue";
import About from "@/views/About.vue";

const router = createRouter({
    //Provide history implementation to use
    history: createWebHistory(),
    //Define some routes, each maps to a component
    routes: [
        {path: '/', name:'home', component: Home},
        {path: '/blogposts', name:'blogposts', component: BlogPosts},
        {path: '/about', name:'about', component: About},
    ]
})

//Export router instance
export default router