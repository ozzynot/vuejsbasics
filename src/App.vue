<template>
  <div class="card">
    <h2>Message: {{ message }}</h2>
    <h2>Number: {{ number }}</h2>
<!--  Use message and number alone here  -->
    <button @click="changeMessageToUpperCase">
      Change message to uppercase
    </button>
    <button @click="incrementNumber">
      Increment number
    </button>
  </div>
  <div class="card">
    <h2>Name: {{ wizard.name }}</h2>
    <h2>Wand: {{ wizard.wand }}</h2>
    <button @click="changeNameToUppercase">Change name to uppercase</button>
    <button @click="changeWandCore">Change wand core</button>
    <button @click="changeWizard">Change wizard</button>
  </div>
  <div class="card">
    <h2>Array: {{ wizards }}</h2>
    <button @click="wizards.push('Draco')">Add a new wizard</button>
<!--  Can add the command here  -->
  </div>
</template>

<script setup>
import {ref} from "vue";

let message = ref('Hello reactivity!')
let number = ref(1)

function changeMessageToUpperCase() {
  message.value = message.value.toUpperCase()
  console.log(message)
}
function incrementNumber() {
  number.value += 1
  console.log(number)
//   Use message.value here
}

let wizard = ref({
  id: 1001,
  name: "Harry Potter",
  house: 'Gryffindor',
  age: 17,
  wand: {
    core: 'Phoenix Feather',
    wood: 'Holly'
  }
})

function changeNameToUppercase() {
  wizard.value.name = wizard.value.name.toUpperCase()
}

function changeWandCore() {
  wizard.value.wand.core = 'Unicorn hair'
}

function changeWizard() {
  wizard.value = {
    id: 1002,
    name: "Hermione",
    house: 'Gryffindor',
    age: 17,
    wand: {
      core: 'Dragon heartstring',
      wood: 'Vine'
    }
  }
}

let wizards = ref(['Harry', 'Hermione', 'Ron'])
</script>

<style scoped>
.card {
  background-color: purple;
  color: white;
  padding: 20px 10px;
  margin-bottom: 10px;
}
</style>