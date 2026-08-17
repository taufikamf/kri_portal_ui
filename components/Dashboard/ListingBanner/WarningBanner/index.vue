<template>
  <section class="banner-warning gradient-warning">
    <section class="main-banner" @click="warningTab">
      <nuxt-img class="legal" src="/icon/warning-legal.svg" alt="warning" />
      <p>
        Waspadai penipuan pihak-pihak yang mengaku sebagai KunciCoin. &nbsp;
        <strong><u>Selengkapnya.</u></strong>
      </p>
    </section>
  </section>
</template>

<script>
export default {
  name: "WarningBanner",
  methods: {
    warningTab() {
      this.$router.push({ path: "/legal-statement" });
    },
  },
};
</script>

<style scoped>
.banner-warning {
  width: 1180px;
  height: 90px;
  margin: 0 auto;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  display: flex;
  justify-content: center;
  gap: 20px;
  cursor: pointer;
}

.banner-warning > .main-banner > .legal {
  width: 40px;
  height: 40px;
  margin-right: 18px;
}

.banner-warning > .main-banner {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}

.banner-warning > .main-banner > p {
  display: flex;
  font-weight: normal;
  font-size: 20px;
  line-height: 150%;
  display: flex;
  align-items: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.banner-warning > .main-banner > p > img {
  margin-left: 10px;
}

@media only screen and (max-width: 640px) {
  .banner-warning {
    display: none;
  }
}
</style>
