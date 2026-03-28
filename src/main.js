import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import ExercisesView from './views/ExercisesView.vue'
import ExerciseDetailView from './views/ExerciseDetailView.vue'
import ProgressView from './views/ProgressView.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/exercises', component: ExercisesView },
    { path: '/exercise/:id', component: ExerciseDetailView },
    { path: '/progress', component: ProgressView },
  ],
})

createApp(App).use(router).mount('#app')
