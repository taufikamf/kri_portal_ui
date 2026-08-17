<i18n>
{
  "en": {
    "Alamat Baru": "New Address",
    "Alamat Wallet": "Wallet Address"
  },
  "id": {
    "Alamat Baru": "Alamat Baru",
    "Alamat Wallet": "Alamat Wallet"
  }
}
</i18n>

<template>
  <div
    class="modal-wrapper"
    :style="`display: ${isShowProp.alamat ? 'flex' : 'none'}`"
  >
    <div class="modal-bg" @click="isShowProp.alamat = false" />
    <div class="select-modal">
      <div class="select-header">
        <section style="height: 24px; width: 24px" />
        <h1>{{ $t("Alamat Wallet") }}</h1>
        <img
          src="/icon/wallet/close.svg"
          alt="Pilih Alamat"
          @click="isShowProp.alamat = false"
        />
      </div>

      <section class="m-divider" style="width: 100%; margin-top: 20px" />

      <div class="select-list">
        <div
          class="select-modal-card"
          v-for="address in addresses"
          @click="
            () => {
              send.selectedAddress = address;
              isShowProp.alamat = false;
            }
          "
          :key="address.label"
          :class="`select-modal-card${
            address.label === send.selectedAddress.label ? '-active' : ''
          }`"
        >
          <div>
            <p>{{ address.label }}</p>
            <p>{{ address.address }}</p>
          </div>
          <img
            :src="`/icon/wallet/checkbox${
              address.label === send.selectedAddress.label ? '-active' : ''
            }.svg`"
            :alt="address.label"
          />
        </div>
      </div>

      <div class="select-list">
        <button @click="isShowProp.tambahAlamat = true">
          <img src="/icon/wallet/plus.svg" :alt="$t('Alamat Baru')" />
          {{ $t("Alamat Baru") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["isShowProp", "send", "addresses"],
};
</script>

<style scoped>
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
  width: 480px;

  border-top-left-radius: 20px;
  border-top-right-radius: 20px;

  padding: 20px 25px;

  animation: fadeInBottom 0.3s;

  background: #27303f;
  position: fixed;
  bottom: 0;
  /* position: relative; */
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
  max-height: 50vh;
  overflow: auto;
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

  cursor: pointer;
}

.select-list > button:hover {
  opacity: 0.7;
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

.select-modal-card > div > p,
.select-modal-card-active > div > p {
  letter-spacing: 0.003em;
  width: calc(480px - 30px - 50px - 24px - 20px);
  word-break: break-word;
}

.select-modal-card > div > p:first-child,
.select-modal-card-active > div > p:first-child {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.select-modal-card > div > p:last-child,
.select-modal-card-active > div > p:last-child {
  font-size: 12px;
  line-height: 18px;
  color: #cecece;
}

.select-modal-card:hover {
  opacity: 0.7;
}

.select-modal-card-active {
  background: rgba(154, 125, 255, 0.15);
  border: 1px solid #a692ed;
  cursor: default;
}

.select-modal-card-active:hover {
  opacity: 1;
}

.select-modal > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.m-divider {
  border-bottom: 0.5px solid #5b6068;
}

@media only screen and (max-width: 640px) {
  .select-modal,
  .modal-wrapper {
    width: 100vw;
  }

  .select-modal-card > div > p,
  .select-modal-card-active > div > p {
    width: calc(100vw - 30px - 50px - 24px - 20px);
  }
}
</style>
