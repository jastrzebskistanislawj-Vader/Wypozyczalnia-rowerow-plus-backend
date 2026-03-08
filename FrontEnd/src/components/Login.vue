<template>
    <div class="loginContainer">
        
        <div class="loginBox">
            <b-container class="bv-example-row mb-5">
                <b-row align-h="between" class="p-0">
                    <b-col cols="4" class="p-0"><b-icon icon="person-bounding-box" font-scale="2.5" class=""></b-icon></b-col>
                    <b-col cols="6" class="h2 pr-0 text-right">Sign In</b-col>
                </b-row>
            </b-container>
            <b-form-group id="input-group-1" label="Email address:" label-for="input-1" >
                <b-form-input id="input-1" v-model="email" type="email" placeholder="Enter email" required></b-form-input>
            </b-form-group>
            <b-form-group id="input-group-1" label="Password:" label-for="input-1" >
                <b-form-input id="input-1" v-model="password" type="password" placeholder="Enter email" required></b-form-input>
            </b-form-group>
            <b-button class="submitButton" variant="primary" @click="login">Login</b-button>
            <div class="error" >{{error}}</div>
        </div>
    </div>
</template>
<script>
import axios from 'axios'

export default {
    name: 'Login',
    data(){
        return{
            email: '',
            password: '',
            error: '',
        }
    },
    methods: {
        login(){
            let user = {
                email: this.email,
                password: this.password
            }
            axios.post('http://localhost:3000/auth/login',user)
                .then(res=>{
                    if(res.status === 200){
                        localStorage.setItem('token',res.data.token);
                        localStorage.setItem('admin',res.data.admin);
                        localStorage.setItem('refreshToken',res.data.refreshToken);
                        this.$router.push('/');
                    }
                }, err =>{
                    console.log(err.response);
                    this.error = err.response.data.error
                })
        }
    }
}
</script>