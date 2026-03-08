<template>
<div> 

    <b-navbar toggleable="lg" type="dark" variant="primary" class="p-1 px-3 NavBarColor">
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
  
      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item><router-link class="mr-2" to="/home"><b-navbar-brand>Home</b-navbar-brand></router-link></b-nav-item>
          <b-nav-item><router-link class="mr-2" to="/contact"><b-navbar-brand>Contact Us</b-navbar-brand></router-link></b-nav-item>
        </b-navbar-nav>
  
        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto">
        
          
          <b-nav-item >
            <router-link class="logItems mr-2" to="/signup"><b-button variant="light">Registry</b-button></router-link>
            <router-link class="logItems" to="/login"><b-button variant="light">Login</b-button></router-link>  
          </b-nav-item>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
  </template>