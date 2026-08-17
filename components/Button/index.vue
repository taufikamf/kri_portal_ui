<i18n>
{
  "en": {
    "Simpan": "Save",
    "Oke": "Ok",
    "Verifikasi Akun": "Account Verification",
    "Lanjutkan": "Continue",
    "Daftar": "Register",
    "Atur Ulang Password": "Reset Password",
    "Tampilkan Lagi": "Show More",
    "Lihat Daftar Transaksi": "See Transaction List",
    "Create Account": "Create Account",
    "Set Up Password": "Set Up Password",
    "Login Sekarang" : "Login Now"
  },
  "id": {
    "Simpan": "Simpan",
    "Oke": "Ok",
    "Verifikasi Akun": "Verifikasi Akun",
    "Lanjutkan": "Lanjutkan",
    "Daftar": "Daftar",
    "Atur Ulang Password": "Atur Ulang Password",
    "Tampilkan Lagi": "Tampilkan Lagi",
    "Lihat Daftar Transaksi": "Lihat Daftar Transaksi",
    "Create Account": "Create Account",
    "Set Up Password": "Set Up Password",
    "Login Sekarang" : "Login Sekarang"
  }
}
</i18n>

<template>
  <button
    class="button"
    @click="onClick"
    :style="styles"
    :disabled="isDisabled"
  >
    {{ $t(title) }}
  </button>
</template>

<script>
export default {
  name: "Button",
  props: {
    title: {
      type: String,
      default: "",
    },
    onClick: {
      type: Function,
      default: () => {},
    },
    styles: {
      type: Object,
      default: () => ({}),
    },
    isDisabled: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  width: 100%;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;

  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  height: 48px;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

.button:disabled {
  opacity: 0.5;
}

@media only screen and (max-width: 640px) {
  .button {
    border-radius: 12px;
  }
}
</style>
