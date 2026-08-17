<template>
  <div class="header-wrapper">
    <div class="header">
      <img src="/icon/m-arrow-left.svg" alt="Back" @click="onBack" />
      <h1>{{ title }}</h1>
      <section style="width: 24px; height: 24px" />
    </div>
  </div>
</template>

<script>
export default {
  props: { title: String, onBack: Function },
};
</script>

<style scoped>
.header-wrapper {
  width: 480px;
  position: fixed;
  background: #27303f;
}

.header {
  height: 60px;
  width: 100%;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 20px;

  border-bottom: 0.5px solid #5b6068;
}

.header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}

.header img {
  cursor: pointer;
}

.header img:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .header-wrapper {
    width: 100%;
  }
}
</style>
