<template>
  <div class="layout">
    <!-- <div class="container">
      <Header title="Otentikasi Google" :onBack="() => $router.go(-1)" />

      <p class="subtitle">
        Google Authenticator dapat membantu amankan setiap transaksi Anda
      </p>
      <div class="list">
        <section class="list-item">
          <p>Otentikasi Google</p>
          <section
            class="toggle"
            :style="
              isActiveToggle
                ? 'justify-content: flex-end;background: #BBCCF6'
                : 'background: #cecece'
            "
            @click="onToggle"
          >
            <section />
          </section>
        </section>

        <section class="list-item" v-show="isActiveToggle">
          <p>Ubah Google Authenticator</p>
          <img
            src="/icon/wallet/chevron-right.svg"
            alt="Ubah Google Authenticator"
          />
        </section>
      </div>
    </div> -->
    <!-- <SpinnerWallet v-if="isLoading" /> -->
  </div>
</template>

<script>
// import Header from "@/components/Wallet/Header";

// export default {
//   middleware: "auth",
//   components: { Header },
//   data() {
//     return {
//       isActiveToggle: false,
//     };
//   },
//   methods: {
//     onToggle() {
//       if (this.isActiveToggle) {
//         this.$toasted
//           .show("Otentikasi google tidak dapat dinonaktifkan", {
//             className: "toast-warning",
//           })
//           .goAway(5000);
//       } else {
//         this.$router.push({
//           path: "/dashboard/keamanan/otentikasi-google/download",
//         });
//       }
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

.subtitle {
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;

  margin-top: calc(41px + 60px);
  padding: 0 25px;
}

.list {
  margin-top: 41px;
  padding: 0 25px;

  display: flex;
  flex-direction: column;
  gap: 15px;
}

.list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;

  background: #27303f;
  padding: 15px;
  border-radius: 12px;
}

.list-item:last-child {
  transition: 300ms;
  cursor: pointer;
}

.list-item:last-child:hover {
  opacity: 0.7;
}

.list-item > p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.toggle {
  border-radius: 30px;
  cursor: pointer;
  width: 30px;
  height: 16px;

  display: flex;
  align-items: center;

  padding: 2px;
}

.toggle > section {
  height: 12px;
  width: 12px;
  background: #ffffff;
  display: flex;

  border-radius: 50%;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }
} */
</style>
