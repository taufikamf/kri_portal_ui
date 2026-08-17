<template>
  <div class="layout">
    <div class="container">
      <main class="content">
        <nuxt-img
          src="/illustration/refund-02.png"
          alt="Magic Link Expired"
          class="image"
        />

        <h1 class="title">Link Expired</h1>
        <p class="description">
          Oops.. The link is no longer valid.Please revalidate your email to get
          another magic link.
        </p>
        <Button
          title="Revalidate Email"
          :onClick="() => $router.push({ path: `/refund?slug=${slug}` })"
        />
      </main>
    </div>
  </div>
</template>

<script>
export default {
  head() {
    return {
      title: "Link Expired",
    };
  },
  data: () => ({
    slug: "",
  }),
  beforeMount() {
    this.slug = this.$route.query.slug || "";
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
