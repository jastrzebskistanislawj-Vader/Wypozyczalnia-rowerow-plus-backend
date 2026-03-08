<template>
    <div>
        <div class="loginContainer">
        <div class="loginBox">
            <b-container class="bv-example-row mb-5">
                <b-row align-h="between" class="pr-0">
                    <b-col cols="4" class="p-0"><b-icon icon="box-arrow-right" font-scale="3" class=""></b-icon></b-col>
                    <b-col cols="6" class="h2 p-0 text-right">Sign Up</b-col>
                </b-row>
            </b-container>
            <b-form @submit="signup" >
                <b-form-group id="input-group-1" label="First name:" label-for="input-1" >
                    <b-form-input id="input-1" v-model="fname" type="text" placeholder="Enter first name" required></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-1" label="Last name:" label-for="input-1" >
                    <b-form-input id="input-1" v-model="lname" type="text" placeholder="Enter last name" required></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-1" label="Email address:" label-for="input-1" >
                    <b-form-input id="input-1" v-model="email" type="email" placeholder="Enter email" required></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-1" label="Password:" label-for="input-1" >
                    <b-form-input id="input-1" v-model="password" type="password" placeholder="Enter password" required></b-form-input>
                </b-form-group>
                <b-button class="submitButton" type="submit" variant="primary">SingUp</b-button>
                <div class="error">{{error}}</div>
            </b-form>
        </div>
        </div>
    </div>
</template>
<script>
import axios from 'axios';


export default {
    name: 'Signup',
    data(){
        return{
            fname: '',
            lname: '',
            email: '',
            password: '',

            error: '',
        }
    },
    methods: {
        signup(event){
            event.preventDefault()
            let newUser = {
            lname: this.lname,
            fname: this.fname,
            email: this.email,
            password: this.password
            }
            axios.post('http://localhost:3000/auth/register',newUser)
                .then(res => {
                    console.log(res);
                    this.error = '';
                    this.useAlert();
                    this.$router.push('/login');
                }, err => {
                    console.log(err.response)
                    this.error = err.response.data.error.message
                })
        },
        useAlert(){
             var data = { 
                        variant: 'success',
                        message: 'your account has been created , You can login now',
                        dismissSecs: 5,
                    }
            this.$emit("inputData", data);
        }
    }

}
</script>