<i18n>
{
  "en": {
    "Info login kamu salah, silakan coba lagi.": "Invalid login info, please try again.",
    "Belum punya akun?": "Do not have account yet?",
    "Daftar": "Register",
    "Lupa password?": "Forgot Password?"
  },
  "id": {
    "Info login kamu salah, silakan coba lagi.": "Info login kamu salah, silakan coba lagi.",
     "Belum punya akun?": "Belum punya akun?",
    "Daftar":"Daftar",
    "Lupa password?": "Lupa password?" 
  }
}
</i18n>

<template>
  <div class="container">
    <!-- 
    <client-only>
      <MobileHeader title="Login" :onBack="() => $router.go(-1)" />
      <Navbar />
      <section class="card-wrapper">
        <img src="/illustration/login.png" alt="Login" class="illus" />
        <section>
          <section class="card">
            <h1 class="title">Login</h1>
            <h3 class="subtitle">
              {{ $t("Belum punya akun?") }}&nbsp;
              <u @click="$router.push(localeLocation({ path: '/register' }))">{{
                $t("Daftar")
              }}</u>
            </h3>
            <form @submit.prevent="onLogin">
              <div class="input">
                <label for="username">Username/email</label>
                <img
                  :src="`/icon/input/${
                    login.username ? 'white' : 'grey'
                  }-user.svg`"
                  alt="username"
                  class="m-left-icon"
                />
                <input
                  type="text"
                  placeholder="username/email"
                  id="username"
                  v-model="login.username"
                  required
                />
              </div>
              <div class="input">
                <label for="password">Password</label>
                <img
                  :src="`/icon/input/${
                    login.password ? 'white' : 'grey'
                  }-lock.svg`"
                  alt="password"
                  class="m-left-icon"
                />
                <input
                  :type="passwordVisibility ? 'text' : 'password'"
                  placeholder="password"
                  id="password"
                  v-model="login.password"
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
              <p class="m-lupa-password">
                <span
                  @click="
                    $router.push(localeLocation({ path: '/forgot-password' }))
                  "
                  >{{ $t("Lupa password?") }}</span
                >
              </p>
              <button
                class="button"
                :disabled="!login.username || !login.password"
              >
                Login
              </button>
              <button class="button-hide" id="real-button" @click="onSuccess">
                Login
              </button>

              <h3 class="m-subtitle">
                {{ $t("Belum punya akun?") }}&nbsp;
                <u
                  @click="$router.push(localeLocation({ path: '/register' }))"
                  >{{ $t("Daftar") }}</u
                >
              </h3>
            </form>
            <p
              class="lupa-password"
              @click="
                $router.push(localeLocation({ path: '/forgot-password' }))
              "
            >
              {{ $t("Lupa password?") }}
            </p>
          </section>

          <p class="copyright">
            Copyright © 2022
            <strong style="color: #fff">PT. Famindo Kunci Sukses.</strong> All
            rights reserved.
          </p>
        </section>
      </section>
      <Spinner v-if="isLoading" />
      <Spacer />
      <MobileFooter />
      <LoginModal :isShow="isShowModal" :onHide="() => {}" />
    </client-only>
  --></div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";
import LoginModal from "@/components/Login/LoginModal";
import { getUid } from "@/utils/auth.js";

if (process.client) {
  require("@/static/script/gt.js");
}

export default {
  ssr: false,
  name: "LoginPage",
  middleware: "auth",
  auth: "guest",
  transition: { name: "login", mode: "in-out" },
  components: {
    Button,
    Navbar,
    MobileHeader,
    Spinner,
    MobileFooter,
    Spacer,
    LoginModal,
    getUid,
  },
  head() {
    return {
      title: "Login | Community",
      // script: [
      //   {
      //     id: "ze-snippet",
      //     src: "https://static.zdassets.com/ekr/snippet.js?key=3a68e339-e314-49f5-a53b-e3dcbb69bbdd",
      //   },
      // ],
    };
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
    login: {
      username: "",
      password: "",
    },
    isShowModal: false,
    passwordVisibility: false,
  }),
  methods: {
    async getGeetest() {
      let handler = function (captchaObj) {
        document.getElementById("captcha").innerHTML = "";
        captchaObj.appendTo(document.getElementById("captcha"));
        captchaObj
          .onReady(function () {
            document.getElementById("loading").style.display = "none";
          })
          .onSuccess(function () {
            document.getElementById("real-button").click();
          });
      };

      this.$axios
        .get(this.$config.captchaUrl + "/register?t=" + new Date().getTime())
        .then(({ data }) => {
          initGeetest(
            {
              gt: data.gt,
              challenge: data.challenge,
              new_captcha: data.new_captcha,
              offline: !data.success,
              // offline: true,
              product: "float",
              width: "100%",
              lang: "en",
            },
            handler
          );
        });
    },
    async onSuccess() {
      try {
        this.$store.commit("set", true);
        let response = await this.$auth.loginWith("local", {
          data: this.login,
        });

        response = await this.$axios.get("/user/profile");
        this.$auth.setUser(response.data);

        this.login = {
          username: "",
          password: "",
        };

        this.$router.push(
          this.localePath({ path: "/dashboard", query: this.$route.query })
        );
      } catch (error) {
        this.isShowModal = false;
        this.$sentry.captureException(new Error(error));
        console.log(error.response);
        if (error.response.status >= 500) {
          this.$router.push({
            path: "/error?path=",
          });
          return;
        } else {
          this.$toasted
            .show(this.$t("Info login kamu salah, silakan coba lagi."), {
              className: "toast-error",
            })
            .goAway(5000);
        }
        this.$store.commit("set", false);
      }
    },
    async onLogin() {
      this.onSuccess();
    },
  },
  beforeMount() {
    const encoded = encodeURIComponent(
      String(process.env.KUNCI_COMMNUNITY_URL)
    );
    window.location.replace(
      `${
        process.env.KUNCI_ID_URL
      }/sync-account?domain=${encoded}&browser_id=${getUid()}`
    );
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
.button-hide {
  display: none;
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
  min-height: 470px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 90px;
}

.card {
  width: 480px;
  padding: 40px;
  border-radius: 20px;
  background-color: #27303f;
  position: relative;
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
  margin-bottom: 30px;
}

.subtitle u {
  font-weight: 550;
  color: #a692ed;
  cursor: pointer;
  transition: 300ms;
  text-decoration: none;
}

.subtitle u:hover {
  opacity: 0.7;
}

.lupa-password {
  margin-top: 20px;
  font-size: 14px;
  font-weight: 550;
  color: #a692ed;
  cursor: pointer;
  text-decoration: none;
  transition: all 300ms;
}

.lupa-password:hover {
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

.input label {
  font-weight: 350;
  font-size: 14px;
}

.input input:focus {
  box-shadow: 0px 10px 90px rgba(83, 43, 220, 0.9);
  border: 1px solid #532bdc;
}

.right-icon {
  position: absolute;
  top: 56%;
  transform: translate(0, -50%);
  right: 16px;
  cursor: pointer;
}

.m-left-icon,
.m-right-icon,
.m-lupa-password,
.m-subtitle {
  display: none;
}

@media only screen and (max-width: 640px) {
  .title,
  .subtitle,
  .lupa-password,
  .input label,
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
    box-shadow: unset;
    backdrop-filter: unset;
    padding: unset;
    background: unset;
    border: unset;
    border-radius: unset;
    margin: 0;
    width: 100%;
    padding: 40px 25px;
  }

  .m-lupa-password {
    font-weight: 600;
    font-size: 12px;
    line-height: 140%;
    align-items: center;
    justify-content: flex-end;
    text-align: right;
    text-decoration-line: underline;
    color: #a692ed;
    margin-bottom: 25px;
    display: flex;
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
}
</style>

<style scoped>
.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  width: 100%;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;

  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  height: 48px;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

.button:disabled {
  opacity: 0.5;
}

@media only screen and (max-width: 640px) {
  .button {
    border-radius: 12px;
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
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
  margin-top: 15px;
}

@media only screen and (max-width: 640px) {
  .illus,
  .copyright {
    display: none;
  }
}
</style>
