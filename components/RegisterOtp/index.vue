<i18n>
{
  "en": {
    "Kode Verifikasi": "Verification Code",
    "Masukkan kode verifikasi yang kami kirim ke email": "Put the verification code that has been sent to",
    "Kirim ulang dalam": "Resend the code in",
    "menit": "minutes",
    "detik": "seconds",
    "Kirim ulang kode": "Resend code",
    "Berhasil.": "Success.",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Email tidak ditemukan.": "Email cannot be found.",
    "Kode OTP sudah tidak berlaku.": "OTP code is expired.",
    "Kode OTP yang anda masukkan salah.": "Please make sure to put the right OTP code.",
    "User tidak ditemukan.": "User Not Found.",
    "Kode Verifikasi telah dikirim.": "Verification code has been sent."
  },
  "id": {
    "Kode Verifikasi": "Kode Verifikasi",
    "Masukkan kode verifikasi yang kami kirim ke email": "Masukkan kode verifikasi yang kami kirim ke email",
    "Kirim ulang dalam": "Kirim ulang dalam",
    "menit": "menit",
    "detik": "detik",
    "Kirim ulang kode": "Kirim ulang kode",
    "Berhasil.": "Berhasil.",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Email tidak ditemukan.": "Email tidak ditemukan.",
    "Kode OTP sudah tidak berlaku.": "Kode OTP sudah tidak berlaku.",
    "Kode OTP yang anda masukkan salah.": "Kode OTP yang anda masukkan salah.",
    "User tidak ditemukan.": "User tidak ditemukan.",
    "Kode Verifikasi telah dikirim.": "Kode Verifikasi telah dikirim."
  }
}
</i18n>

<template>
  <div class="container">
    <Navbar />
    <section class="card-wrapper">
      <MobileHeader
        title="Kode Verifikasi"
        :onBack="() => $router.push(localeLocation({ path: '/register' }))"
      />
      <section class="card">
        <section class="card-title-wrapper">
          <section class="card-title-back">
            <img
              src="/icon/arrow-left.svg"
              alt="back"
              class="back"
              @click="$router.go(-1)"
            />
          </section>
          <section>
            <h1 class="card-title">{{ $t("Kode Verifikasi") }}</h1>
            <h3 class="card-subtitle">
              {{ $t("Masukkan kode verifikasi yang kami kirim ke email") }}
              {{ tempRegister.email }}
            </h3>
          </section>
        </section>

        <p class="m-subtitle">
          {{ $t("Masukkan kode verifikasi yang kami kirim ke email") }}
          {{ tempRegister.email }}
        </p>

        <form action="" class="form" @submit.prevent="onSubmit">
          <section class="input-wrapper">
            <div class="input">
              <input
                type="number"
                id="otp0"
                required
                oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
                maxlength="1"
                ref="otp0"
                v-model="otp[0]"
                @input="(e) => onChange(e.target.value, 0)"
              />
            </div>
            <div class="input">
              <input
                type="number"
                id="otp1"
                required
                oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
                maxlength="1"
                ref="otp1"
                v-model="otp[1]"
                @input="(e) => onChange(e.target.value, 1)"
              />
            </div>
            <div class="input">
              <input
                type="number"
                id="otp2"
                required
                oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
                maxlength="1"
                ref="otp2"
                v-model="otp[2]"
                @input="(e) => onChange(e.target.value, 2)"
              />
            </div>
            <div class="input">
              <input
                type="number"
                id="otp3"
                required
                oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
                maxlength="1"
                ref="otp3"
                @input="(e) => onChange(e.target.value, 3)"
                v-model="otp[3]"
              />
            </div>
          </section>
          <h6 class="footer-text" v-if="counting" style="cursor: default">
            {{ $t("Kirim ulang dalam") }}
            <vue-countdown
              :time="300 * 1000"
              v-slot="{ minutes, seconds }"
              @end="onCountdownEnd"
            >
              <p style="padding-left: 8px">
                {{ minutes }} {{ $t("menit") }} {{ seconds }} {{ $t("detik") }}
              </p>
            </vue-countdown>
          </h6>

          <h6 class="footer-text" @click="resendOtp" v-if="!counting">
            <p>{{ $t("Kirim ulang kode") }}</p>
          </h6>

          <Button
            title="Lanjutkan"
            :isDisabled="(otp[0] + otp[1] + otp[2] + otp[3]).length !== 4"
          />
        </form>
      </section>
    </section>
    <Spinner v-if="isLoading" />
    <Spacer />
    <MobileFooter />
  </div>
</template>

<script>
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Navbar from "@/components/Navbar";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";
import VueCountdown from "@chenfengyuan/vue-countdown";

export default {
  components: {
    Button,
    MobileHeader,
    Navbar,
    Spinner,
    MobileFooter,
    Spacer,
    VueCountdown,
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  data: () => ({
    otp: ["", "", "", ""],
    tempRegister: "",
    counting: false,
  }),
  methods: {
    onChange: function (value, index) {
      switch (index) {
        case 0:
          if (value !== "") {
            this.$refs.otp1.focus();
          }
          break;
        case 1:
          if (value !== "") {
            this.$refs.otp2.focus();
          } else {
            this.$refs.otp0.focus();
          }
          break;
        case 2:
          if (value !== "") {
            this.$refs.otp3.focus();
          } else {
            this.$refs.otp1.focus();
          }
          break;
        case 3:
          if (value === "") {
            this.$refs.otp2.focus();
          }
          break;
        default:
          break;
      }
    },
    async onSubmit() {
      try {
        this.$store.commit("set", true);
        const stringOtp = this.$data.otp.reduce((a, b) => a + b);
        const response = await this.$axios.post("/user/register/verify-otp", {
          otp_code: stringOtp,
          email: this.tempRegister.email,
        });

        // this.$auth.$storage.setLocalStorage("token_new_password", response);
        this.$router.push(this.localePath("/register/success"));
        stringOtp = {
          otp: ["", "", "", ""],
        };
        this.isLoading = false;
        this.$toasted
          .show(this.$t("Berhasil."), {
            className: "toast-success",
          })
          .goAway(2000);
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        if (error.response) {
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
            } else if (error.response.status == 400) {
              if (error.response.data.otp_code == "otp code expired.") {
                this.$toasted
                  .show(this.$t("Kode OTP sudah tidak berlaku."), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else if (error.response.data.otp_code) {
                this.$toasted
                  .show(this.$t("Kode OTP yang anda masukkan salah."), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else {
                this.$toasted
                  .show(this.$t("User tidak ditemukan."), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              }
            }
          }
        }
        this.$store.commit("set", false);
      }
    },
    async resendOtp() {
      try {
        this.$store.commit("set", true);
        this.counting = true;
        const response = await this.$axios.post("/user/register", {
          email: this.tempRegister.email,
          confirm_password: this.tempRegister.confirm_password,
          password: this.tempRegister.password,
          username: this.tempRegister.username,
        });
        // setTimeout(() => {
        this.$store.commit("set", false);

        this.$toasted
          .show(this.$t("Kode Verifikasi telah dikirim."), {
            className: "toast-success",
          })
          .goAway(2000);
        // }, 1000);
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        if (error.response) {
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
        this.$store.commit("set", false);
      }
    },
    onCountdownEnd: function () {
      this.counting = false;
    },
  },
  beforeMount() {
    this.tempRegister =
      this.$auth.$storage.getLocalStorage("temporary-register");
    console.log("temp", this.tempRegister);
    this.counting = true;
  },
};
</script>

<style scoped>
/* Chrome, Safari, Edge, Opera */
.input input::-webkit-outer-spin-button,
.input input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
.input input[type="number"] {
  -moz-appearance: textfield;
}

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
  flex-grow: 1;
  position: relative;
  overflow-y: hidden;
  min-height: 606px;
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  background: #1a202c;
  padding: 40px;

  border: 1px solid #5f5f5f;
  border-radius: 20px;
}

.card-title-wrapper {
  display: flex;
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
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  /* identical to box height, or 36px */

  letter-spacing: 0.03em;
}

.card-subtitle {
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.03em;
}

.input-wrapper {
  display: flex;
  gap: 25px;

  justify-content: center;
  margin: 0 auto;

  flex-grow: 1;
  margin-bottom: -20px;
}

.footer-text {
  margin-bottom: 40px;
  color: #fff;
  cursor: pointer;
  text-decoration: none;
  font-size: 12px;
  font-weight: 400;
  font-style: normal;
  display: flex;
  flex-direction: row;
  justify-content: center;
}

.footer-text p {
  color: #a692ed;
  text-decoration: normal;
  transition: all 300ms;
  z-index: 99;
}

.footer-text u:hover {
  opacity: 0.7;
}

.m-subtitle {
  display: none;
}

@media only screen and (max-width: 640px) {
  .container {
    background: #1a202c;
  }

  .card-wrapper {
    flex-grow: unset;
    position: unset;
    overflow-y: unset;
    min-height: unset;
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

  .card-title-wrapper {
    display: none;
  }

  .m-subtitle {
    display: block;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #bdbdbd;

    margin-top: 40px;
  }

  .footer-text {
    text-align: center;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #bdbdbd;
  }
}

.input {
  position: relative;
}

.input input {
  width: 48px;
  height: 48px;

  padding: 15px 16px;
  margin: 40px 0;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;

  border-radius: 8px;

  color: #333333;
  outline: none;
  border: none;
}

.input input:focus {
  box-shadow: 0px 10px 90px rgba(83, 43, 220, 0.9);
  border: 1px solid #532bdc;
}

@media only screen and (max-width: 640px) {
  .input input {
    background: rgba(255, 255, 255, 0.05);
    border: none;
    color: #ffffff;
  }

  .input input:focus {
    background: #1a202c;
    border: 1px solid #532bdc;
    box-sizing: border-box;
    box-shadow: 0px 4px 40px rgba(83, 43, 220, 0.5);
    border-radius: 12px;
  }
}
</style>
