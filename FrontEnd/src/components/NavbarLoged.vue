<template>
<div>
  <b-navbar toggleable="lg" type="dark" variant="primary" class="p-1 px-3 NavBarColor">
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

    <b-collapse id="nav-collapse" is-nav>
      <b-navbar-nav>
        <b-nav-item><router-link class="mr-2" aria-label="home" to="/home"><b-navbar-brand aria-label="home">Home</b-navbar-brand></router-link></b-nav-item>
        <b-nav-item><router-link aria-label="contact" class="mr-2" to="/contact"><b-navbar-brand aria-label="contact">Contact Us</b-navbar-brand></router-link></b-nav-item>
        <b-nav-item v-if="!admin"><router-link aria-label="my bike" class="mr-2" to="/myBikes"><b-navbar-brand aria-label="mybike">myBikes</b-navbar-brand></router-link></b-nav-item>
        <b-nav-item v-if="admin"><router-link aria-label="rents" class="mr-2" to="/rents"><b-navbar-brand aria-label="rents">Rents</b-navbar-brand></router-link></b-nav-item>
        <b-nav-item><router-link aria-label="listbike" class="mr-2" to="/listBike"><b-navbar-brand aria-label="listbike">Bike List</b-navbar-brand></router-link></b-nav-item>
        <b-nav-item v-if="admin"><router-link aria-label="addbike"  class="mr-2" to="/addBike"><b-navbar-brand aria-label="addbike">Add Bike</b-navbar-brand></router-link></b-nav-item>
      </b-navbar-nav>

      <!-- Right aligned nav items -->
      <b-navbar-nav class="ml-auto">
      
          <b-nav-item class="border1"><div class="helo TextBlack">  Welcome: {{fname}} </div>
          <div class="helo TextBlack">  {{lname}} </div>
          <b-icon icon="person-circle" font-scale="1.7"></b-icon></b-nav-item>
        
        <b-nav-item v-if="admin"><b-button @click="confirmSeed" class="ml-2" variant="light">Load Sample Bikes</b-button></b-nav-item>
        <b-nav-item ><b-button @click="logout" class="ml-2" variant="light">LogOut</b-button></b-nav-item>
      </b-navbar-nav>
    </b-collapse>
  </b-navbar>
</div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'Landing',
    data(){
        return{
            lname: '',
            fname: '',
            admin: false
        }
    },
    created(){
        this.admin =  (localStorage.getItem('admin') === 'true');
    },
    mounted(){
        axios.get('http://localhost:3000/user/profile',{headers: {token: localStorage.getItem('token')}})
        .then(res => {
            console.log(res);
            this.fname = res.data.user.fname;
            this.lname = res.data.user.lname;
        })
    },
    methods:{
        logout(){
            axios.post('http://localhost:3000/auth/logout',{refreshToken: localStorage.getItem('refreshToken')})
            .then(res => {
                console.log(res);
            })
            localStorage.clear();
            this.$router.push('/login');
        }
      ,
      confirmSeed(){
        this.$bvModal.msgBoxConfirm('Load example bikes to the database? This will add sample bikes if database is empty.', {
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
            axios.post('http://localhost:3000/bike/seed',{}, {headers:{token: localStorage.getItem('token')}})
            .then(res => {
              let msg = res.data && res.data.message ? res.data.message : 'Seed completed';
              if (res.data && res.data.result) {
                const r = res.data.result;
                const counts = [];
                if (r.bikes) counts.push(`bikes:${r.bikes.length}`);
                if (r.users) counts.push(`users:${r.users.length}`);
                if (r.messages) counts.push(`messages:${r.messages.length}`);
                if (r.rents) counts.push(`rents:${r.rents.length}`);
                if (counts.length) msg += ' (' + counts.join(', ') + ')';
              }
              const data = { variant: 'success', message: msg, dismissSecs: 5 }
              this.$emit('inputData', data);
              this.$router.push('/listBike').catch(() => {});
            })
            .catch(err => {
              const data = { variant: 'warning', message: err.response && err.response.data && err.response.data.message ? err.response.data.message : 'Error loading sample data', dismissSecs: 5 }
              this.$emit('inputData', data);
            })
          }
          })
          .catch(err => console.log(err))
      }
    }
}
</script>
<style scoped>
a div{
  color: black !important;
}




</style>