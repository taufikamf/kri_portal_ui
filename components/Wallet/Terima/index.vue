<i18n>
{
  "en": {
    "Jaringan Wallet": "Mainnet Address",
    "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin.": "Make sure the mainnet you choose is suitable with the mainnet of wallet’s destination, to prevent the lost of coin.",
    "SCAN KODE":"SCAN CODE",
    "Alamat Wallet":"Wallet Address",
    "Berhasil disalin.": "Copied."
  },
  "id": {
    "Jaringan Wallet": "Jaringan Wallet",
    "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin.": "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin.",
    "SCAN KODE":"SCAN KODE",
    "Alamat Wallet":"Alamat Wallet",
    "Berhasil disalin.": "Berhasil disalin."
  }
}
</i18n>

<template>
  <div class="terima-container">
    <div class="input-group">
      <p class="label-input">{{ $t("Jaringan Wallet") }}</p>
      <div @click="terima.onShowJaringan = true">
        <p>{{ terima.selectedNetwork.name }}</p>
        <img src="/icon/wallet/chevron-down.svg" alt="Select Network" />
      </div>
      <p class="caution-label">
        {{
          $t(
            "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin."
          )
        }}
      </p>
    </div>

    <div class="qr-section">
      <p>{{ $t("SCAN KODE") }}</p>

      <div>
        <qrcode-vue
          :value="terima.selectedNetwork.address.address"
          size="195"
          level="H"
        />
      </div>
    </div>

    <div class="input-group">
      <p class="label-input">{{ $t("Alamat Wallet") }}</p>

      <section style="align-items: center">
        <p>{{ terima.selectedNetwork.address.address }}</p>
        <div>
          <img
            src="/icon/wallet/copy.svg"
            alt="Salin Alamat Wallet"
            @click="() => onCopy(terima.selectedNetwork.address.address)"
          />
        </div>
      </section>
    </div>

    <div
      class="modal-wrapper"
      :style="`display: ${terima.onShowJaringan ? 'flex' : 'none'}`"
    >
      <div class="modal-bg" @click="terima.onShowJaringan = false" />
      <div class="select-modal">
        <div class="select-header">
          <section style="height: 24px; width: 24px" />
          <h1>Jaringan Wallet</h1>
          <img
            src="/icon/wallet/close.svg"
            alt="Pilih Jaringan"
            @click="terima.onShowJaringan = false"
          />
        </div>

        <section class="m-divider" style="width: 100%; margin-top: 20px" />

        <div class="select-list">
          <div
            :class="
              terima.selectedNetwork.name === item.name
                ? 'select-modal-card-active'
                : 'select-modal-card'
            "
            v-for="item in terima.networks"
            :key="item.name"
            @click="terima.selectedNetwork = item"
          >
            <div>
              <p>{{ item.name }}</p>
              <p>
                <!-- Fee :
                {{
                  item.fee.toLocaleString("id-ID", {
                    minimumFractionDigits: 6,
                    maximumFractionDigits: 9,
                  })
                }} -->
              </p>
            </div>
            <img
              :src="
                terima.selectedNetwork.name === item.name
                  ? '/icon/wallet/checkbox-active.svg'
                  : '/icon/wallet/checkbox.svg'
              "
              :alt="item.name"
            />
          </div>

          <div class="select-modal-card" style="opacity: 0.5; cursor: default">
            <div>
              <p>SOL</p>
              <p>Coming Soon</p>
            </div>
            <img src="/icon/wallet/checkbox.svg" alt="Coming Soon" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import QrcodeVue from "qrcode.vue";
import copy from "copy-to-clipboard";
import { getAddressByWalletType } from "@/utils/wallet";

export default {
  components: {
    QrcodeVue,
  },
  data: () => ({
    terima: {
      onShowJaringan: false,
      networks: [],
      selectedNetwork: { name: "", fee: "", address: { address: "" } },
      address: {
        actual_balance: 0,
        address: "",
        wallet_type: "",
        balance: 0,
        id: 0,
      },
    },
  }),
  methods: {
    onCopy(value) {
      copy(value);
      this.$toasted
        .show(this.$t("Berhasil disalin."), {
          className: "toast-success",
        })
        .goAway(1000);
    },
  },
  async beforeMount() {
    try {
      this.$store.commit("set", true);
      const response = await this.$axios.get("/wallet/network");
      const networks = [];

      for (const key in response.data) {
        if (response.data.hasOwnProperty(key)) {
          networks.push({
            name: key,
            fee: response.data[key],
            address: getAddressByWalletType(this.$auth.user.addresses, key),
          });
        }
      }
      this.terima.networks = [networks[1]];
      this.terima.selectedNetwork = networks[1];
      this.$store.commit("set", false);
    } catch (error) {
      this.$store.commit("set", false);
      this.$router.push(
        this.localePath({
          path:
            "/error?path=" +
            Buffer.from(window.location.href).toString("base64"),
        })
      );
    }
  },
};
</script>

<style scoped>
.terima-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  padding-top: 108px;
}

.input-group {
  margin-top: 25px;
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-group .label-input {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.input-group > div,
.input-group input {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;

  width: 100%;
  height: 44px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid #cecece;
  border-radius: 12px;
  cursor: pointer;
  outline: none;

  color: #fff;
}

.caution-label {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.input-group > div > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #fff;
}

.input-group > div > img {
  height: 24px;
  width: 24px;
}

.input-group > section {
  display: flex;
  justify-content: space-between;
}

.input-group > section > p {
  width: calc(480px - 50px - 15px - 44px);
  word-wrap: break-word;

  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.input-group > section > div {
  width: 44px;
  height: 44px;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.input-group > section > div:hover {
  opacity: 0.7;
}

.qr-section {
  margin-top: 25px;

  display: flex;
  flex-direction: column;
  gap: 15px;
}

.qr-section p {
  text-align: center;
  font-weight: 500;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.qr-section div {
  height: 215px;
  margin: 0 auto;
  padding: 5px;
  border-radius: 5px;

  background: #fff;
  overflow: hidden;
}

.modal-bg {
  position: absolute;
  height: 100%;
  width: 100%;

  z-index: 999;
}

.modal-wrapper {
  width: 480px;
  height: 100vh;

  top: 0;

  position: fixed;

  flex-direction: column;
  justify-content: flex-end;

  background: rgb(0, 0, 0, 0.6);
}

.select-modal {
  background: var(--bg-container);
  width: 480px;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  padding: 20px 25px;
  animation: fadeInBottom 0.3s;
  position: fixed;
  bottom: 0;
  z-index: 99999;
}

@keyframes fadeInBottom {
  from {
    opacity: 0;
    transform: translateY(100%);
  }
  to {
    opacity: 1;
  }
}

.select-header {
  display: flex;
  justify-content: space-between;
}

.select-header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.select-header img {
  cursor: pointer;
  transition: 300ms;
}

.select-header img:hover {
  opacity: 0.7;
}

.select-list {
  margin-top: 20px;

  display: flex;
  flex-direction: column;
  gap: 20px;
}

.select-list > button {
  width: 100%;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  border: 1px solid #ffffff;
  background: none;
  box-sizing: border-box;
  filter: drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.1));
  border-radius: 8px;

  letter-spacing: 0.003em;
  color: #ffffff;

  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
}

.select-modal-card {
  cursor: pointer;
}

.select-modal-card,
.select-modal-card-active {
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.05);

  display: flex;
  justify-content: space-between;
  border: 1px solid #5f5f5f;

  box-sizing: border-box;
  border-radius: 12px;
}

.select-modal-card-active {
  background: rgba(154, 125, 255, 0.15);
  border: 1px solid #a692ed;
}

.select-modal-card > div > p:first-child,
.select-modal-card-active > div > p:first-child {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.003em;
}

.select-modal-card > div > p:last-child,
.select-modal-card-active > div > p:last-child {
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 0.003em;
  color: #cecece;
}

.select-modal > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

@media only screen and (max-width: 640px) {
  .input-group > section > p {
    width: calc(100vw - 50px - 15px - 44px);
  }

  .header-wrapper,
  .select-modal,
  .modal-wrapper {
    width: 100%;
  }
}
</style>
