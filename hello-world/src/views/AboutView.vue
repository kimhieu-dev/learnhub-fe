<template>
  <header>This is first vue project</header>

  <main>
    <button @click="hello(' Hello ')">say hello</button>
  </main>

  <div class="about">
    <h1>result after add hello:</h1>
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
      inputValue: ''
    }
  },
  methods: {
    hello(keyword){
      console.log(keyword);
      this.inputValue += keyword;
    }
  }
}
</script>
