<i18n>
{
  "en":{
    "Upload Data Successful": "Upload Data Successful",
    "Thank you, your data is being reviewed by admin": "Thank you, your data is being reviewed by admin",
    "Got It!": "Got It!"
  },
  "id":{
    "Upload Data Successful": "Unggah Data Berhasil",
    "Thank you, your data is being reviewed by admin": "Terima kasih, data kamu sedang ditinjau oleh admin",
    "Got It!": "Oke"
  }
}
</i18n>

<template>
  <div class="container">
    <Navbar />
    <section class="card-wrapper">
      <MobileHeader
        :title="$t('Upload Data Successful')"
        :onBack="() => $router.replace(localePath('/forgot-password'))"
      />

      <section class="card">
        <section class="card-img">
          <img
            src="/illustration/verification-success.png"
            alt="Forgot Password Success"
            class="link-expired-image"
          />
        </section>
        <h1 class="card-title">{{ $t("Upload Data Successful") }}</h1>
        <h3 class="card-subtitle">
          {{ $t("Thank you, your data is being reviewed by admin") }}
        </h3>

        <form action="" @submit.prevent="onSubmit">
          <Button :title="$t('Got It!')" />
        </form>
      </section>
    </section>
    <Spinner v-if="isLoading" />
    <Spacer />
    <MobileFooter />
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";

export default {
  name: "VerificationSuccessPage",
  components: {
    Navbar,
    Button,
    MobileHeader,
    Spinner,
    MobileFooter,
    Spacer,
  },
  middleware: "auth",
  head() {
    return {
      title: "Account Verification | Community",
    };
  },
  methods: {
    async onSubmit() {
      this.$router.replace(this.localePath("/dashboard"));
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

.input {
  position: relative;
}

.input input {
  width: 100%;
  height: 48px;

  background: #ffffff;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;
  outline: none;

  margin-top: 8px;
  margin-bottom: 20px;
  font-family: "Poppins", sans-serif;
}

.input input:focus {
  box-shadow: 0px 10px 90px rgba(83, 43, 220, 0.9);
  border: 1px solid #532bdc;
}

.input label {
  font-weight: 350;
  font-size: 14px;
}

.m-content,
.m-left-icon,
.m-subtitle {
  display: none;
}

.copyright {
  align-self: center;
  font-weight: 300;
  font-size: 12px;
}

.copyright span {
  font-weight: 600;
}

.link-expired-image {
  width: 218px;
  height: 218px;
}

@media only screen and (max-width: 640px) {
  .copyright {
    display: none;
  }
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

  .input input {
    background: rgba(255, 255, 255, 0.05);
    padding-left: 46px;
    border: 1px solid #bbbbbb;
    border-radius: 12px;

    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.03em;
    color: #ffffff;
    margin: 25px 0;
  }

  .input input:focus {
    background: #1a202c;
    border: 1px solid #532bdc;
    box-sizing: border-box;
    box-shadow: 0px 4px 40px rgba(83, 43, 220, 0.5);
    border-radius: 12px;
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
}
</style>
