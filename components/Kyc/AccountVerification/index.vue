<i18n>
{
  "en":{
    "Account Verification": "Account Verification",
    "We require verification of your identity in accordance with applicable regulations": "We require verification of your identity in accordance with applicable regulations",
    "Identity Card Verification": "Identity Card Verification",
    "Personal Data Verification": "Personal Data Verification",
    "Face Verification": "Face Verification",
    "Later": "Later",
    "Start Verification": "Start Verification"
  },
  "id":{
    "Account Verification": "Verifikasi Akun",
    "We require verification of your identity in accordance with applicable regulations": "Kami memerlukan verifikasi identitas Anda sesuai dengan ketentuan yang berlaku",
    "Identity Card Verification": "Verifikasi Kartu Identitas",
    "Personal Data Verification": "Verifikasi Data Diri",
    "Face Verification": "Verifikasi Wajah",
    "Later": "Nanti saja",
    "Start Verification": "Verifikasi Sekarang"
  }
}
</i18n>

<template>
  <section class="card-wrapper">
    <!-- <MobileHeader
        :title="$t('Account Verification')"
        :onBack="
          () => $router.replace(localeLocation({ path: '/forgot-password' }))
        "
      /> -->

    <section class="card">
      <h1 class="card-title">{{ $t("Account Verification") }}</h1>
      <h3 class="card-subtitle">
        {{
          $t(
            "We require verification of your identity in accordance with applicable regulations"
          )
        }}
      </h3>

      <section class="verification-img-container">
        <section class="verification-row">
          <section class="verification-img-box">
            <img
              src="/illustration/identity-card-verification.png"
              alt="Identity Card Verification"
              class="verification-image"
            />
          </section>
          <h5 class="verification-text">
            {{ $t("Identity Card Verification") }}
          </h5>
        </section>
        <section class="verification-row">
          <section class="verification-img-box">
            <img
              src="/illustration/personal-data-verification.png"
              :alt="$t('Personal Data Verification')"
              class="verification-image"
            />
          </section>
          <h5 class="verification-text">
            {{ $t("Personal Data Verification") }}
          </h5>
        </section>
        <section class="verification-row">
          <section class="verification-img-box">
            <img
              src="/illustration/face-verification.png"
              :alt="$t('Face Verification')"
              class="verification-image"
            />
          </section>
          <h5 class="verification-text">
            {{ $t("Face Verification") }}
          </h5>
        </section>
      </section>

      <section class="buttons">
        <button
          class="secondary-button"
          @click="() => $router.replace({ path: localePath('/dashboard') })"
        >
          {{ $t("Later") }}
        </button>
        <form action="" @submit.prevent="onSubmit">
          <Button :title="$t('Start Verification')" />
        </form>
      </section>
    </section>
  </section>
</template>

<script>
import Button from "@/components/Button";

export default {
  name: "AccountVerificationPage",
  components: {
    Button,
  },
  middleware: "auth",
  head() {
    return {
      title: "Account Verification | Community",
    };
  },
  methods: {
    async onSubmit() {
      this.$store.commit("verification/resetCitizen");
      this.$store.commit("verification/resetIdCard");
      this.$store.commit("verification/resetPersonalData");
      this.$store.commit("verification/resetFace");
      this.$emit("next");
    },
  },
};
</script>

<style scoped>
.container {
  background: #1a202c;

  min-height: 100vh;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
}

.card-wrapper {
  margin-top: 100px;
  display: flex;
  flex-direction: column-reverse;
  position: relative;
  overflow-y: hidden;
  min-height: 470px;
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 480px;

  background: #27303f;
  backdrop-filter: blur(20.3526px);
  padding: 40px;
  border-radius: 20px;
}

.card-title-wrapper {
  display: flex;
  flex-direction: column;
  gap: 27.8px;
}

.card-img {
  display: flex;
  justify-content: center;
  align-items: center;
}

.back {
  margin-top: 10px;
  cursor: pointer;
  transition: all 300ms;
}

.back:hover {
  opacity: 0.7;
}

.card-title {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  text-align: center;
}

.card-subtitle {
  font-size: 14px;
  font-style: normal;
  font-weight: 350;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-top: 10px;
  margin-bottom: 40px;
  text-align: center;
}

.m-content,
.m-left-icon,
.m-subtitle {
  display: none;
}

.buttons {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  justify-content: space-between;
}

.buttons button {
  height: 48px;
  border-radius: 8px;
  outline: none;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  width: 100%;
}

.secondary-button {
  background: none;
  color: #ffffff;
  border: 1px solid #ffffff;
}

.verification-img-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  justify-content: space-between;
  margin-bottom: 40px;
}

.verification-img-box {
  border-radius: 8px;
  border: 1px solid #5b6068;
  align-items: center;
  justify-content: center;
  display: flex;
  padding: 10px 0;
  margin-bottom: 10px;
}

.verification-image {
  width: 95px;
  height: 95px;
}

.verification-text {
  text-align: center;
  font-style: normal;
  font-weight: 350;
  line-height: 24px;
  letter-spacing: 0.03em;
}

@media only screen and (max-width: 640px) {
  .container {
    background: #1a202c;
  }

  .card-title-wrapper,
  .card-title-back,
  .label {
    display: none;
  }

  .card-wrapper {
    all: unset;
  }

  .card {
    position: unset;
    top: unset;
    left: unset;
    transform: unset;

    width: 100%;

    background: #1a202c;
    box-shadow: unset;
    backdrop-filter: unset;
    padding: unset;

    /* border  */
    background: unset;
    border: unset;
    border-radius: unset;
    padding: 0 25px;
    margin-top: 20px;
  }

  .card-img {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .card-title {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #fafafa;
  }

  .card-subtitle {
    font-size: 12px;
    line-height: 150%;
    display: flex;
    align-items: center;
    letter-spacing: 0.3px;

    color: #bdbdbd;
    margin-bottom: 25px;
  }

  .m-subtitle {
    display: block;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #bdbdbd;

    margin-top: 40px;
  }

  .m-left-icon {
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
    left: 16px;
    display: block;
  }

  .verification-img-container {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 15px;
    justify-content: space-between;
    margin-bottom: 40px;
    background-color: #27303f;
    border-radius: 12px;
    padding: 10px 20px;
  }

  .verification-row {
    display: flex;
    align-items: center;
  }

  .verification-img-box {
    border-radius: 8px;
    border: none;
    align-items: center;
    justify-content: center;
    display: flex;
    padding: 10px 0;
    margin-bottom: 10px;
    margin-right: 20px;
  }

  .verification-image {
    width: 50px;
    height: 50px;
  }

  .buttons {
    width: 100%;
    display: flex;
    flex-direction: column-reverse;
    gap: 15px;
    justify-content: space-between;
  }

  .secondary-button {
    background: none;
    color: #ffffff;
    border: none;
  }
}
</style>
