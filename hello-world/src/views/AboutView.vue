<template>
  <header>This is first vue project</header>

  <main>
    <!-- <button @click="xuat">Xuat tinh</button> -->
    <button @click="demo()">Demo</button>

    <input v-model="hellohieu" type="text" placeholder="type something" />
  </main>

  <div class="about">
    <h1>This is first vue project</h1>
    <p>{{ inputValue }}</p>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>

<script>


export default {
  data() {
    return {
      inputValue: 'hello ves'
    }
  },
  methods: {
    demo1() {
      console.log("Hello, Vue!");
    },

    demo(keyword){
      console.log(keyword);
      this.inputValue = keyword;
    }
  }
}
</script>
