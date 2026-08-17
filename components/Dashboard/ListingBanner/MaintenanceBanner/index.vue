<template>
  <section class="banner-warning gradient-maintenance-kri">
    <section class="main-banner">
      <nuxt-img class="legal" src="/icon/maintenance-kri.svg" alt="warning" />
      <p>
        <strong>Mohon maaf, &nbsp;</strong> website dalam pemeliharaan. Fitur di
        KRI tidak dapat digunakan hingga 5 April 2022.
      </p>
    </section>
  </section>
</template>

<script>
export default {
  name: "MaintenanceBanner",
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
  font-size: 17px;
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
