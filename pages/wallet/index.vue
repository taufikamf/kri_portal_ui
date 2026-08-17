<i18n>
{
  "en": {
    "Terima": "Receive",
    "Kirim": "Send"

  },
  "id": {
    "Terima": "Terima",
    "Kirim": "Kirim"
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <div class="header-wrapper">
        <div class="header">
          <img
            src="/icon/m-arrow-left.svg"
            alt="Back"
            @click="$router.push(localeLocation('/dashboard'))"
          />
          <h1>Kunci Wallet</h1>
          <nuxt-link to="/wallet/history">
            <img
              src="/icon/wallet/history.svg"
              alt="Daftar Transaksi"
              class="m-icon"
            />
          </nuxt-link>
        </div>

        <div class="toggle-menu">
          <div
            :class="activeMenu === 'KIRIM' ? 'menu-active' : 'menu'"
            @click="activeMenu = 'KIRIM'"
          >
            <p>{{ $t("Kirim") }}</p>
          </div>
          <div
            :class="activeMenu === 'TERIMA' ? 'menu-active' : 'menu'"
            @click="activeMenu = 'TERIMA'"
          >
            <p>{{ $t("Terima") }}</p>
          </div>
        </div>
      </div>

      <Kirim v-show="activeMenu === 'KIRIM'" />
      <Terima v-show="activeMenu === 'TERIMA'" />
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import Terima from "@/components/Wallet/Terima";
import Kirim from "@/components/Wallet/Kirim";
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";

export default {
  head() {
    return {
      title: "Wallet | Community",
    };
  },
  middleware: "auth",
  components: {
    Terima,
    Kirim,
    SpinnerWallet,
  },
  data: () => ({
    activeMenu: "KIRIM",
  }),
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  beforeMount() {
    if (this.$auth.user.status_kyc !== "Verified") {
      this.$router.push(this.localePath("/dashboard"));
      return;
    }
    if (this.$route.query["menu"]) {
      this.activeMenu =
        this.$route.query["menu"].toUpperCase() === "TERIMA"
          ? "TERIMA"
          : "KIRIM";
    }
    this.$auth.$storage.removeLocalStorage("wallet-send-payload");
    this.$auth.$storage.removeLocalStorage("wallet-send-network");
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

.header-wrapper {
  width: 480px;
  position: fixed;
  top: 0;

  background: #27303f;
}

.header {
  height: 60px;
  width: 100%;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 20px;

  border-bottom: 0.5px solid #5b6068;
}

.header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}

.header img {
  cursor: pointer;
}

.header img:hover {
  opacity: 0.7;
}

.toggle-menu {
  width: 100%;
  height: 48px;
  display: flex;
  background: #323a49;
}

.toggle-menu div {
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.toggle-menu .menu-active {
  border-bottom: 4px solid #a692ed;
  font-weight: 600;
  color: #a692ed;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper {
    width: 100%;
  }
}
</style>
