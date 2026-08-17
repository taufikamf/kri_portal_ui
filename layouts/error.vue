<template>
  <div class="container-error">
    <Navbar />

    <div class="content-error" v-if="error.statusCode === 404">
      <img src="/illustration/404.png" alt="Page Not Found" />
      <h1>Lah.. Halamannya ilang</h1>
      <p>Biar kami yang cari, kamu rebahan aja</p>

      <button class="button-error" @click="() => $router.push({ path: '/' })">
        Kembali ke Beranda
      </button>
    </div>

    <div class="content-error" v-else>
      <img src="/illustration/500.png" alt="Page Not Found" />
      <h1>Yah.. Servernya Error nih</h1>
      <p>Tenang, segarin halaman biar errornya hilang</p>

      <button class="button-error" @click="onRefresh">Segarkan Halaman</button>
    </div>
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";

export default {
  props: ["error"],
  components: { Navbar },
  methods: {
    onRefresh() {
      window.location.reload();
    },
  },
};
</script>

<style scopped>
.container-error {
  background: #1a202c;
  min-height: 100vh;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
}

.content-error {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
}

.content-error h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #ffffff;
  margin-bottom: 10px;
}

.content-error > img {
  width: 300px;
  height: 300px;
}

.content-error p {
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.button-error {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  color: #fff;
  text-align: center;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;
  height: 48px;
  margin-top: 40px;
  width: 400px;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .button-error {
    border-radius: 12px;
    position: fixed;
    bottom: 25px;
    width: calc(100vw - 50px) !important;
  }

  .content-error h1 {
    font-size: 20px;
    letter-spacing: 0.003em;
    margin: 0;
  }

  .content-error p {
    font-weight: 400;
    color: #cecece;
  }

  .content-error > img {
    width: 245px;
    height: 245px;
  }
}
</style>
