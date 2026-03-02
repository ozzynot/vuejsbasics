<!--vs-model can only be used with text, password, checkbox, radio, select, or textarea elements-->

<template>
  <h1>{{ message }}</h1>
  <h1>Welcome, {{ formData.name }}</h1>
  <form action="">
    <div>
      <span>Name:</span>
      <span>
        <input type="text" v-model.lazy="formData.name" />
<!--   From inputEvent to changeEvent, no longer updates with every character, now its every time box is out of focus     -->
      </span>
    </div>
    <div>
      <span>Gender:</span>
      <span>
        <input type="radio" id="male" value="M" v-model="formData.gender" />
        <label for="male">M</label>
        <input type="radio" id="female" value="F" v-model="formData.gender" />
        <label for="female">F</label>
      </span>
    </div>
    <div>
      <span>Age:</span>
      <span>
        <input type="text" id="age" v-model.number="formData.age" />
<!--   Acts like parseInt     -->
      </span>
    </div>
    <div>
      <span>Hobbies:</span>
      <input type="checkbox" value="basketball" v-model="formData.hobbies" />
      <label for="basketball">Basketball</label>
      <input type="checkbox" value="football" v-model="formData.hobbies" />
      <label for="football">Football</label>
      <input type="checkbox" value="js" v-model="formData.hobbies" />
      <label for="js">JavaScript</label>
    </div>
    <div>
      <span>Profession:</span>
      <select v-model="formData.profession">
        <option value="">Please select one</option>
        <option value="1">Software Engineer</option>
        <option value="2">Data Scientist</option>
        <option value="3">Product Manager</option>
        <option value="4">Professor</option>
      </select>
    </div>
    <div>
      <span>Description:</span>
      <textarea v-model.trim="formData.desc" @keydown.enter="submitForm"></textarea>
<!--   Trims/cleans up text box when out of focus   -->
    </div>
    <div>
      <input type="reset" value="Reset" @click="resetForm" />
      <input type="submit" value="Submit" @click.prevent="submitForm" />
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'

let message = ref('Hello, v-model!')

let formData = ref( {
  name: '',
  gender: '',
  age: '',
  hobbies: [],
  profession: '',
  desc: ''
})

function resetForm() {
  formData.value = {
    name: '',
    gender: '',
    age: '',
    hobbies: [],
    profession: '',
    desc: ''
  }
}
// Sets all to blank

function submitForm() {
  console.log(JSON.stringify(formData.value))
}
// Use .value, we don't want to send ref value
</script>

<style scoped>
form {
  padding: 20px;
}

form div {
  height: 40px;
  line-height: 40px;
}

form div span {
  display: inline-block;
  width: 100px;
}
</style>