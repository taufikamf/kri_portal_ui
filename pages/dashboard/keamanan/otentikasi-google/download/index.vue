<template>
  <div class="layout">
    <!-- <div class="container">
      <Header title="Download & Install" :onBack="() => $router.go(-1)" />

      <img src="/icon/wallet/ga.png" alt="Google Authenticator" class="image" />

      <p class="subtitle">
        Silahkan download aplikasi Google Authenticator lalu klik “Hubungkan”
        untuk mengaktifkan.
      </p>

      <button
        class="button"
        @click="
          $router.push({
            path: '/dashboard/keamanan/otentikasi-google/connect',
          })
        "
      >
        Hubungkan
      </button>

      <div class="download">
        <p>Download di sini</p>
        <div>
          <a
            href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/icon/wallet/ga-android.png" alt="Google Play" />
          </a>
          <a
            href="https://apps.apple.com/us/app/google-authenticator/id388497605"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/icon/wallet/ga-ios.png" alt="App Store" />
          </a>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
// import Header from "@/components/Wallet/Header";

// export default {
//   middleware: "auth",
//   components: { Header },
//   data() {
//     return {};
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
  align-items: center;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.image {
  margin-top: calc(67px + 60px);

  height: 112px;
  width: 112px;
}

.subtitle {
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;

  margin-top: 38px;
  padding: 0 25px;
}

.button {
  margin-top: 38px;

  width: 325px;
  height: 40px;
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

.download {
  margin-top: 38px;

  display: flex;
  flex-direction: column;
  gap: 16px;
}

.download > p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;

  text-align: center;
}

.download > div {
  display: flex;
  gap: 8px;
}

.download > div img {
  height: 44px;
  width: 130px;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }
} */
</style>
