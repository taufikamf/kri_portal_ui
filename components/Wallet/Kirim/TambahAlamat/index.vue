<i18n>
{
  "en": {
    "Bursa": "Exchange",
    "Asal Alamat": "Address origin",
    "Alamat Baru": "New Address",
    "Daftar Bursa": "List of Exchange",
    "Simpan Alamat": "Save Address",
    "Daftar Wallet": "Wallet list",
    "Pilih Jaringan": "Choose Mainnet",
    "Jaringan Wallet": "Choose Mainnet",
    "Masukkan alamat": "Enter wallet address"
  },
  "id": {
    "Bursa": "Bursa",
    "Asal Alamat": "Asal Alamat",
    "Alamat Baru": "Alamat Baru",
    "Daftar Bursa": "Daftar Bursa",
    "Simpan Alamat": "Simpan Alamat",
    "Daftar Wallet": "Daftar Wallet",
    "Pilih Jaringan": "Pilih Jaringan",
    "Jaringan Wallet": "Jaringan Wallet",
    "Masukkan alamat": "Masukkan alamat"
  }
}
</i18n>

<template>
  <div
    class="modal-wrapper"
    :style="`display: ${isShowProp.tambahAlamat ? 'flex' : 'none'}`"
  >
    <div class="modal-bg" @click="isShowProp.tambahAlamat = false" />
    <div class="select-modal-alamat-baru">
      <div class="select-header">
        <section style="height: 24px; width: 24px" />
        <h1>{{ $t("Alamat Baru") }}</h1>
        <img
          src="/icon/wallet/close.svg"
          alt="Close"
          @click="isShowProp.tambahAlamat = false"
        />
      </div>

      <section class="m-divider" style="width: 100%; margin-top: 20px" />

      <p style="margin-top: 20px">{{ $t("Asal Alamat") }}</p>

      <div class="jenis-alamat">
        <div
          :class="
            activeAsal === 'BURSA'
              ? 'jenis-alamat-option-active'
              : 'jenis-alamat-option'
          "
          @click="
            () => {
              activeAsal = 'BURSA';
              tambahAlamat.selectedPlatform = tambahAlamat.bursaList[0];
            }
          "
        >
          <p>{{ $t("Bursa") }}</p>
        </div>
        <div
          :class="
            activeAsal === 'WALLET'
              ? 'jenis-alamat-option-active'
              : 'jenis-alamat-option'
          "
          @click="
            () => {
              activeAsal = 'WALLET';
              tambahAlamat.selectedPlatform = tambahAlamat.walletList[0];
            }
          "
        >
          <p>Wallet</p>
        </div>
      </div>

      <div class="input-group">
        <div
          @click="
            activeAsal === 'BURSA'
              ? (isShow.bursa = true)
              : (isShow.wallet = true)
          "
        >
          <p>{{ tambahAlamat.selectedPlatform.label }}</p>
          <img src="/icon/wallet/chevron-down.svg" alt="Pilih Market" />
        </div>
      </div>

      <div class="input-group">
        <div @click="isShow.walletType = true">
          <p>{{ tambahAlamat.selectedWalletType }}</p>
          <img
            src="/icon/wallet/chevron-down.svg"
            :alt="$t('Pilih Jaringan')"
          />
        </div>
      </div>

      <div class="input-group">
        <input
          type="text"
          placeholder="Label ie. kunci"
          v-model="tambahAlamat.label"
        />
      </div>

      <div class="input-group">
        <input
          type="text"
          :placeholder="$t('Masukkan alamat')"
          v-model="tambahAlamat.address"
        />
      </div>

      <button
        class="button-submit"
        @click="onAdd"
        :disabled="
          tambahAlamat.label === '' ||
          tambahAlamat.address === '' ||
          tambahAlamat.selectedPlatform.code === '' ||
          tambahAlamat.selectedWalletType === 'Choose Mainnet'
        "
      >
        <img src="/icon/wallet/save.svg" :alt="$t('Simpan Alamat')" />
        {{ $t("Simpan Alamat") }}
      </button>
    </div>

    <div
      class="modal-wrapper"
      :style="`display: ${isShow.wallet ? 'flex' : 'none'};z-index: 9999999`"
    >
      <div
        class="modal-bg"
        @click="isShow.wallet = false"
        style="z-index: 999999"
      />
      <div class="select-modal" style="z-index: 9999999">
        <div class="select-header">
          <section style="height: 24px; width: 24px" />
          <h1>{{ $t("Daftar Wallet") }}</h1>
          <img
            src="/icon/wallet/close.svg"
            alt="Pilih Jaringan"
            @click="isShow.wallet = false"
          />
        </div>

        <section class="m-divider" style="width: 100%; margin-top: 20px" />

        <div class="select-list">
          <div
            :class="`select-modal-card${
              item === tambahAlamat.selectedPlatform ? '-active' : ''
            }`"
            v-for="item in tambahAlamat.walletList"
            :key="item.code"
            @click="
              () => {
                isShow.wallet = false;
                tambahAlamat.selectedPlatform = item;
              }
            "
          >
            <div>
              <p>{{ item.label }}</p>
            </div>
            <img
              :src="`/icon/wallet/checkbox${
                item.code === tambahAlamat.selectedPlatform.code
                  ? '-active'
                  : ''
              }.svg`"
              :alt="item.label"
            />
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal-wrapper"
      :style="`display: ${isShow.bursa ? 'flex' : 'none'};z-index: 9999999`"
    >
      <div
        class="modal-bg"
        @click="isShow.bursa = false"
        style="z-index: 999999"
      />
      <div class="select-modal" style="z-index: 9999999">
        <div class="select-header">
          <section style="height: 24px; width: 24px" />
          <h1>{{ $t("Daftar Bursa") }}</h1>
          <img
            src="/icon/wallet/close.svg"
            alt="Pilih Jaringan"
            @click="isShow.bursa = false"
          />
        </div>

        <section class="m-divider" style="width: 100%; margin-top: 20px" />

        <div class="select-list">
          <div
            :class="`select-modal-card${
              item === tambahAlamat.selectedPlatform ? '-active' : ''
            }`"
            v-for="item in tambahAlamat.bursaList"
            :key="item.code"
            @click="
              () => {
                isShow.bursa = false;
                tambahAlamat.selectedPlatform = item;
              }
            "
          >
            <div>
              <p>{{ item.label }}</p>
            </div>
            <img
              :src="`/icon/wallet/checkbox${
                item.code === tambahAlamat.selectedPlatform.code
                  ? '-active'
                  : ''
              }.svg`"
              :alt="item.label"
            />
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal-wrapper"
      :style="`display: ${
        isShow.walletType ? 'flex' : 'none'
      };z-index: 9999999`"
    >
      <div
        class="modal-bg"
        @click="isShow.walletType = false"
        style="z-index: 999999"
      />
      <div class="select-modal" style="z-index: 9999999">
        <div class="select-header">
          <section style="height: 24px; width: 24px" />
          <h1>{{ $t("Pilih Jaringan") }}</h1>
          <img
            src="/icon/wallet/close.svg"
            :alt="$t('Pilih Jaringan')"
            @click="isShow.walletType = false"
          />
        </div>

        <section class="m-divider" style="width: 100%; margin-top: 20px" />

        <div class="select-list">
          <div
            :class="`select-modal-card${
              item === tambahAlamat.selectedWalletType ? '-active' : ''
            }`"
            v-for="item in tambahAlamat.walletTypeList"
            :key="item"
            @click="
              () => {
                tambahAlamat.selectedWalletType = item;
                isShow.walletType = false;
              }
            "
          >
            <div>
              <p>{{ item }}</p>
            </div>
            <img
              :src="`/icon/wallet/checkbox${
                item === tambahAlamat.selectedWalletType ? '-active' : ''
              }.svg`"
              :alt="item"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["isShowProp"],
  data: () => ({
    tambahAlamat: {
      walletList: [
        {
          label: "Kunci wallet",
          code: "KUNCIWALLET",
        },
      ],
      bursaList: [
        { label: "Indodax", code: "INDODAX" },
        { label: "PancakeSwap", code: "PANCAKE" },
        { label: "Others", code: "OTHER" },
      ],
      walletTypeList: ["BEP20"],
      selectedWalletType: "Choose Mainnet",
      selectedPlatform: { label: "Indodax", code: "INDODAX" },
      label: "",
      address: "",
    },
    isShow: {
      wallet: false,
      bursa: false,
      walletType: false,
    },
    activeAsal: "BURSA",
    onShowaWallet: false,
    onShowaBursa: false,
  }),
  methods: {
    async onAdd() {
      try {
        const payload = {
          label: this.tambahAlamat.label,
          address: this.tambahAlamat.address,
          market: this.tambahAlamat.selectedPlatform.code,
          wallet_type: this.tambahAlamat.selectedWalletType,
        };

        this.$auth.$storage.setLocalStorage("new-address-payload", payload);
        const response = await this.$axios.post(
          "/wallet/wallet-withdrawal",
          payload
        );
        this.$auth.$storage.setLocalStorage("new-address-id", response.data.pk);

        this.$router.push(this.localePath("/wallet/new-address/otp"));
      } catch (error) {
        console.log(error);
      }
    },
  },
};
</script>

<style scoped>
.modal-wrapper {
  width: 480px;
  height: 100vh;

  top: 0;

  position: fixed;

  flex-direction: column;
  justify-content: flex-end;

  background: rgb(0, 0, 0, 0.6);
}

.modal-bg {
  position: absolute;
  height: 100%;
  width: 100%;

  z-index: 999;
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

.input-group > div > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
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

.m-divider {
  border-bottom: 0.5px solid #5b6068;
}

.select-modal,
.select-modal-alamat-baru {
  width: 480px;

  border-top-left-radius: 20px;
  border-top-right-radius: 20px;

  padding: 20px 25px;

  animation: fadeInBottom 0.3s;
  background: #27303f;
  position: fixed;
  bottom: 0;
  /* position: relative; */
  z-index: 9999;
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

.select-modal-alamat-baru > p {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.select-modal-alamat-baru > .jenis-alamat {
  margin-top: 15px;
  display: flex;
  gap: 13px;
}

.select-modal-alamat-baru > .jenis-alamat > div {
  padding: 7px 20px;
  border-radius: 20px;
}

.select-modal-alamat-baru > .jenis-alamat > .jenis-alamat-option-active {
  background: #fff;
  border: 1px solid #fff;
}

.select-modal-alamat-baru > .jenis-alamat > .jenis-alamat-option {
  background: #27303f;
  border: 1px solid #777777;
}

.select-modal-alamat-baru > .jenis-alamat > div > p {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.select-modal-alamat-baru > .jenis-alamat > .jenis-alamat-option > p {
  color: #ffffff;
}

.select-modal-alamat-baru > .jenis-alamat > .jenis-alamat-option-active > p {
  color: #3a3a3a;
}

.select-modal-alamat-baru .input-group {
  padding: 0;
}

.button-submit {
  margin-top: 20px;
  height: 40px;
  width: 100%;

  background: transparent;
  border: 1px solid #ffffff;
  box-sizing: border-box;
  filter: drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.1));
  border-radius: 8px;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;

  color: #ffffff;

  display: flex;
  justify-content: center;
  align-items: center;

  gap: 5px;
}

.button-submit:hover:not([disabled]) {
  opacity: 0.7;
  cursor: pointer;
}

.button-submit:disabled {
  opacity: 0.5;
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
  line-height: 140%;
  letter-spacing: 0.003em;
}

.select-modal-card > div,
.select-modal-card-active > div {
  display: flex;
  align-items: center;
}

@media only screen and (max-width: 640px) {
  .select-modal,
  .modal-wrapper,
  .select-modal-alamat-baru {
    width: 100%;
  }
}
</style>
