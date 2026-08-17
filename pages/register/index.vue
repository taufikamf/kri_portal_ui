<i18n>
{
  "en": {
    "Sudah punya akun?": "Have account already?",
    "Daftar": "Register",
    "Kode Referral": "Referal code",
    "username kamu": "Your desired username",
    "kode referral (optional)": "Referal code (optional)",
    "Dengan mendaftar, saya menyetujui": "By clicking register, I agree and comply with the",
    "serta": "and",
    "yang berlaku.": "that is apply.",
    "password harus terdiri atas:": "Password must contain:",
    "minimal 1 angka": "at least 1 number",
    "minimal 8 karakter": "at least 8 characters",
    "minimal 1 kapital & 1 huruf kecil": "at least 1 uppercase letter & 1 lowercase letter",
    "minimal 1 karakter spesial": "at least 1 special character",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Email ini sudah terdaftar, mohon gunakan email lain.": "This email is already registered, please use another email.",
    "Maaf, kode referral tidak terdaftar!.": "Sorry, referral code is invalid!",
    "Maaf, username ini sudah digunakan user lain.": "Sorry, username already exists. Try another."
  },
  "id": {
    "Sudah punya akun?": "Sudah punya akun?",
    "Daftar":"Daftar",
    "Kode Referral": "Kode Referral",
    "username kamu": "username kamu",
    "kode referral (optional)": "kode referral (optional)",
    "Dengan mendaftar, saya menyetujui": "Dengan mendaftar, saya menyetujui",
    "serta": "serta",
    "yang berlaku.": "yang berlaku.",
    "password harus terdiri atas:": "password harus terdiri atas:",
    "minimal 1 angka": "minimal 1 angka",
    "minimal 8 karakter": "minimal 8 karakter",
    "minimal 1 kapital & 1 huruf kecil": "minimal 1 kapital & 1 huruf kecil",
    "minimal 1 karakter spesial": "minimal 1 karakter spesial",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Email ini sudah terdaftar, mohon gunakan email lain.": "Email ini sudah terdaftar, mohon gunakan email lain.",
    "Maaf, kode referral tidak terdaftar!.": "Maaf, kode referral tidak terdaftar!.",
    "Maaf, username ini sudah digunakan user lain.": "Maaf, username ini sudah digunakan user lain."
  }
}
</i18n>

<template>
  <div class="container">
    <!-- <MobileHeader title="Daftar" :onBack="() => $router.go(-1)" />
    <Navbar />
    <section class="card-wrapper">
      <img src="/illustration/register.png" alt="Login" class="illus" />
      <section>
        <section class="card">
          <h1 class="title">{{ $t("Daftar") }}</h1>
          <h3 class="subtitle">
            {{ $t("Sudah punya akun?") }}&nbsp;
            <u @click="$router.push(localeLocation({ path: '/login' }))"
              >Login</u
            >
          </h3>
          <form @submit.prevent="onRegister">
            <div class="input">
              <label for="username">Username</label>
              <img
                :src="`/icon/input/${
                  register.username ? 'white' : 'grey'
                }-user.svg`"
                alt="username"
                class="m-left-icon"
              />
              <input
                type="text"
                :placeholder="$t('username kamu')"
                id="username"
                v-model="register.username"
                @input="usernameValidation"
                required
              />
            </div>
            <div class="input">
              <label for="email">Email</label>
              <img
                :src="`/icon/input/${
                  register.email ? 'white' : 'grey'
                }-envelope.svg`"
                alt="email"
                class="m-left-icon"
              />
              <input
                type="email"
                placeholder="email"
                id="email"
                v-model="register.email"
                required
              />
            </div>
            <div class="input">
              <label for="password">Password</label>
              <img
                :src="`/icon/input/${
                  register.password ? 'white' : 'grey'
                }-lock.svg`"
                alt="password"
                class="m-left-icon"
              />
              <input
                :type="passwordVisibility ? 'text' : 'password'"
                @input="passwordValidation"
                placeholder="password"
                id="password"
                v-model="register.password"
                required
              />
              <img
                :src="
                  passwordVisibility
                    ? '/icon/input/eye.svg'
                    : '/icon/input/crossed-eye.svg'
                "
                alt="password"
                class="right-icon"
                @click="passwordVisibility = !passwordVisibility"
              />
              <img
                :src="
                  passwordVisibility
                    ? '/icon/input/white-eye.svg'
                    : '/icon/input/white-crossed-eye.svg'
                "
                alt="password"
                class="m-right-icon"
                @click="passwordVisibility = !passwordVisibility"
              />
            </div>
            <section
              class="pass-warn"
              v-if="
                maxLengthVal || minLengthVal || symbolVal || oneUpLowCaseVal
              "
            >
              <p>{{ $t("password harus terdiri atas:") }}</p>
              <ul>
                <li v-if="minLengthVal">{{ $t("minimal 1 angka") }}</li>
                <li v-if="maxLengthVal">{{ $t("minimal 8 karakter") }}</li>
                <li v-if="oneUpLowCaseVal">
                  {{ $t("minimal 1 kapital & 1 huruf kecil") }}
                </li>
                <li v-if="symbolVal">{{ $t("minimal 1 karakter spesial") }}</li>
              </ul>
            </section>

            <div class="input">
              <label for="referral">{{ $t("Kode Referral") }}</label>
              <img
                :src="`/icon/input/${
                  register.referral_code ? 'white' : 'grey'
                }-receive.svg`"
                alt="referral"
                class="m-left-icon"
              />
              <input
                type="text"
                :placeholder="$t('kode referral (optional)')"
                id="referral_code"
                v-model="register.referral_code"
              />
            </div>

            <p class="policy">
              {{ $t("Dengan mendaftar, saya menyetujui") }}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                >Privacy Policy</a
              >
              {{ $t("serta") }}
              <a
                href="/terms-n-condition"
                target="_blank"
                rel="noopener noreferrer"
                >Terms and Conditions</a
              >
              {{ $t("yang berlaku.") }}
            </p>

            <div class="button-wrapper">
              <Button
                :title="$t('Daftar')"
                :isDisabled="
                  !register.username ||
                  !register.email ||
                  !register.password ||
                  maxLengthVal ||
                  minLengthVal ||
                  symbolVal ||
                  oneUpLowCaseVal
                "
              />
            </div>

            <h3 class="m-subtitle">
              {{ $t("Sudah punya akun?") }}&nbsp;
              <u @click="$router.push(localeLocation({ path: '/login' }))"
                >Login</u
              >
            </h3>
          </form>
        </section>

        <p class="copyright">
          Copyright © 2022
          <strong style="color: #fff">PT. Famindo Kunci Sukses.</strong> All
          rights reserved.
        </p>
      </section>
    </section>
    <Spinner v-if="isLoading" />
    <transition name="register" mode="out-in"></transition> -->
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
// import oneNumber from "@/utils/formValidation.js";
import { getUid } from "@/utils/auth.js";

export default {
  name: "RegisterPage",
  middleware: "auth",
  auth: "guest",
  transition: { name: "register", mode: "out-in" },
  components: {
    Navbar,
    Button,
    MobileHeader,
    Spinner,
    // oneNumber,
    getUid,
  },
  head() {
    return {
      title: "Daftar | Community",
    };
  },
  transition: "default",
  data: () => ({
    register: {
      username: "",
      password: "",
      email: "",
      referral_code: "",
    },
    passwordVisibility: false,
    maxLengthVal: false,
    minLengthVal: false,
    symbolVal: false,
    oneUpLowCaseVal: false,
    testData: false,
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
    async onRegister() {
      try {
        this.$store.commit("set", true);

        const data = {
          ...this.register,
          confirm_password: this.register.password,
        };
        const _data = { ...data };
        delete _data.confirm_password;
        delete _data.password;

        this.$auth.$storage.setLocalStorage("temporary-register", _data);

        let response;

        if (!data.referral_code) {
          response = await this.$axios.get("/user/referral/master");

          data.referral_code = response.data.master;
        }

        response = await this.$axios.post("/user/register", data);
        this.register = {
          username: "",
          password: "",
          email: "",
          referral_code: "",
        };
        this.$auth.setUser(response.data);
        this.$router.push(this.localePath("/register/otp"));
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        if (error.response) {
          if (error.response.data.status == 500) {
            this.$toasted
              .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
                className: "toast-error",
              })
              .goAway(5000);
          } else {
            if (error.response.data.email) {
              this.$toasted
                .show(
                  this.$t(
                    "Email ini sudah terdaftar, mohon gunakan email lain."
                  ),
                  {
                    className: "toast-error",
                  }
                )
                .goAway(5000);
            } else if (error.response.data.referral_code) {
              this.$toasted
                .show(this.$t("Maaf, kode referral tidak terdaftar!."), {
                  className: "toast-error",
                })
                .goAway(5000);
            } else if (error.response.data.username) {
              this.$toasted
                .show(
                  this.$t("Maaf, username ini sudah digunakan user lain."),
                  {
                    className: "toast-error",
                  }
                )
                .goAway(5000);
            }
          }
        }
        this.$store.commit("set", false);
      }
    },
    usernameValidation() {
      this.register.username = this.register.username.replace(/\s/g, "");
    },
    passwordValidation() {
      const lowercase = /[a-z]+/;
      const uppercase = /[A-Z]+/;
      const maxLength = /.{8,}/;
      const minLength = /[0-9]+/;
      const symbol = /[^A-Za-z0-9]/;

      // prettier-ignore
      if (lowercase.test(this.register.password) && uppercase.test(this.register.password)) {
        this.oneUpLowCaseVal = false;
      } else {
        this.oneUpLowCaseVal = true;
      }

      if (maxLength.test(this.register.password)) {
        this.maxLengthVal = false;
      } else {
        this.maxLengthVal = true;
      }

      if (minLength.test(this.register.password)) {
        this.minLengthVal = false;
      } else {
        this.minLengthVal = true;
      }

      if (symbol.test(this.register.password)) {
        this.symbolVal = false;
      } else {
        this.symbolVal = true;
      }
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

    // this.register.referral_code = this.$route.query["referral-founder"];
  },
};
</script>

<style>
.home-enter-active,
.home-leave-active {
  transition: opacity 0.5s;
}
.home-enter,
.home-leave-active {
  opacity: 0;
}
</style>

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
  flex-grow: 1;
  position: relative;
  overflow-y: hidden;
  min-height: 470px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 90px;

  padding: 40px 0;
}

.card {
  width: 480px;
  padding: 40px;
  background-color: #27303f;
  border-radius: 20px;
  position: relative;
}

.input label {
  font-weight: 350;
  font-size: 14px;
}

.title {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
}

.subtitle {
  font-size: 14px;
  font-style: normal;
  font-weight: 350;
  line-height: 24px;
  letter-spacing: 0.03em;
  margin-bottom: 40px;
}

.subtitle u {
  font-weight: 600;
  color: #a692ed;
  cursor: pointer;
  transition: 300ms;
  text-decoration: none;
}

.subtitle u:hover {
  opacity: 0.7;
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

.right-icon {
  position: absolute;
  top: 54%;
  transform: translate(0, -50%);
  right: 16px;
  cursor: pointer;
}

.policy {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #bbbbbb;

  margin-bottom: 20px;
}

.policy a {
  text-decoration: none;
  font-weight: 600;
  color: #a692ed;
}

.m-left-icon,
.m-right-icon,
.m-subtitle {
  display: none;
}

.pass-warn {
  margin-bottom: 20px;
  position: relative;
}

.pass-warn p,
.pass-warn ul li {
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ff948f;
}

.pass-warn ul li {
  margin-left: 14px;
}

@media only screen and (max-width: 640px) {
  .input label,
  .title,
  .subtitle,
  .right-icon {
    display: none;
  }

  .container {
    background: #1a202c;
  }

  .card-wrapper {
    all: unset;
  }

  .card {
    position: unset;
    top: unset;
    left: unset;
    transform: unset;
    background: none;
    box-shadow: unset;
    backdrop-filter: unset;
    padding: unset;
    border: unset;
    border-radius: unset;

    margin: 0;
    width: 100%;
    padding: 40px 25px;
  }

  .title {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #fafafa;
    margin-top: 29px;
  }

  .m-left-icon {
    position: absolute;
    top: 30%;
    transform: translate(0, -30%);
    left: 16px;
    display: block;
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
    margin-bottom: 15px;
    margin-top: 0;
  }

  .input:last-child {
    margin-bottom: 25px;
  }

  .input input:focus {
    background: #1a202c;
    border: 1px solid #532bdc;
    box-sizing: border-box;
    box-shadow: 0px 4px 40px rgba(83, 43, 220, 0.5);
    border-radius: 12px;
  }

  .m-right-icon {
    display: block;
    position: absolute;
    top: 30%;
    transform: translate(0, -30%);
    right: 16px;
    cursor: pointer;
  }

  .m-subtitle {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0.03em;
    margin-top: 15px;
    display: block !important;
    text-align: center;
    font-family: "Poppins", sans-serif;
    color: #bdbdbd;
  }

  .m-subtitle u {
    font-weight: 600;
    color: #a692ed;
    cursor: pointer;
    transition: 300ms;
  }

  .m-subtitle u:hover {
    opacity: 0.7;
  }

  .button-wrapper {
    margin-top: 10px;
  }
}
</style>

<style scoped>
.illus {
  width: 540px;
  height: 540px;
  position: relative;
}

.copyright {
  bottom: -20px;
  font-family: "Poppins";
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
  width: 480px;
  margin-top: 4px;
}

@media only screen and (max-width: 640px) {
  .illus,
  .copyright {
    display: none;
  }
}
</style>
