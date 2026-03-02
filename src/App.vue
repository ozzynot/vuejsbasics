<template>
  <h1>{{ message }}</h1>
  <p>
    What has keys but can't open locks, space but no room, and can't go outside?
  </p>

  <button style="width: 200px" @click="showAnswer = !showAnswer">{{ !showAnswer ? 'Show me the answer' : 'Hide the answer' }}</button>

  <br />

<!--  <div v-if="Math.random() > 0.5">Now you see me</div>-->
<!--  <div v-else>Now you don't</div>-->

  <div v-if="showAnswer">A keyboard!</div>
<!-- Removes div completely when hidden, good for paywalls, real conditional rendering, lazy -->

  <div v-show="showAnswer">A keyboard!</div>
<!-- Hides div when hidden, bad for paywalls -->

</template>

<script setup>
import { ref } from 'vue'

let message = ref('Hello v-if!')

let showAnswer = ref(false)
</script>

<style scoped>

</style>