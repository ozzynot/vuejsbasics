<template>
  <h1>{{ message }}</h1>
  <img v-bind:src = "imageUrl" alt="" />
<!-- First verbose way -->
  <br />
  <img :src = "imageUrl" alt="" />
<!-- Second nonverbose way -->

  <button @click="changeImg">Change image</button>
  <hr />
  <input type="text" :value="defaultInputText" />
  <hr />
  <p :class="className">Harry Potter</p>
<!-- CSS class in a variable -->

  <p :class="{inactive: isInactive, center: isCenter}">Harry Potter</p>
<!-- ^classes depend on the js boolean value from below's definition -->

  <p :class="['active', 'center']">Harry Potter</p>
<!-- Can put an array in vbind -->
</template>

<script setup>
import { ref } from "vue";
let message = 'Hello v-bind!'

let imageUrl = ref('/public/img/banner_1.jpg')

function changeImg() {
  imageUrl.value = '/public/img/banner_2.jpg'
}

let defaultInputText = 'Write something here...'

let className = 'active'

let isInactive = ref(false)
let isCenter = ref(false)
</script>

<style scoped>
img {
  max-width: 300px;
}

.active {
  color: green;
}

.inactive {
  color: red;
  text-decoration: line-through;
}

.center {
  text-align: center;
}

</style>