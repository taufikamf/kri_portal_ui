<i18n>
{
  "en": {
    "Kembali": "Back",
    "Lanjut Kirim": "Continue Send",
    "Konfirmasi Kirim": "Send Confirmation",
    "Transaksi ini akan ditunda karena berjumlah di atas 10.000 KUNCI. Mohon menunggu persetujuan admin hingga transaksi berhasil.": "Transaction will be delayed due to the amount being send more than 10.000 KUNCI. Please wait for Admin approval to continue the transaction"
  },
  "id": {
    "Kembali": "Kembali",
    "Lanjut Kirim": "Lanjut Kirim",
    "Konfirmasi Kirim": "Konfirmasi Kirim",
    "Transaksi ini akan ditunda karena berjumlah di atas 10.000 KUNCI. Mohon menunggu persetujuan admin hingga transaksi berhasil.": "Transaksi ini akan ditunda karena berjumlah di atas 10.000 KUNCI. Mohon menunggu persetujuan admin hingga transaksi berhasil."
  }
}
</i18n>

<template>
  <div
    class="modal-wrapper"
    :style="`display: ${isShowProp.konfirmasi ? 'flex' : 'none'}`"
  >
    <div class="modal-bg" @click="isShowProp.konfirmasi = false" />
    <div class="select-modal">
      <div class="select-header" style="justify-content: center">
        <h1>{{ $t("Konfirmasi Kirim") }}</h1>
      </div>

      <section class="m-divider" style="width: 100%; margin-top: 20px" />

      <p v-if="$auth.user.is_lord" style="margin-top: 20px">
        Total rewards yang akan dikirim adalah
        {{
          send.amount.toLocaleString("id-ID", {
            maximumFractionDigits: 6,
          })
        }}
        KUNCI.
      </p>
      <p
        style="margin-top: 20px"
        v-else-if="!$auth.user.is_lord && send.amount >= 10000"
      >
        {{
          $t(
            "Transaksi ini akan ditunda karena berjumlah di atas 10.000 KUNCI. Mohon menunggu persetujuan admin hingga transaksi berhasil."
          )
        }}
      </p>

      <p style="margin-top: 20px" v-else>
        Total koin akan dikirim adalah
        {{
          send.amount.toLocaleString("id-ID", {
            maximumFractionDigits: 6,
          })
        }}
        KUNCI. Dapatkan potensi keuntungan tambahan hingga 18% jika melakukan
        staking KUNCI. Lanjut kirim KUNCI?
      </p>

      <div
        v-if="$auth.user.is_lord"
        class="select-modal-button-wrapper"
        style="margin-top: 20px"
      >
        <button class="lord" @click="onConfirm">Lanjut Kirim</button>
      </div>

      <div v-else class="select-modal-button-wrapper" style="margin-top: 20px">
        <button
          @click="isShowProp.konfirmasi = false"
          v-if="send.amount >= 10000"
        >
          {{ $t("Kembali") }}
        </button>
        <button @click="() => {}" v-else style="opacity: 0.7">
          Staking KUNCI
        </button>
        <button @click="onConfirm">{{ $t("Lanjut Kirim") }}</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["isShowProp", "onConfirm", "send"],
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

.select-modal {
  background: #27303f;
  width: 480px;

  border-top-left-radius: 20px;
  border-top-right-radius: 20px;

  padding: 20px 25px;

  animation: fadeInBottom 0.3s;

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

.select-modal > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.select-modal-button-wrapper {
  width: 100%;

  display: flex;
  gap: 15px;
}

.select-modal-button-wrapper button {
  width: 100%;

  height: 40px;
  border-radius: 8px;
  outline: none;
  border: none;

  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;

  font-family: "Poppins", sans-serif;
}

.select-modal-button-wrapper button:hover {
  opacity: 0.7;
}

.select-modal-button-wrapper button:first-child {
  background: none;
  color: #a692ed;
  border: 1px solid #a692ed;
  filter: drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.1));
  border-radius: 8px;
}

.select-modal-button-wrapper button:last-child,
.select-modal-button-wrapper .lord {
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border: 0;
  color: #ffffff;
}

@media only screen and (max-width: 640px) {
  .select-modal {
    width: 100vw;
  }
}
</style>
