<template>
  <h1>{{ message }}</h1>
  <div style="background-color: aqua; padding: 10px; margin: 20px;">
    <h2 ref="title">This is the component1 component</h2>
  </div>
</template>

<script setup>
import {onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, ref, watch} from "vue";

console.log('component1 is setup')

onBeforeMount(() => {
  console.log('component1 is before mount')
})

onMounted(() => {
  console.log('component1 is mounted')
})

onBeforeUpdate(() => {
  console.log('component1 is before update')
})

onUpdated(() => {
  console.log('component1 is updated')
})

onBeforeUnmount(() => {
  console.log('component1 is before unmount')
})

onUnmounted(() => {
  console.log('component1 is unmounted')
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