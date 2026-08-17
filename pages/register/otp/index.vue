<template>
  <RegisterOtp />
</template>

<script>
import RegisterOtp from "@/components/RegisterOtp";

export default {
  name: "ForgotPasswordOtpPage",
  components: {
    RegisterOtp,
  },
  head() {
    return {
      title: "Verifikasi | Community",
    };
  },
};
</script>
