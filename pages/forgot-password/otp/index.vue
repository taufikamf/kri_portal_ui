<template>
  <PasswordOtpPage />
</template>

<script>
import PasswordOtpPage from "@/components/PasswordOtpPage";

export default {
  name: "ForgotPasswordOtpPage",
  components: {
    PasswordOtpPage,
  },
  head() {
    return {
      title: "Verifikasi | Community",
    };
  },
};
</script>
