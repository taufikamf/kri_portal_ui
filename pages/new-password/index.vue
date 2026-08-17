<i18n>
{
  "en": {
    "Atur Ulang Password": "Reset Password",
    "Buat password baru": "Create new password",
    "Password Baru": "New Password",
    "password baru": "new password",
    "Konfirmasi Password Baru": "Confirmed your new password",
    "konfirmasi password baru": "re-type your new password",
    "password harus terdiri atas:": "Password must contain:",
    "minimal 1 angka": "at least 1 number",
    "minimal 8 karakter": "at least 8 characters",
    "minimal 1 kapital & 1 huruf kecil": "at least 1 uppercase letter & 1 lowercase letter",
    "minimal 1 karakter spesial": "at least 1 special character",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Password baru tidak cocok!.": "New password doesn't match!"
  },
  "id": {
    "Atur Ulang Password": "Atur Ulang Password",
    "Buat password baru":"Buat password baru",
    "Password Baru": "Password Baru",
    "password baru": "password baru",
    "Konfirmasi Password Baru": "Konfirmasi Password Baru",
    "konfirmasi password baru": "konfirmasi password baru",
    "password harus terdiri atas:": "password harus terdiri atas:",
    "minimal 1 angka": "minimal 1 angka",
    "minimal 8 karakter": "minimal 8 karakter",
    "minimal 1 kapital & 1 huruf kecil": "minimal 1 kapital & 1 huruf kecil",
    "minimal 1 karakter spesial": "minimal 1 karakter spesial",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Password baru tidak cocok!.": "Password baru tidak cocok!."
  }
}
</i18n>

<template>
  <div class="container">
    <Navbar />
    <section class="card-wrapper">
      <MobileHeader
        title="Atur Ulang Password"
        :onBack="() => $router.push({ path: '/login' })"
      />
      <section class="card">
        <h1 class="card-title">{{ $t("Atur Ulang Password") }}</h1>
        <h3 class="card-subtitle">{{ $t("Buat password baru") }}</h3>

        <form action="" @submit.prevent="onSubmit">
          <div class="input">
            <label for="password">{{ $t("Password Baru") }}</label>

            <img
              :src="
                password.length
                  ? '/icon/input/white-lock.svg'
                  : '/icon/input/grey-lock.svg'
              "
              alt="password"
              class="m-left-icon"
            />

            <input
              :type="passwordVisibility ? 'text' : 'password'"
              :placeholder="$t('password baru')"
              id="password"
              v-model="password"
              @input="passwordValidation"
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
              err.maxLengthVal ||
              err.minLengthVal ||
              err.symbolVal ||
              err.oneUpLowCaseVal
            "
          >
            <p>{{ $t("password harus terdiri atas:") }}</p>
            <ul>
              <li v-if="err.minLengthVal">{{ $t("minimal 1 angka") }}</li>
              <li v-if="err.maxLengthVal">{{ $t("minimal 8 karakter") }}</li>
              <li v-if="err.oneUpLowCaseVal">
                {{ $t("minimal 1 kapital & 1 huruf kecil") }}
              </li>
              <li v-if="err.symbolVal">
                {{ $t("minimal 1 karakter spesial") }}
              </li>
            </ul>
          </section>

          <div class="input">
            <label for="re-password">{{
              $t("Konfirmasi Password Baru")
            }}</label>

            <img
              :src="
                rePassword.length
                  ? '/icon/input/white-lock.svg'
                  : '/icon/input/grey-lock.svg'
              "
              alt="re-password"
              class="m-left-icon"
            />

            <input
              :type="rePasswordVisibility ? 'text' : 'password'"
              :placeholder="$t('konfirmasi password baru')"
              id="re-password"
              v-model="rePassword"
              required
            />
            <img
              :src="
                rePasswordVisibility
                  ? '/icon/input/eye.svg'
                  : '/icon/input/crossed-eye.svg'
              "
              alt="password"
              class="right-icon"
              @click="rePasswordVisibility = !rePasswordVisibility"
            />
            <img
              :src="
                rePasswordVisibility
                  ? '/icon/input/white-eye.svg'
                  : '/icon/input/white-crossed-eye.svg'
              "
              alt="password"
              class="m-right-icon"
              @click="rePasswordVisibility = !rePasswordVisibility"
            />
          </div>

          <Button
            title="Atur Ulang Password"
            :isDisabled="
              !password ||
              !rePassword ||
              err.maxLengthVal ||
              err.minLengthVal ||
              err.symbolVal ||
              err.oneUpLowCaseVal
            "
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
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";

export default {
  name: "ForgotPasswordNewPage",
  components: {
    Navbar,
    Button,
    MobileHeader,
    Spinner,
    MobileFooter,
    Spacer,
  },
  head() {
    return {
      title: "Password Baru | Community",
    };
  },
  data: () => ({
    password: "",
    rePassword: "",
    passwordVisibility: false,
    rePasswordVisibility: false,
    emailData: "",
    token: "",

    err: {
      maxLengthVal: false,
      minLengthVal: false,
      symbolVal: false,
      oneUpLowCaseVal: false,
    },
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
        await this.$axios.post("/user/forgot-password/reset", {
          password: this.password,
          confirm_password: this.rePassword,
          token: this.token,
        });

        this.password = "";
        this.rePassword = "";
        this.passwordVisibility = false;
        this.rePasswordVisibility = false;
        this.$router.push({ path: "/new-password/success" });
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
            } else if (
              error.response.data.password == "Password doesn't match"
            ) {
              this.$toasted
                .show(this.$t("Password baru tidak cocok!."), {
                  className: "toast-error",
                })
                .goAway(5000);
            } else if (error.response?.data?.token?.length) {
              this.$router.push(
                this.localeLocation({ path: "/forgot-password/expired" })
              );
            }
          }
        }
        this.$store.commit("set", false);
      }
    },
    passwordValidation() {
      const lowercase = /[a-z]+/;
      const uppercase = /[A-Z]+/;
      const maxLength = /.{8,}/;
      const minLength = /[0-9]+/;
      const symbol = /[^A-Za-z0-9]/;

      this.err.oneUpLowCaseVal = !(
        lowercase.test(this.password) && uppercase.test(this.password)
      );
      this.err.maxLengthVal = !maxLength.test(this.password);
      this.err.minLengthVal = !minLength.test(this.password);
      this.err.symbolVal = !symbol.test(this.password);
    },
  },
  beforeMount() {
    this.emailData =
      this.$auth.$storage.getLocalStorage("forgot_password").email;
    this.token = this.$route.query.token;
  },
};
</script>

<style scoped>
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
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  background: #1a202c;
  backdrop-filter: blur(20.3526px);
  padding: 40px;

  border: 1px solid #5f5f5f;
  border-radius: 20px;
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
  font-weight: 400;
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

.right-icon {
  position: absolute;
  top: 54%;
  transform: translate(0, -50%);
  right: 16px;
  cursor: pointer;
}

.m-left-icon,
.m-content,
.m-back,
.m-right-icon {
  display: none;
}

@media only screen and (max-width: 640px) {
  .card-title,
  .right-icon,
  .input label {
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

    width: 100%;
    padding: 0 25px;
  }

  .button {
    margin-top: 25px;
    border-radius: 12px;
  }

  .card-subtitle {
    font-size: 12px;
    line-height: 150%;
    display: flex;
    align-items: center;
    letter-spacing: 0.3px;

    color: #bdbdbd;

    margin-top: 40px;
    margin-bottom: 25px;
  }

  .input {
    margin-bottom: 15px;
    position: relative;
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
    margin: 0;
  }

  .input input:focus {
    background: #1a202c;
    border: 1px solid #532bdc;
    box-sizing: border-box;
    box-shadow: 0px 4px 40px rgba(83, 43, 220, 0.5);
    border-radius: 12px;
  }

  .m-left-icon {
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
    left: 16px;
    display: block;
  }

  .m-right-icon {
    display: block;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
    right: 16px;
    cursor: pointer;
  }
}
</style>
