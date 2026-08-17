<i18n>
{
  "en": {
    "Kode Verifikasi telah dikirim.": "Verification code has been sent.",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Email tidak ditemukan.": "Email cannot be found"
  },
  "id": {
    "Kode Verifikasi telah dikirim.": "Kode Verifikasi telah dikirim.",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Email tidak ditemukan.": "Email tidak ditemukan."
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <section class="card-wrapper">
        <nav class="mobile-header" id="mobile-header-component">
          <img
            src="/icon/m-arrow-left.svg"
            alt="Back"
            @click="$router.push('/wallet')"
          />
          <h1 class="m-path-name">Kode Verifikasi</h1>
          <section style="width: 24px; height: 24px" />
        </nav>
        <section class="card">
          <section class="card-title-wrapper">
            <section class="card-title-back">
              <!-- <img
                src="/icon/arrow-left.svg"
                alt="back"
                class="back"
                @click="$router.go(-1)"
              /> -->
            </section>
            <section>
              <p class="card-subtitle">
                Masukkan kode verifikasi yang kami kirim ke email
                {{ $auth.user.email }}
              </p>
            </section>
          </section>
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
              Kirim ulang dalam
              <vue-countdown
                :time="60 * 1000"
                v-slot="{ minutes, seconds }"
                @end="onCountdownEnd"
              >
                <p style="padding-left: 8px">
                  {{ minutes }} menit {{ seconds }} detik
                </p>
              </vue-countdown>
            </h6>
            <h6 class="footer-text" @click="resendOtp" v-if="!counting">
              <p>Kirim ulang kode</p>
            </h6>
            <Button
              title="Lanjut"
              :isDisabled="(otp[0] + otp[1] + otp[2] + otp[3]).length !== 4"
            />
          </form>
        </section>
      </section>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>
<script>
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import VueCountdown from "@chenfengyuan/vue-countdown";
export default {
  components: {
    Button,
    MobileHeader,
    SpinnerWallet,
    VueCountdown,
  },
  head() {
    return {
      title: "OTP Wallet | Community",
    };
  },
  middleware: "auth",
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
    counting: false,
  }),
  middleware: "auth",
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
        const payload = this.$auth.$storage.getLocalStorage(
          "wallet-send-payload"
        );
        payload.otp_code = stringOtp;
        const selectedNetwork = this.$auth.$storage.getLocalStorage(
          "wallet-send-network"
        );
        let response;
        if (selectedNetwork === "BEP20") {
          response = await this.$axios.$post(
            "/wallet/send-kunci-bep20",
            payload
          );
        } else if (selectedNetwork === "KUNCI") {
          response = await this.$axios.$post("/wallet/send-kunci", payload);
        }
        this.$auth.$storage.removeLocalStorage("wallet-send-payload");
        this.$auth.$storage.removeLocalStorage("wallet-send-network");
        if (response.status === "failed") {
          this.$store.commit("set", false);
          this.$toast.error(response.message);
          return;
        }
        this.$router.push({ path: "/wallet/send/success" });
        stringOtp = {
          otp: ["", "", "", ""],
        };
      } catch (error) {
        if (error.response) {
          if (error.response.status == 500) {
            this.$toasted
              .show("Mohon maaf ada permasalahan di server kami", {
                className: "toast-error",
              })
              .goAway(5000);
          } else {
            if (error.response.status == 400) {
              if (error.response.data.otp_code) {
                this.$toasted
                  .show("Kode OTP yang anda masukkan salah", {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else if (error.response.data.amount_kunci) {
                this.$toasted
                  .show(error.response.data.amount_kunci, {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else {
                this.$toasted
                  .show("User tidak ditemukan", {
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
        await this.$axios.$post("/wallet/send-kunci-bep20/otp");
        this.$store.commit("set", false);
        this.$toasted
          .show(this.$t("Kode Verifikasi telah dikirim."), {
            className: "toast-success",
          })
          .goAway(2000);
      } catch (error) {
        if (error.response) {
          if (error.response.status == 500) {
            this.$toasted
              .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
                className: "toast-error",
              })
              .goAway(5000);
          } else {
            if (error.response.data.status == 404) {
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
.layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}
.container {
  position: relative;
  width: 480px;
  min-height: 100vh;
  margin: 0 auto;
  background: #1a202c;
  font-family: "Poppins", sans-serif;
  color: white;
}
.card-wrapper {
  flex-grow: 1;
  position: relative;
  overflow-y: hidden;
  min-height: 606px;
}
.card {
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
  display: flex;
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
  display: block;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.3px;
  color: #bdbdbd;
  margin-top: 40px;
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
  color: #bdbdbd;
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
  color: #ffffff;
  background: rgba(255, 255, 255, 0.05);
  outline: none;
  border: none;
}
.input input:focus {
  box-shadow: 0px 10px 90px rgba(83, 43, 220, 0.9);
  border: 1px solid #532bdc;
}
.mobile-header {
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
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}
.mobile-header img {
  width: 24px;
  height: 24px;
}
@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }
}
</style>
