<template>
  <div class="layout">
    <div class="container">
      <main class="content">
        <nuxt-img
          src="/illustration/refund-02.png"
          alt="Not Found"
          class="image"
        />

        <h1 class="title">Not Found</h1>
        <p class="description">
          Sorry, we could not find the page you requested.
        </p>
      </main>
    </div>
  </div>
</template>
<script>
export default {
  head() {
    return {
      title: "Not Found",
    };
  },
};
</script>

<style scoped>
.layout {
  background-color: #384152;
  min-height: 100vh;
}

.container {
  width: 480px;
  margin: 0 auto;
  color: #fff;
  font-family: "Poppins", sans-serif;
  min-height: 100vh;
  background-color: #1a202c;

  display: flex;
  flex-direction: column;
}
</style>

<style scoped>
.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  padding: 30px;
  gap: 20px;
}

.image {
  width: 200px;
  height: 200px;
}

.title {
  font-weight: 550;
  font-size: 20px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}

.description {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .container {
    width: 100vw;
  }
}
</style>
