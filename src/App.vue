<template>
  <h1>{{ message }}</h1>
  <button @click="sortUsersByAge">Sort users by age</button>
  <button @click="hideInactiveUsers">Hide inactive users</button>
  <button @click="showFirstTwoUsers">Show first two users</button>

  <ul>
    <li v-for="(user, index) in users" :key="user.id">
      {{ index }} - {{ user.id }} - {{ user.name}} - {{ user.age }} - {{ user.isActive }}
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'

let message = ref('Hello array change detection!')

const users = ref([
    {id: 1001, name: 'John Smith', age: 26, isActive: false},
    {id: 1002, name: 'Tom Doe', age: 16, isActive: false},
    {id: 1003, name: 'Franklin Wong', age: 18, isActive: true},
])

function sortUsersByAge() {
  users.value.sort((a, b) => a.age - b.age)
}

function hideInactiveUsers() {
  // users.value.filter((user) => user.isActive)
  // ^ This is a non mutating method, you should replace the old array with a new array
  users.value = users.value.filter((user) => user.isActive)
  // Assigns to existing array, Gets rid of other users from array completely in browser console
}

function showFirstTwoUsers() {
  // users.value.slice(0, 2)
  // filter, concat, and slice are non mutating, meaning they return a brand new array
  users.value = users.value.slice(0, 2)
}
</script>

<style scoped>
.inactive {
  color: red;
  text-decoration: line-through;
}
</style>