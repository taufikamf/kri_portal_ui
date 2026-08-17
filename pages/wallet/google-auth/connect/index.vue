<template>
  <div class="layout">
    <!-- <div class="container">
      <Header title="Aktifkan Google Auth" :onBack="() => $router.go(-1)" />

      <div style="padding: 0 25px">
        <div class="content">
          <p>
            Pindai kode QR di aplikasi Google Authenticator atau masukan kode
            secara manual.
          </p>
          <div class="qr-section">
            <div>
              <qrcode-vue value="HALkjd234kjLKJen2k9js" size="160" level="H" />
            </div>
            <p>Scan QR Code</p>
          </div>
          <div class="code" @click="onCopy">
            <p>HALkjd234kjLKJen2k9js</p>
            <img src="/icon/wallet/copy.svg" alt="Salin" />
          </div>

          <p style="margin-top: 15px">
            Simpan kode ini dengan baik. Kode ini memungkinkan Anda memulihkan
            Autentikasi Google jika telepon hilang
          </p>
        </div>
      </div>

      <section style="flex-grow: 1" />
      <div class="button-wrapper">
        <button class="button" @click="() => {}">Lanjut</button>
      </div>
    </div> -->
  </div>
</template>

<script>
// import Header from "@/components/Wallet/Header";
// import QrcodeVue from "qrcode.vue";
// import copy from "copy-to-clipboard";

// export default {
//   middleware: "auth",
//   components: {
//     Header,
//     QrcodeVue,
//   },
//   methods: {
//     onCopy() {
//       copy("HALkjd234kjLKJen2k9js");
//       this.$toasted
//         .show("Berhasil disalin", {
//           className: "toast-success",
//         })
//         .goAway(2000);
//     },
//   },
// };
</script>

<style scoped>
/* .layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}

.container {
  position: relative;
  width: 480px;
  min-height: 100vh;

  display: flex;
  flex-direction: column;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.content {
  margin-top: calc(60px + 34px);

  padding: 15px 20px;
  background: #27303f;
  border: 1px solid #666666;
  box-sizing: border-box;
  border-radius: 16px;
}

.content > p {
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}

.content .qr-section {
  margin-top: 35px;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.content .qr-section > div {
  padding: 20px;
  border-radius: 8px;
  background: #fff;

  height: 200px;
  width: 200px;
}

.content .qr-section > p {
  margin-top: 10px;

  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #f2f2f2;
}

.content .code {
  margin-top: 20px;
  height: 45px;
  width: 100%;

  background: #47597d;
  border-radius: 12px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;

  transition: 300ms;
}

.content .code:hover {
  background: #33466b;
}

.content .code > p {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.button-wrapper {
  height: calc(50px + 40px);
  width: 480px;
  padding: 25px;

  position: fixed;
  bottom: 0;
}

.button {
  height: 100%;
  width: 100%;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;

  border: none;
}

@media only screen and (max-width: 640px) {
  .container,
  .button-wrapper {
    width: 100%;
  }
} */
</style>
