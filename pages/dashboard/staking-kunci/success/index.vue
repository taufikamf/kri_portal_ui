<i18n>
{
  "en": {
    "Staking KUNCI Berhasil": "Staking KUNCI Success",
    "Staking KUNCI kamu sudah aktif!": "Your staking KUNCI is now active!"
  },
  "id": {
    "Staking KUNCI Berhasil": "Staking KUNCI Berhasil",
    "Staking KUNCI kamu sudah aktif!": "Staking KUNCI kamu sudah aktif!"
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <section class="content">
        <img
          src="/illustration/staking-kunci-success.png"
          alt="Staking KUNCI Berhasil"
          class="image"
        />
        <h1>{{ $t("Staking KUNCI Berhasil") }}</h1>
        <p>{{ $t("Staking KUNCI kamu sudah aktif!") }}</p>
        <section style="flex-grow: 1" />
        <Button
          title="Ok"
          :onClick="() => $router.push({ path: '/dashboard/staking-kunci' })"
        />
      </section>
    </div>
  </div>
</template>
<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
export default {
  components: { Navbar, Button },
  head() {
    return {
      title: "Staking KUNCI Berhasil | Community",
    };
  },
  beforeMount() {
    // if (this.$auth.loggedIn) {
    //   this.$router.push(this.localePath({ path: "/dashboard" }));
    // } else {
    //   this.$router.push(this.localePath({ path: "/login" }));
    // }
  },
};
</script>
<style scoped>
.layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}
.container {
  position: relative;
  width: 480px;
  min-height: 100vh;
  margin: 0 auto;
  background: #1a202c;
  font-family: "Poppins", sans-serif;
  color: white;
}
.content {
  width: 100%;
  display: flex;
  align-items: center;
  flex-direction: column;

  padding: 25px;
  min-height: 100vh;
}
.image {
  width: 245px;
  height: 245px;
  margin-top: 20vh;
}
.content h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  margin-bottom: 12px;
  /* identical to box height, or 30px */
  letter-spacing: 0.003em;
  /* Grayscale/1O */
  color: #ffffff;
  text-align: center;
  letter-spacing: 0.03em;
}

.content p {
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 140%;
  margin-bottom: 40px;
  /* or 20px */
  text-align: center;
  letter-spacing: 0.003em;
  /* Grayscale/5O */
  color: #cecece;
}
.container .bottom {
  margin-bottom: 0;
  position: absolute;
  bottom: 25px;
  left: 50%;
  margin-right: -50%;
  transform: translate(-50%, -50%);
}
.container .bottom p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  /* identical to box height, or 18px */
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}
@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }
}
</style>
