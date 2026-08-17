<template>
  <div class="layout">
    <div class="container">
      <section class="content">
        <img
          src="/illustration/permintaan-kirim-koin.svg"
          alt="Forgot Password Success"
          class="image"
        />
        <h1>Permintaan Sukses Tercatat</h1>
        <p>
          Permintaan pengiriman koin telah kami terima dan sedang dalam proses.
        </p>
        <Button
          title="Lihat Daftar Transaksi"
          :onClick="() => $router.push({ path: '/wallet/history' })"
        />
      </section>
      <!-- <section class="bottom">
        <p>Butuh bantuan? <a href="">Hubungi kami</a></p>
      </section> -->
    </div>
  </div>
</template>
<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
export default {
  middleware: "auth",
  components: { Navbar, Button },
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
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 325px;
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
.content img {
  width: 180px;
  margin-bottom: 30px;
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
