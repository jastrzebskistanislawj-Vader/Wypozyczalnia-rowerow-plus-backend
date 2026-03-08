import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router';
import Landing from './components/Landing';
import Signup from './components/Signup';
import Login from './components/Login';
import AddBike from './components/AddBike.vue';
import ListBike from './components/ListBike.vue';
import MyBikes from './components/MyBikes.vue';
import Rents from './components/Rents.vue';
import ContactUs from './components/ContactUs.vue';
import Test from './components/test.vue';
import { BootstrapVue, IconsPlugin } from 'bootstrap-vue';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-vue/dist/bootstrap-vue.css';
Vue.use(BootstrapVue)
Vue.use(IconsPlugin)
Vue.use(VueRouter);

Vue.config.productionTip = false;

const routes = [
  {path: '/' , component: Landing },
  {path: '/home' , component: Landing },
  {path: '/signup', component: Signup},
  {path: '/login',component: Login },
  {path: '/addBike',component: AddBike },
  {path: '/listBike',component: ListBike },
  {path: '/myBikes',component: MyBikes },
  {path: '/rents',component: Rents },
  {path: '/contact',component: ContactUs },
  {path: '/test',component: Test }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

new Vue({
  el: '#app',
  router,
  render: h => {
    return h(App)}  
});