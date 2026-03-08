<template>
    <div>
        <div class="fluid">
        <div class="addingBox">
            <b-row>
                <b-col lg="3" class="my-1 pl-4">
                    <h1>Add Bike</h1>
                </b-col>
            </b-row>
            <b-form @submit="addBike" >
                <b-form-group id="input-group-1" label="Register code:" label-for="input-1" >
                    <b-form-input id="input-1" v-model="code" type="text" placeholder="Enter register code" required></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-1" label="Name:" label-for="input-2" >
                    <b-form-input id="input-1" v-model="name" type="text" placeholder="Enter name" required></b-form-input>
                </b-form-group>
                <b-form-group id="input-group-1" label="Type:" label-for="input-3" >
                    <b-form-select v-model="type" :options="typeOptions" required></b-form-select>
                </b-form-group>
                <b-form-group id="input-group-1" label="Model:" label-for="input-4" >
                    <b-form-select v-model="model" :options="modelOptions" required ></b-form-select>
                </b-form-group>
                <b-form-group id="input-group-1" label="Status:" label-for="input-5" >
                    <b-form-select v-model="status" :options="statusOptions" required ></b-form-select>
                </b-form-group>
                <b-form-group id="input-group-1" label="Info:" label-for="input-6" >
                    <b-form-textarea id="textarea" v-model="info" placeholder="Enter informations..." rows="5" max-rows="8" ></b-form-textarea>
                </b-form-group>

                <b-button class="submitButton" type="submit" variant="success">Add Bike</b-button>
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
            code: '',
            name: '',
            type: null,
            model: null,
            status: null,
            info: '',

            error: '',
        typeOptions: [
            { value: null, text: 'Select bike type...' },
            { value: 'Man', text: 'Man Bike (large size)' },
            { value: 'Woman', text: 'Woman Bike (medium size)' },
            { value: 'Child', text: 'Child Bike (small size)' }
        ],
        modelOptions: [
            { value: null, text: 'Select bike model...' },
            { value: 'Road', text: 'Road Bike' },
            { value: 'Mountain', text: 'Mountain Bike' },
            { value: 'Cyclocross', text: 'Cyclocross Bike' },
            { value: 'Electric', text: 'Electric Bike' }
        ],
        statusOptions: [
            { value: null, text: 'Select bike status...' },
            { value: 'Ready to rent', text: 'Ready to rent' },
            // { value: 'Rented', text: 'Rented' },
            { value: 'Repair', text: 'In Repair' }
        ]
            
        }
    },
    methods: {
        addBike(event){
            event.preventDefault()
            let bike = {
            code: this.code,
            name: this.name,
            type: this.type,
            model: this.model,
            status: this.status,
            info: this.info
            }
            axios.post('http://localhost:3000/bike/add',{'bike':bike},{headers: {token: localStorage.getItem('token')}})
                .then(res => {
                    console.log("Res AddBike",res);
                    this.error = '';
                    this.useAlert();
                }, err => {
                    console.log(err.response)
                    this.error = err.response.data.error
                })
        },
        useAlert(){
             var data = { 
                        variant: 'success',
                        message: 'Your bike has ben added correctly',
                        dismissSecs: 5,
                    }
            this.$emit("inputData", data);
        }

        
    }
}
</script>