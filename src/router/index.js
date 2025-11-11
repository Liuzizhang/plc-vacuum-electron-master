import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Logout from '../views/Logout.vue'
import Setting from '../views/Setting.vue'
import Gongjian from '../views/Gongjian.vue'
import Log from '../views/Log.vue'
import Help from '../views/Help.vue'
import Debug from '../views/Debug.vue'
import Core from '../views/Core.vue'

const routes = [
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path:'/log',
    name:'Log',
    component:Log
  },
  {
    path:'/help', 
    name:'Help', 
    component:Help
  },
  {
    path: '/about',
    name: 'About',
    component:About
  },
  {
    path: '/setting',
    name: 'setting',
    component:Setting
  },
  {
    path: '/gongjian',
    name: 'gongjian',
    component:Gongjian
  },
  {
    path:'/logout',
    name:'Logout',
    component:Logout
  },
  {
    path:'/debug',
    name:'Debug',
    component:Debug
  },
  {
    path:'/core',
    name:'Core',
    component:Core
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
