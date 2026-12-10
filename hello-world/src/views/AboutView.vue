<template>
  <header>Day la trang web vue dau tien</header>

  <main>
    <button @click="xuat">Xuat tinh</button>
    <input type="text" v-model="inputValue" placeholder="Nhap vao day" />
  </main>

  <div class="about">
    <h1>This is an about page Hieu yu bach</h1>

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
    xuat() {
      console.log("Hello, Vue!");
    }
  }
}
</script>
