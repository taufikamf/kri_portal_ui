<i18n>
{
  "en":{
    "Lupa Password?": "Forgot Password?",
    "Atur ulang password": "Reset your Password",
    "alamat email kamu": "your email address",
    "Atur Ulang Password": "Reset Password",
    "Cek inbox Anda. Kami telah mengirim email link reset password ke": "Check your inbox. We are already sent reset password link to",
    "Wah, Anda sudah mencapai batas maksimal untuk hari ini. Tunggu 24 jam untuk coba lagi ya!" : "Snap! You have already reached the maximum attempt for today. Try again in 24 hours!",
    "Email Anda tidak terdaftar di KRI.": "Your email is not registered in KRI.",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Email tidak ditemukan.": "Email cannot be found."
  },
  "id":{
    "Lupa Password?": "Lupa Password?",
    "Atur ulang password": "Atur ulang password",
    "alamat email kamu": "alamat email kamu",
    "Atur Ulang Password": "Atur Ulang Password",
    "Cek inbox Anda. Kami telah mengirim email link reset password ke": "Cek inbox Anda. Kami telah mengirim email link reset password ke",
    "Wah, Anda sudah mencapai batas maksimal untuk hari ini. Tunggu 24 jam untuk coba lagi ya!" : "Wah, Anda sudah mencapai batas maksimal untuk hari ini. Tunggu 24 jam untuk coba lagi ya!",
    "Email Anda tidak terdaftar di KRI.": "Email Anda tidak terdaftar di KRI.",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Email tidak ditemukan.": "Email tidak ditemukan."
  }
}
</i18n>

<template>
  <div class="container">
    <!-- <Navbar />
    <section class="card-wrapper">
      <MobileHeader
        title="Lupa Password ?"
        :onBack="() => $router.push(localeLocation({ path: '/login' }))"
      />

      <section class="card">
        <section class="card-title-wrapper">
          <section class="card-title-back">
            <img
              src="/icon/Icon.svg"
              alt="back"
              class="back"
              @click="$router.push(localeLocation({ path: '/login' }))"
            />
          </section>
          <section>
            <h1 class="card-title">{{ $t("Lupa Password?") }}</h1>
            <h3 class="card-subtitle">{{ $t("Atur ulang password") }}</h3>
          </section>
        </section>

        <form action="" @submit.prevent="onSubmit">
          <label for="email" class="m-subtitle">{{
            $t("Atur ulang password")
          }}</label>
          <div class="input">
            <label for="email" class="label">Email</label>

            <img
              :src="`/icon/input/${
                forgotPassword.email ? 'white' : 'grey'
              }-envelope.svg`"
              alt="email"
              class="m-left-icon"
            />

            <input
              type="email"
              :placeholder="$t('alamat email kamu')"
              id="email"
              v-model="forgotPassword.email"
              required
              :disabled="isClicked"
            />
          </div>

          <Button
            :title="$t('Atur Ulang Password')"
            :isDisabled="!forgotPassword.email.length || isClicked"
          />
        </form>
      </section>
      <p class="copyright">
        Copyright © 2022 <span>PT. Famindo Kunci Sukses.</span> All rights
        reserved.
      </p>
    </section>
    <Spinner v-if="isLoading" />
    <Spacer />
    <MobileFooter /> -->
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";
import { getUid } from "@/utils/auth.js";

export default {
  name: "ForgotPasswordPage",
  components: {
    Navbar,
    Button,
    MobileHeader,
    Spinner,
    MobileFooter,
    Spacer,
    getUid,
  },
  head() {
    return {
      title: "Lupa Password | Community",
    };
  },
  data: () => ({
    forgotPassword: {
      email: "",
    },
    isClicked: false,
  }),
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  methods: {
    async onSubmit() {
      try {
        this.$store.commit("set", true);
        const response = await this.$axios.post(
          "/user/forgot-password",
          this.forgotPassword
        );

        if (!response.data.success) {
          this.$toasted
            .show(this.$t("Email Anda tidak terdaftar di KRI."), {
              className: "toast-error",
            })
            .goAway(5000);
          this.$store.commit("set", false);

          return;
        }

        this.$auth.$storage.setLocalStorage(
          "forgot_password",
          this.forgotPassword
        );

        this.$store.commit("set", false);

        this.isClicked = true;

        this.$toasted
          .show(
            `${this.$t(
              "Cek inbox Anda. Kami telah mengirim email link reset password ke"
            )} ${this.forgotPassword.email}`,
            {
              className: "toast-info",
            }
          )
          .goAway(30000);
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        this.$store.commit("set", false);
        if (error.response) {
          if (
            error.response.data["email"][0] ==
            "Wah, Anda sudah mencapai batas maksimal untuk hari ini. Tunggu 24 jam untuk coba lagi ya!"
          ) {
            this.$toasted
              .show(
                this.$t(
                  "Wah, Anda sudah mencapai batas maksimal untuk hari ini. Tunggu 24 jam untuk coba lagi ya!"
                ),
                {
                  className: "toast-error",
                }
              )
              .goAway(5000);
          }

          if (error.response.status == 500) {
            this.$toasted
              .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
                className: "toast-error",
              })
              .goAway(5000);
          } else {
            if (error.response.status == 401) {
              this.$toasted
                .show(this.$t("Kredensial otentikasi belum diberikan."), {
                  className: "toast-error",
                })
                .goAway(5000);
            } else if (error.response.data.status == 404) {
              this.$toasted
                .show(this.$t("Email tidak ditemukan."), {
                  className: "toast-error",
                })
                .goAway(5000);
            }
          }
        }
      }
      this.$store.commit("set", false);
    },
  },
  async beforeMount() {
    const encoded = encodeURIComponent(
      String(process.env.KUNCI_COMMNUNITY_URL)
    );
    window.location.replace(
      `${
        process.env.KUNCI_ID_URL
      }/sync-account?domain=${encoded}&browser_id=${getUid()}`
    );

    // this.$store.commit("set", true);
    // this.forgotPassword.email = this.$route.query["email"] || "";
    // if (this.forgotPassword.email) this.onSubmit();
    // this.$store.commit("set", false);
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
}

.card-subtitle {
  font-size: 14px;
  font-style: normal;
  font-weight: 350;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-bottom: 40px;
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
