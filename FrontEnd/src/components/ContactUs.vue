<template>
    <div class="fluid">
    

      <div class="indexBox">
        <div>
          <label for="tabele" class="h2">Contact us In local store</label><b-icon icon="headset" font-scale="1.7" class="ml-3"></b-icon>
            <b-table :fields="fields" :items="items" foot-clone class="mb-5">
            
            <template #cell(place)="data">
                {{ data.value.city }} {{ data.value.street }}
            </template>

            <template #head(place)="data">
                <span class="text-info">{{ data.label.toUpperCase() }}</span>
            </template>

            <template #foot(place)="data">
                <span class="text-info">{{ data.label }}</span>
            </template>

            <template #foot()="data">
                <i>{{ data.label }}</i>
            </template>
            </b-table>
            

            <label for="tabele" class="h2">Send us mail</label><b-icon icon="headset" font-scale="1.7" class="ml-3" ></b-icon>
            
            <AlertBox ref="AlertBox"/>

            <b-jumbotron  text-variant="info" border-variant="dark" class="p-3"  >
              <div >
                <b-table striped hover :items="itemsEmail" @row-clicked="rowClicked" class="table-borderless EmailTable TextBlack h6" thead-class="d-none">
                  <template v-slot:cell(icon)="data">
                    <b-icon :icon="data.value" font-scale="1.5" class="ml-3"></b-icon>
                  </template>
                  <template v-slot:cell(name)="data">
                    {{ data.item.name }}
                  </template>
                  <template v-slot:cell(email)="data">
                    {{ data.item.email }} 
                  </template>

                  <template #cell(selected)="data">
                    <template v-if="form.shopEmail === data.item.email" class="test">
                      <span aria-hidden="true" class="h5">&check;</span>
                      <span class="sr-only">Selected</span>
                    </template>
                    <template v-else>
                      <span aria-hidden="true">&nbsp;</span>
                      <span class="sr-only">Not selected</span>
                    </template>
                  </template>

                </b-table>
              </div>

              <h3 class="mb-4"> We waiting for your message</h3>
              <div>
                <form ref="form">
                <b-row align-h="between" class="p-0">
                  <b-col cols="6" class="">
                  <b-form-group label="Name:" label-for="first-name-input">
                    <b-form-input required size="sm" class="form-control-sm" v-model="form.firstName" id="first-name-input" />
                  </b-form-group>
                  </b-col>

                  <b-col cols="6" class="">
                  <b-form-group label="Last Name:" label-for="last-name-input">
                    <b-form-input required size="sm" class="form-control-sm" v-model="form.lastName" id="last-name-input" />
                  </b-form-group>
                  </b-col>
                </b-row>
                  <b-form-group label="Ouer E-mail:" label-for="OuerEmail-input">
                    <b-form-input required disabled size="sm" class="form-control-sm" type="email" v-model="form.shopEmail" id="OuerEmail-input" />
                  </b-form-group>
                  <b-form-group label="Your E-mail:" label-for="YourEmail-input">
                    <b-form-input required size="sm" class="form-control-sm" type="email" v-model="form.customerEmail" id="YourEmail-input" />
                  </b-form-group>
                  <b-form-group label="Subject:" label-for="subject-input">
                    <b-form-input required size="sm" class="form-control-sm" v-model="form.subject" id="subject-input" />
                  </b-form-group>
                  <b-form-group label="Message:" label-for="message-textarea">
                    <b-form-textarea required size="sm" class="form-control-sm" v-model="form.message" id="message-textarea" rows="5" />
                  </b-form-group>
                  <b-button variant="primary" @click="SendMessage">Wyślij</b-button>
                  </form>
                </div>
              </b-jumbotron>
        </div>
      </div>
    </div>
    </template>
    
    <script>
    import axios from 'axios'
    import AlertBox from './AlertBox.vue';
      export default {
  components: { AlertBox },
        data() {
          return {
            form: {
              firstName: '',
              lastName: '',
              shopEmail:'office@example.com',
              customerEmail:'',
              message: '',
              subject: ''
            },
            fields: [
            // A column that needs custom formatting
            { key: 'place', label: 'Place' },
            'phone',
            'PlaceNr',
            ],
            items: [
            {  place: { city: 'Siedlce', street: '13 Maja' }, PlaceNr: '456', phone: '425-464-879' },
            {  place: { city: 'Siedlce', street: '11 Listopada' }, PlaceNr: '4a', phone: '879-789-645' },
            {  place: { city: 'Warszawa', street: 'Targowa' }, PlaceNr: '78d', phone: '730-456-879' },
            {  place: { city: 'Warszawa', street: 'Nowa 12' }, PlaceNr: '74e', phone: '627-789-998' }
            ],
            
            itemsEmail: [
              { icon: 'building', name: 'office', email: 'office@example.com' , selected: true},
              { icon: 'bicycle', name: 'service', email: 'service@example.com' ,selected: false},
              { icon: 'bag-plus-fill', name: 'borrowable', email: 'borrowable@example.com' , selected: false}
            ],
          }
        },
        methods: {
          onSubmit() {
      // Obsługa wysłania formularza
          },
          Test(){
            alert('asd')
          },
          rowClicked(item) {
            this.form.shopEmail = item.email
          },
          SendMessage(){
            if (this.$refs.form.reportValidity()) {
              axios.post('http://localhost:5000/sendMessage',{'message': this.form})
              .then(res => {
                console.log(res)
                var data = { 
                        variant: 'success',
                        message: 'Your message was succesfully sended to '+this.form.shopEmail,
                        dismissSecs: 5,
                    }
                this.$refs.AlertBox.updateMessage(data)
              })
              .catch(err => {
                  console.log(err)
              });
            } else {
              console.log('Form is not valid')
            }
            
          },
        }
      }
    </script>

    <style>
    .EmailTable{
      cursor: pointer;
    }

    .test{
      border: solid 1px green;
    }
    
    </style>