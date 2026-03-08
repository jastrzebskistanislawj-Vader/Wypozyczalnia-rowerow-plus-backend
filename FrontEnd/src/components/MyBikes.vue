<template>
  <div>      
      <div class="fluid">
        <div class="listBox">
            
            <b-row>
                <b-col lg="3" class="my-1 pl-4">
                    <h1>My Bikes</h1>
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
                <b-button size="sm" variant="info" @click="row.toggleDetails" class="mr-2">
                Details
                </b-button>
                <b-button size="sm" variant="warning" @click="showMsgBox(row.item,'return')" class="mr-2">
                Return
                </b-button>
            </template>

            <template #row-details="row">
                <b-card>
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

                <b-button size="sm" @click="row.toggleDetails">Hide Details</b-button>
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
        fields: [
            { key: 'selected', sortable: false},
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

            axios.get('http://localhost:3000/bike/myBikes',{headers: {token: localStorage.getItem('token')}})
            .then(res => {
                console.log(res);
                this.bikes = res.data.bikes;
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
        returnBike(item){
            axios.post('http://localhost:3000/bike/returnBike',{id: item._id},{headers:{token: localStorage.getItem('token')}})
            .then(res => {
                console.log(res);
                axios.get('http://localhost:3000/bike/myBikes',{headers: {token: localStorage.getItem('token')}})
                .then(res => {
                    console.log(res);
                    this.bikes = res.data.bikes;
                })
            })
            
        },
        showMsgBox(item,type) {
        this.boxTwo = ''
        let mes = '';
        if(type == 'delete') mes='Please confirm that you want to delete Bike:"'+item.name+'".'
        if(type == 'rent') mes='You want to rent this bike: "'+item.name+'".'
        if(type == 'return') mes='You want to return this bike: "'+item.name+'".'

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
                if(type == 'return'){
                        this.returnBike(item);
                }
            }
          })
          .catch(err => {
            console.log(err);
          })
        }





    }
}
</script>