<template>
  <div class="layout">
    <!-- <div class="container">
      <Header title="Keamanan" :onBack="() => $router.go(-1)" />

      <div class="list">
        <section
          class="list-item"
          @click="
            $router.push({ path: '/dashboard/keamanan/otentikasi-email' })
          "
        >
          <div>
            <p>Otentikasi Email</p>
          </div>
          <div>
            <img
              src="/icon/wallet/green-checklist.svg"
              alt="Sudah verifikasi"
            />
            <p style="color: #04b200">Sudah verifikasi</p>
            <img src="/icon/wallet/chevron-right.svg" alt="Otentikasi Email" />
          </div>
        </section>
        <section
          class="list-item"
          @click="
            $router.push({ path: '/dashboard/keamanan/otentikasi-google' })
          "
        >
          <div>
            <p>Otentikasi Google</p>
          </div>
          <div>
            <img src="/icon/wallet/red-info.svg" alt="Belum verifikasi" />
            <p style="color: #fa827c">Belum verifikasi</p>
            <img src="/icon/wallet/chevron-right.svg" alt="Otentikasi Google" />
          </div>
        </section>

        <section class="list-item" @click="onChangePassword">
          <div>
            <p>Ubah Password</p>
          </div>
          <div>
            <img src="/icon/wallet/chevron-right.svg" alt="Ubah Password" />
          </div>
        </section>
      </div>
    </div>
    <SpinnerWallet v-if="isLoading" /> -->
  </div>
</template>

<script>
// import Header from "@/components/Wallet/Header";
// import SpinnerWallet from "@/components/Wallet/SpinnerWallet";

// export default {
//   middleware: "auth",
//   components: { Header, SpinnerWallet },
//   data() {
//     return {};
//   },
//   computed: {
//     isLoading() {
//       return this.$store.state.isLoading;
//     },
//   },
//   mounted() {
//     this.$store.commit("set", false);
//   },
//   methods: {
//     async onChangePassword() {
//       try {
//         this.$store.commit("set", true);
//         await this.$axios.post("/user/forgot-password", {
//           email: this.$auth.user.email,
//         });
//         this.$store.commit("set", false);
//         this.$router.push({ path: "/change-password/otp" });
//       } catch (error) {
//         this.$store.commit("set", false);
//         this.$router.push({
//           path:
//             "/error?path=" +
//             Buffer.from(window.location.href).toString("base64"),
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

.list {
  margin-top: calc(60px + 38px);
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
  cursor: pointer;
  transition: 300ms;
}

.list-item:hover {
  opacity: 0.7;
}

.list-item > div:last-child {
  display: flex;
  gap: 10px;
}

.list-item > div > p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.list-item > div:first-child > p {
  color: #ffffff;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }
} */
</style>
