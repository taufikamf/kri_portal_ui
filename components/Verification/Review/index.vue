<i18n>
{
  "en":{
    "Your account is under review": "Your account is under review"
  },
  "id":{
    "Your account is under review": "Verifikasi akun sedang dalam review"
  }
}
</i18n>

<template>
  <section :class="alertClass">
    <nuxt-img src="/icon/exclamation-circle.svg" alt="copy bsc" />
    <section style="margin-left: 8px">
      <label>{{ $t("Your account is under review") }}</label>
    </section>
  </section>
</template>

<script>
export default {
  name: "Review",
  middleware: "auth",
  props: {
    alertClass: {
      type: String,
    },
  },
};
</script>

<style scoped>
.verification-alert {
  display: flex;
  background-color: #f5e5d5;
  border: 0.5px solid #d47f2f;
  border-radius: 8px;
  padding: 10px;
  margin-top: 20px;
  line-height: 15px;
}
.verification-alert label {
  color: #d47f2f;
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
    background-color: #f5e5d5;
    padding: 10px;
    line-height: 15px;
  }
  .verification-alert-mobile label {
    color: #d47f2f;
    font-size: 11px;
  }
  .verification-alert-mobile .link {
    font-weight: 600;
    text-decoration: underline;
  }
}
</style>