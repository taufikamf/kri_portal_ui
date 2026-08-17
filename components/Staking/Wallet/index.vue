<i18n>
{
  "en": {
    "Ini adalah jumlah keseluruhan rewards yang didapat dari staking KUNCI, baik yang telah selesai maupun sedang berlangsung.": "The rewards earned from staking KUNCI, either finished staking or ongoing staking, are distributed daily."
  },
  "id": {
    "Ini adalah jumlah keseluruhan rewards yang didapat dari staking KUNCI, baik yang telah selesai maupun sedang berlangsung.": "Ini adalah jumlah keseluruhan rewards yang didapat dari staking KUNCI, baik yang telah selesai maupun sedang berlangsung."
  }
}
</i18n>

<template>
  <div
    class="modal-wrapper"
    :style="`display: ${isShowProp.infoRewards ? 'flex' : 'none'}`"
  >
    <div class="modal-bg" @click="isShowProp.infoRewards = false" />
    <div class="select-modal">
      <div class="select-header">
        <section style="height: 24px; width: 24px" />
        <h1>Add Wallet</h1>
        <img
          src="/icon/wallet/close.svg"
          alt="Pilih Jaringan"
          @click="isShowProp.infoRewards = false"
        />
      </div>

      <section class="m-divider" style="width: 100%; margin-top: 20px" />

      <section style="margin-top: 10px; margin-bottom: 10px">
        <form>
          <div class="input">
            <label for="fullname">{{ $t("Network") }}</label>
            <input
              type="text"
              :placeholder="$t('Network')"
              id="fullname"
              v-model="full_name"
              required
            />
          </div>
          <div class="input">
            <label for="id_card_number">{{ $t("Label Name") }}</label>
            <input
              type="text"
              :placeholder="$t('ie. Indodax, Metamask, etc')"
              id="id_card_number"
              :value="id_card_number"
              @input="onChangeIdCard"
              required
            />
          </div>
          <div class="input">
            <label for="phone_number">{{ $t("Address") }}</label>
            <div class="row">
              <input
                type="text"
                :placeholder="$t('your wallet address')"
                id="phone_number"
                :value="phone_number"
                @input="onChangeNomorHp"
                required
              />
              <img src="/icon/qr-icon.svg" />
            </div>
          </div>
        </form>
      </section>
      <form action="" @submit.prevent="onSubmit">
        <Button :title="$t('Save')" />
      </form>
    </div>
  </div>
</template>

<script>
import Button from "@/components/Button";

export default {
  props: ["isShowProp"],
  components: {
    Button,
  },
  data: () => ({
    full_name: "",
    id_card_number: "",
    phone_number: "",
  }),
  methods: {
    onChangeIdCard() {},
    onChangeNomorHp() {},
    onSubmit() {},
  },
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
  position: relative;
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
  font-family: "Poppins", sans-serif;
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

.input {
  position: relative;
}

.input input {
  width: 100%;
  height: 48px;
  background: #323d4d;
  border: 1px solid #858585;
  color: #fff;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 15px 16px;
  outline: none;
  margin-top: 8px;
  margin-bottom: 10px;
  font-family: "Poppins", sans-serif;
}

.input label {
  font-weight: 350;
  font-size: 14px;
}

.input input:focus {
  border: 1px solid #fff;
}
.select-modal > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.input .row {
  display: flex;
}

.m-divider {
  border-bottom: 0.5px solid #5b6068;
}

@media only screen and (max-width: 640px) {
  .select-modal,
  .modal-wrapper {
    width: 100%;
  }
}
</style>
