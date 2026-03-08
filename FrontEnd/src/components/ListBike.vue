<template>
  <div>      

        <div class="fluid" v-if="show">
        <div class="editBox">
            <b-row>
                <b-col lg="6" class="my-1 pl-4">
                    <h4>Edit your bike</h4>
                </b-col>
                <b-col lg="6" class="my-1 pl-4 text-right" offset-md="">
                    <b-button variant="outline-danger" size="sm" @click="closeBox"  class="mr-2">
                        Cancle
                    </b-button>
                </b-col>
            </b-row>
            <b-row>
                <b-col lg="12" class="my-1 pl-4">
                    <b-form @submit="updateBike" >
                    <b-form-group id="input-group-1" label="Register code:" hidden label-for="input-1" >
                        <b-form-input id="input-1" v-model="selectedItem.code" type="text" placeholder="Enter register code" required></b-form-input>
                    </b-form-group>
                    <b-form-group id="input-group-1" label="Name:" label-for="input-2" >
                        <b-form-input id="input-1" v-model="selectedItem.name" type="text" placeholder="Enter name" required></b-form-input>
                    </b-form-group>
                    <b-form-group id="input-group-1" label="Type:" label-for="input-3" >
                        <b-form-select v-model="selectedItem.type" :options="typeOptions" required></b-form-select>
                    </b-form-group>
                    <b-form-group id="input-group-1" label="Model:" label-for="input-4" >
                        <b-form-select v-model="selectedItem.model" :options="modelOptions" required ></b-form-select>
                    </b-form-group>
                    <b-form-group id="input-group-1" label="Status:" label-for="input-5" >
                        <b-form-select v-model="selectedItem.status" :options="statusOptions" required ></b-form-select>
                    </b-form-group>
                    <b-form-group id="input-group-1" label="Info:" label-for="input-6" >
                        <b-form-textarea id="textarea" v-model="selectedItem.info" placeholder="Enter informations..." rows="5" max-rows="8" ></b-form-textarea>
                    </b-form-group>

                        <b-button class="submitButton" type="submit" variant="warning">Update Bike</b-button>
                        <div class="error">{{error}}</div>
                    </b-form>
                </b-col>

            </b-row>
        </div>
        </div>

      <div class="fluid" v-if="!show">
        <div class="listBox">
            
            <b-row>
                <b-col lg="3" class="my-1 pl-4">
                    <h1>Bikes List</h1>
                </b-col>
                <b-col lg="4" class="my-1">
                <b-form-group
                label="Search On:"
                label-cols-sm="3"
                label-align-sm="right"
                label-size="sm"
                class="mb-0"
                v-slot="{ ariaDescribedby }"
                >
                <b-form-checkbox-group
                    v-model="filterOn"
                    :aria-describedby="ariaDescribedby"
                    class="mt-1"
                >
                <b-row class="pl-3">
                    <b-form-checkbox value="name">Name</b-form-checkbox>
                    <b-form-checkbox value="type">Type</b-form-checkbox>
                    <b-form-checkbox value="model">Model</b-form-checkbox>
                </b-row>
                <b-row class="pl-3">
                    <b-form-checkbox v-if="admin" value="code">Code</b-form-checkbox>
                    <b-form-checkbox value="status">Status</b-form-checkbox>
                </b-row>
                </b-form-checkbox-group>
                </b-form-group>
                </b-col>

                <b-col lg="5" class="my-1 pr-4">
                    <b-form-group
                    label="Filter"
                    label-for="filter-input"
                    label-cols-sm="3"
                    label-align-sm="right"
                    label-size="sm"
                    class="mb-0"
                    >
                    <b-input-group size="sm">
                        <b-form-input
                        id="filter-input"
                        v-model="filter"
                        type="search"
                        placeholder="Type to Search"
                        ></b-form-input>

                        <b-input-group-append>
                        <b-button :disabled="!filter" @click="filter = ''">Clear</b-button>
                        </b-input-group-append>
                    </b-input-group>
                    </b-form-group>
                </b-col>
            </b-row>




            <div class="setCenter">
            <b-table 
            :items="bikes" 
            :fields="fields" 
            fixed 
            hover 
            head-variant="dark" 
            :sort-by.sync="sortBy" 
            :sort-desc.sync="sortDesc"
            :filter="filter"
            :filter-included-fields="filterOn"
            responsive="sm"
            ref="selectableTable"
            >


            <template #cell(show_details)="row">

                <b-button size="sm"  variant="outline-info" @click="row.toggleDetails" class="mr-2">
                Details
                </b-button>

                <b-button v-if="admin" size="sm" variant="outline-warning" @click="editRow(row.item)"  class="mr-2">
                Edit
                </b-button>

                <b-button v-if="admin" size="sm" variant="outline-danger" @click="showMsgBox(row.item,'delete')" class="mr-2">
                Delete
                </b-button>

                <b-button v-if="!admin" size="sm" variant="outline-success" @click="showMsgBox(row.item,'rent')" class="mr-2">
                Rent Bike
                </b-button>

            </template>

            <template #row-details="row">
                <b-card >
                <b-row class="mb-2">
                    <b-col sm="3" v-if="admin" class="text-sm-right"><b>Code:</b></b-col>
                    <b-col v-if="admin">{{ row.item.code }}</b-col>
                </b-row>

                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Status:</b></b-col>
                    <b-col>{{ row.item.status }}</b-col>
                </b-row>
                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Informations:</b></b-col>
                    <b-col>{{ row.item.info }}</b-col>
                </b-row>

                <b-button size="sm" variant="outline-info" @click="row.toggleDetails">Hide Details</b-button>
                </b-card>

            </template>
            </b-table>

        </div>
      </div>
      </div>
  </div>
</template>
<script>
import axios from 'axios';

export default {
    name: 'Landing',
    // components: { NavbarLoged },
    data(){
        return{
            fname: '',
            email: '',
            key: 0,
            sortBy: 'name',
            sortDesc: false,
            selected: [],
            filter: null,
            filterOn: [],
            permit: '',
            admin: false,

            show: false,

            code: '',
            name: '',
            type: null,
            model: null,
            status: null,
            info: '',
            selectedItem: '',

            error: '',
        typeOptions: [
            { value: 'Man', text: 'Man Bike (large size)' },
            { value: 'Woman', text: 'Woman Bike (medium size)' },
            { value: 'Child', text: 'Child Bike (small size)' }
        ],
        modelOptions: [
            { value: 'Road', text: 'Road Bike' },
            { value: 'Mountain', text: 'Mountain Bike' },
            { value: 'Cyclocross', text: 'Cyclocross Bike' },
            { value: 'Electric', text: 'Electric Bike' }
        ],
        statusOptions: [
            { value: 'Ready to rent', text: 'Ready to rent' },
            { value: 'Repair', text: 'In Repair' }
        ],

        fields: [
            { key: 'name', sortable: true },
            { key: 'type', sortable: true },
            { key: 'model', sortable: true },
            { key: 'show_details'},
            ],
        bikes: [],
        }
    },
    created(){
        if(localStorage.getItem('token') === null){
            this.$router.push('/login');
        }else{
            this.admin =  (localStorage.getItem('admin') === 'true'); 
        } 
    },
    mounted(){
        axios.get('http://localhost:3000/bike/All',{headers: {token: localStorage.getItem('token')}})
        .then(res => {
            this.bikes = res.data.bike;
        })
    },
    methods:{
        closeBox(){
            this.show=!this.show;
            if(this.show == false) this.error = '';
        },
        editRow(item){
            this.show = !this.show;
            console.log('witaj'+item.type);
            this.selectedItem = item;
        },
        updateBike(event){
            console.log('jestyem');
            event.preventDefault()
            let bike = {
            code: this.selectedItem.code,
            name: this.selectedItem.name,
            type: this.selectedItem.type,
            model: this.selectedItem.model,
            status: this.selectedItem.status,
            info: this.selectedItem.info
            }
            console.log('-----------------');
            axios.post('http://localhost:3000/bike/updateBike',{'bike':bike,id: this.selectedItem._id},{headers:{token:localStorage.getItem('token')}})
                .then(res => {
                    if(res.data.mes == 'ok'){
                        console.log(res.data.mes);
                        var data = { 
                            variant: 'success',
                            message: 'Your bike has ben updated',
                            dismissSecs: 5,
                        }
                        this.$emit("inputData", data);
                        this.show=!this.show;
                        if(this.show == false) this.error = '';
                        axios.get('http://localhost:3000/bike/All',{headers: {token: localStorage.getItem('token')}})
                            .then(res => {
                                this.bikes = res.data.bike;
                            })
                    }else{
                        this.error = res.data.mes
                        console.log(res.data.mes);
                    }

                    
                }, err => {
                    console.log(err.data.mes);
                    this.error = err.data.mes
                })
                axios.get('http://localhost:3000/bike/All',{headers: {token: localStorage.getItem('token')}})
                .then(res => {
                    this.bikes = res.data.bike;
                })
                
        },
        onRowSelected(items) {
            this.selected = items
        },
        logout(){
            localStorage.clear();
            this.$router.push('/login');
        },
        removeBike(item){
            axios.post('http://localhost:3000/bike/remove',{'id':item._id},{headers:{token: localStorage.getItem('token')}})
            .then(res => {
                if(res.data.mes === 'err'){
                        var data = { 
                            variant: 'warning',
                            message: 'Bike: "'+item.name+'" Bike stil in use',
                            dismissSecs: 5,
                        }
                    this.$emit("inputData", data);
                }else if(res.data.mes === 'ok'){
                    var data2 = { 
                        variant: 'success',
                        message: 'Bike: "'+item.name+'" Bike succesvuly removed',
                        dismissSecs: 3,
                    }
                    this.$emit("inputData", data2);
                    this.bikes = res.data.bike;
                }
            })
            this.permit = false;
        },
        rentBike(item){
            axios.post('http://localhost:3000/bike/rent',{'id':item._id},{headers:{token: localStorage.getItem('token')}})
                .then(res => {
                    console.log(res);
                    if(res.data.mes === 'err'){
                        var data = { 
                            variant: 'warning',
                            message: 'Bike: "'+item.name+'" in use',
                            dismissSecs: 5,
                        }
                    this.$emit("inputData", data);
                    }else if(res.data.mes === 'ok'){
                        var data2 = { 
                            variant: 'success',
                            message: 'Bike: "'+item.name+'" succesfuly rented',
                            dismissSecs: 5,
                        }
                    this.$emit("inputData", data2);
                    this.bikes = res.data.bike;
                    }
                })
                this.permit = false;
        },
        showMsgBox(item,type) {
        this.boxTwo = ''
        let mes = '';
        if(type == 'delete') mes='Please confirm that you want to delete Bike:"'+item.name+'".'
        if(type == 'rent') mes='You want to rent this bike: "'+item.name+'".'

        this.$bvModal.msgBoxConfirm(mes, {
          title: 'Please Confirm',
          size: 'sm',
          buttonSize: 'sm',
          okVariant: 'danger',
          okTitle: 'YES',
          cancelTitle: 'NO',
          footerClass: 'p-2',
          hideHeaderClose: false,
          centered: true
        })
          .then(value => {
              console.log(value);
            if(value == true){
                if(type == 'delete'){
                    console.log('jestem w remove');
                        this.removeBike(item);
                }
                if(type == 'rent'){
                    console.log('jestem w rent');
                    if(value == true){
                        this.rentBike(item);
                    }
                }
            }
          })
          .catch(err => {
            console.log(err);
          })
            },
            loadSeedData(){
                        this.$bvModal.msgBoxConfirm('Load example bikes to the database? This will add 15 different bike types.', {
                            title: 'Load Sample Data',
                            size: 'sm',
                            buttonSize: 'sm',
                            okVariant: 'success',
                            okTitle: 'YES',
                            cancelTitle: 'NO',
                            footerClass: 'p-2',
                            hideHeaderClose: false,
                            centered: true
                        })
                            .then(value => {
                                if(value == true){
                                        axios.post('http://localhost:3000/bike/seed',{},{headers:{token: localStorage.getItem('token')}})
                                        .then(res => {
                                                var data = { 
                                                        variant: 'success',
                                                        message: res.data.message + ' (' + res.data.bikesCount + ' bikes loaded)',
                                                        dismissSecs: 5,
                                                }
                                                this.$emit("inputData", data);
                                                axios.get('http://localhost:3000/bike/All',{headers: {token: localStorage.getItem('token')}})
                                                .then(res => {
                                                        this.bikes = res.data.bike;
                                                })
                                        })
                                        .catch(err => {
                                                var data = { 
                                                        variant: 'warning',
                                                        message: 'Sample data already loaded or error occurred'+err.response,
                                                        dismissSecs: 5,
                                                }
                                                this.$emit("inputData", data);
                                                axios.get('http://localhost:3000/bike/All',{headers: {token: localStorage.getItem('token')}})
                                                .then(res => {
                                                        this.bikes = res.data.bike;
                                                })
                                        })
                                }
                            })
                            .catch(err => {
                                console.log(err);
                            })
                      }
    }
}
</script>
<style>
    th{
        color: black !important;
    }

    .thead-dark th{
        background-color: #1c4eaa !important;
    }
</style>