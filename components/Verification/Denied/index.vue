<i18n>
{
  "en":{
    "Your account verification is denied": "Your account verification is denied",
    "Reverification": "Reverification"
  },
  "id":{
    "Your account verification is denied": "Verifikasi akun Anda ditolak",
    "Reverification": "Verifikasi Ulang"
  }
}
</i18n>

<template>
  <section :class="alertClass">
    <nuxt-img src="/icon/cancel-circle.svg" alt="copy bsc" />
    <section style="margin-left: 8px">
      <label>{{ $t("Your account verification is denied") }}</label>
      <label @click="verify" class="link">{{ $t("Reverification") }} >></label>
    </section>
  </section>
</template>

<script>
export default {
  name: "Denied",
  middleware: "auth",
  props: {
    alertClass: {
      type: String,
    },
  },
  methods: {
    verify() {
      window.open(`${process.env.KUNCI_ID_URL}/account-verification`, "_blank");
    },
  },
};
</script>

<style scoped>
.verification-alert {
  display: flex;
  background-color: #ffe4e4;
  border: 0.5px solid #dd453c;
  border-radius: 8px;
  padding: 10px;
  margin-top: 20px;
  line-height: 15px;
}
.verification-alert label {
  color: #dd453c;
  font-size: 11px;
}
.verification-alert .link {
  font-weight: 600;
  text-decoration: underline;
}

.verification-alert-mobile {
  display: none;
}

@media only screen and (max-width: 640px) {
  .verification-alert-mobile {
    border: none;
    border-radius: 0px;
    margin-top: 0px;
    display: flex;
    background-color: #ffe4e4;
    padding: 10px;
    line-height: 15px;
  }
  .verification-alert-mobile label {
    color: #dd453c;
    font-size: 11px;
  }
  .verification-alert-mobile .link {
    font-weight: 600;
    text-decoration: underline;
  }
}
</style>