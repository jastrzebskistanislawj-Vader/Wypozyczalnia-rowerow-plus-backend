<template>
<div class="fluid">


  <div class="indexBox">
    
    <div class="textBoxIndex">
           <h1>HI ther , Rent bike with us</h1>
    </div>
    <b-img-lazy v-bind="mainProps" src="https://hips.hearstapps.com/hmg-prod.s3.amazonaws.com/images/allbikes-1539286251.jpg?crop=0.985xw:1.00xh;0.00812xw,0&resize=1200:*" alt="Image 2"></b-img-lazy>
        <div>
        <b-jumbotron header="Bikes Rental" lead="Welcome in our Rental ">
            <p>You cen rent any bike you like here , so go and make your free account. With us you can use drive a bike , every day.</p>
            <router-link class="mr-2" to="/signup"><b-button variant="primary">Join Us</b-button></router-link>
        </b-jumbotron>
        </div>
    <b-img-lazy v-bind="mainProps" src="https://ychef.files.bbci.co.uk/1376x774/p07phq4b.jpg" alt="Image 3"></b-img-lazy>
    <div class="textBoxIndex">
            our bikes are the best, you can easy rent one and try. 
            If you want to return your bike, click return and all is done. 
            Think about your health and rent bike :)
    </div>
    <b-img-lazy v-bind="mainProps" src="https://i.nextmedia.com.au/Utils/ImageResizer.ashx?n=https%3a%2f%2fi.nextmedia.com.au%2fNews%2f0_0_0_0_70__News_AMB178-CanyonCheckWEB-16.jpg&h=630&w=1120&c=1&s=1" alt="Image 1"></b-img-lazy>
    <div>
          <b-jumbotron  border-variant="dark">
            <template #header>Ouer History</template>
            
            <template #lead>
              <hr class="my-4">
              BestBike is a company founded in 1920 that specializes in the sale of bicycles. Its origins date back to a time when the bicycle was one of the main modes of transportation and was popular among people of all ages. BestBike was founded by enthusiastic bicycle enthusiasts who wanted to share their passion with others and help people find the right bicycles for their needs. The company quickly gained a loyal customer base due to its high-quality equipment and professional service. Since then, BestBike has become one of the leaders in the bicycle industry and is well-respected among cyclists worldwide.
            </template>

          </b-jumbotron>
    </div>
  </div>
</div>
</template>

<script>
  export default {
    data() {
      return {
        mainProps: {
          center: true,
          fluidGrow: true,
          blank: true,
          blankColor: '#bbb',
          width: 600,
          height: 400,
          class: 'my-5'
        }
      }
    },
    methods: {
    }
  }
</script>