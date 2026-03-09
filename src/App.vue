<template>
  <h1>{{ message }}</h1>
  <div class="card">
    <h2 ref="title">This is the app component</h2>
    <h2>Number: {{ number }}</h2>
    <button @click="number++">Increment number by one</button>
    <button @click="isShow = !isShow">Toggle component1</button>
    <component1 v-if="isShow"></component1>
  </div>
</template>

<script setup>
import {onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, ref, watch} from "vue";

import component1 from './component1.vue'

let message = ref('Hello lifecycle hooks!')

let number = ref(1)
let title = ref()

let isShow = ref(true)

console.log('App component is setup')

onBeforeMount(() => {
  console.log('App component is before mount')
  console.log(number.value)
  console.log(title.value)
})

onMounted(() => {
  console.log('App component is mounted')
  console.log(title.value)
})

// DOM changes trigger the following:

onBeforeUpdate(() => {
  console.log('App component is before update')
//   Good for capturing information on current DOM before a change
})

onUpdated(() => {
  console.log('App component is updated')
//   Fetching data from remote APIs, apply plugins, focus elements, animations, measure performance
})

onBeforeUnmount(() => {
  console.log('App component is before unmount')
//   Clean up timers, DOM event listeners, server connections
})

onUnmounted(() => {
  console.log('App component is unmounted')
})

watch(number, () => {
  console.log('Number changes')
})
</script>

<style scoped>
.card {
  background-color: purple;
  color: white;
  padding: 20px 10px;
  margin-bottom: 10px;
}
</style>