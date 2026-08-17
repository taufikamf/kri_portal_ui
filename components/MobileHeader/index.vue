<i18n>
{
  "en": {
    "Daftar": "Register",
    "Profile": "Profile",
    "Info Akun": "Account Info",
    "Riwayat Pembayaran": "Payment History",
    "Login": "Sign In",
    "Kode Verifikasi": "Verification Code",
    "Lupa Password ?": "Forgot Password ?",
    "Atur Ulang Password": "Reset Password",
    "Claim Your Reward": "Claim Your Reward",
    "Privacy Policy": "Privacy Policy",
    "Terms & Condition": "Terms & Condition",
    "Legal Statement": "Legal Statement",
    "About Us": "About Us",
    "Sign In": "Sign In"
  },
  "id": {
    "Daftar": "Daftar",
    "Profile": "Profile",
    "Info Akun": "Info Akun",
    "Riwayat Pembayaran": "Riwayat Pembayaran",
    "Login": "Sign In",
    "Kode Verifikasi": "Kode Verifikasi",
    "Lupa Password ?": "Lupa Password ?",
    "Atur Ulang Password": "Atur Ulang Password",
    "Claim Your Reward": "Claim Your Reward",
    "Privacy Policy": "Privacy Policy",
    "Terms & Condition": "Terms & Condition",
    "Legal Statement": "Legal Statement",
    "About Us": "About Us",
    "Sign In": "Sign In"
  }
}
</i18n>

<template>
  <nav class="mobile-header" id="mobile-header-component">
    <nuxt-img src="/icon/m-arrow-left.svg" alt="Back" @click="onBack" />
    <h1 class="m-path-name">{{ $t(title) }}</h1>
    <span></span>
  </nav>
</template>

<script>
export default {
  name: "MobileHeader",
  props: { title: String, onBack: Function },
};
</script>

<style scoped>
.mobile-header {
  display: none;
}

@media only screen and (max-width: 640px) {
  .mobile-header {
    width: 100vw;
    height: 60px;
    padding: 0 25px;
    background: #27303f;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #5f5f5f;
    color: #fff;
    font-family: "Poppins", sans-serif;
  }

  .mobile-header h1 {
    font-weight: 500;
    font-size: 16px;
    line-height: 150%;
    text-align: center;
    letter-spacing: 0.003em;
  }

  .mobile-header img {
    width: 24px;
    height: 24px;
    /* position: absolute; */
    left: 25px;
  }
}
</style>
