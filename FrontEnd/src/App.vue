<template>
    <div> 

            <component :is="navComponent" @inputData="updateMessage"></component>

            <b-alert class="alertBox" :show="dismissCountDown" dismissible :variant="alertvariant" @dismissed="dismissCountDown=0" @dismiss-count-down="countDownChanged">
                <div class="alertText"> {{alertMesage}} </div>
                <b-progress :variant="alertvariant" :max="dismissSecs" :value="dismissCountDown" height="4px"></b-progress>
            </b-alert>

          <router-view @inputData="updateMessage" ></router-view>
    </div>
</template>
<script>
import NavbarLoged from './components/NavbarLoged.vue';
import NavbarUnloged from './components/NavbarUnloged.vue';

export default{
    name : 'App',
    data(){
        return{
            navComponent: null,
            showDismissibleAlert: false,
            dismissSecs: 10,
            dismissCountDown: 0,
            alertMesage: 'asd',
            alertvariant: 'success'
        }
    },
    created(){
       this.loged();
    },
    updated(){
        this.loged();
    },
    methods:{
        loged(){
            if(localStorage.getItem('token') === null){
                this.navComponent = NavbarUnloged;
            }else{
                this.navComponent = NavbarLoged;
            }
        },
        countDownChanged(dismissCountDown) {
            this.dismissCountDown = dismissCountDown
        },
        showAlert() {
            this.dismissCountDown = this.dismissSecs
        },
        updateMessage(variable){
            console.log(variable.message);
            this.alertMesage = variable.message;
            this.alertvariant = variable.variant;
            this.dismissSecs = variable.dismissSecs;
            this.showAlert();
        }
    }
}
</script>
<style>
  @import 'assets/styles.css';
  
</style>