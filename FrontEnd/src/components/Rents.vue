<template>
  <div>      
      <div class="fluid">
        <div class="listBox">
            
            <b-row>
                <b-col lg="3" class="my-1 pl-4">
                    <h1>Rent List</h1>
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
                    <b-form-checkbox value="userId">User</b-form-checkbox>
                    <b-form-checkbox value="bikeId">Bike</b-form-checkbox>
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
            :items="rents" 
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
            selectable
            @row-selected="onRowSelected"
            >

            <template #cell(selected)="{ rowSelected }">
                <template v-if="rowSelected">
                    <span aria-hidden="true">&check;</span>
                    <span class="sr-only">Selected</span>
                </template>
                <template v-else>
                    <span aria-hidden="true">&nbsp;</span>
                    <span class="sr-only">Not selected</span>
                </template>
            </template>

            <template #cell(show_details)="row">
                <b-button size="sm" variant="outline-info" @click="row.toggleDetails" class="mr-2">
                Details
                </b-button>
                <b-button size="sm" v-show="row.item.dateEnd === undefined?true:false" variant="warning" @click="showMsgBox(row.item.bikeId,'You want to return this bike :'+row.item.bikeId.name+' ?')" class="mr-2">
                Return
                </b-button>
            </template>

            <template #row-details="row">
                <b-card>
                <b-row class="mb-2">
                    <div class="detailsTitle"><h3 >Bike details</h3></div>
                </b-row>
                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Code:</b></b-col>
                    <b-col >{{ row.item.bikeId.code }}</b-col>
                </b-row>

                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Status:</b></b-col>
                    <b-col>{{ row.item.bikeId.status}}</b-col>
                </b-row>
                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>type:</b></b-col>
                    <b-col>{{ row.item.bikeId.type}}</b-col>
                </b-row>
                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Informations:</b></b-col>
                    <b-col>{{ row.item.bikeId.info }}</b-col>
                </b-row>

                
                </b-card>
                <b-card>
                <b-row class="mb-2">
                    <div class="detailsTitle"><h3 >User details</h3></div>
                </b-row>
                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>First name:</b></b-col>
                    <b-col >{{ row.item.userId.fname }}</b-col>
                </b-row>

                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Last name:</b></b-col>
                    <b-col>{{ row.item.userId.lname}}</b-col>
                </b-row>
                <b-row class="mb-2">
                    <b-col sm="3" class="text-sm-right"><b>Email:</b></b-col>
                    <b-col>{{ row.item.userId.email}}</b-col>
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
import moment from 'moment';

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
            filter2: null,
            filterOn: [],
            permit: '',
            admin: false,
        fields: [
            { key: 'bikeId.name',label: 'Name', sortable: false},
            { key: 'bikeId.model',label: 'Model', sortable: false},
            { key: 'userId.email',label: 'User Email', sortable: false},
            { key: 'dateStart',label: 'Date of rent', sortable: false},
            { key: 'dateEnd',label: 'Date of return', sortable: false},
            { key: 'show_details'},
            ],
        rents: [],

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
            axios.post('http://localhost:3000/bike/rents',{},{headers:{token: localStorage.getItem('token')}})
            .then(res => {
                let newRent = res.data.rents
                console.log(res);
                for(var i = 0; i < newRent.length ; i++ ){
                        newRent[i].dateStart = this.format_date(newRent[i].dateStart);
                        newRent[i].dateEnd = this.format_date(newRent[i].dateEnd);
                    }
                this.rents = newRent;
            })
    },
    methods:{
        onRowSelected(items) {
            this.selected = items
        },
        logout(){
            localStorage.clear();
            this.$router.push('/login');
        },
        filterTable(row, filter) {
            console.log('row-'+row+' filter-'+filter);
            return true;
        },
        format_date(value){
         if (value) {
           return moment(String(value)).format('YYYY-MM-DD')
          }
        },
        returnBike(item){
            axios.post('http://localhost:3000/bike/returnBike',{id: item._id},{headers:{token: localStorage.getItem('token')}})
            .then(res => {
                console.log(res);
                axios.post('http://localhost:3000/bike/rents',{},{headers:{token: localStorage.getItem('token')}})
                .then(res => {
                    let newRent = res.data.rents
                    console.log(newRent[0]);
                    for(var i = 0; i < newRent.length ; i++ ){
                            newRent[i].dateStart = this.format_date(newRent[i].dateStart);
                            newRent[i].dateEnd = this.format_date(newRent[i].dateEnd);
                        }
                    this.rents = newRent;
                })
            })   
        },
        showMsgBox(item,mes) {
            console.log('jestem tu',item)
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
                    this.returnBike(item);
                }
            })
            .catch(err => {
                console.log(err);
            })
        }
    }
}
</script>




