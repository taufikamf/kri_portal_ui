<i18n>
{
  "en": {
    "Apakah anda yakin ingin logout dari aplikasi?": "Are you sure you want to logout from Community?",
    "Ya": "Yes",
    "Tidak": "No"
  },
  "id": {
    "Apakah anda yakin ingin logout dari aplikasi?": "Apakah anda yakin ingin logout dari aplikasi?",
    "Ya": "Ya",
    "Tidak": "Tidak"
  }
}
</i18n>

<template>
  <Fragment v-show="isShow">
    <section class="root" v-show="isShow">
      <nuxt-img src="/icon/white-close.svg" alt="Close" @click="onHide" />
      <h3 class="center">
        {{ $t("Apakah anda yakin ingin logout dari aplikasi?") }}
      </h3>
      <section class="buttons">
        <button class="secondary-button" @click="onHide">
          {{ $t("Tidak") }}
        </button>
        <button class="primary-button" @click="onLogout">{{ $t("Ya") }}</button>
      </section>
    </section>
    <section class="bg" @click="onHide" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import axios from "axios";

export default {
  name: "LogoutModal",
  components: { Fragment },
  props: { isShow: Boolean, onHide: Function },
  methods: {
    async onLogout() {
      await axios.post(
        `${process.env.API_KUNCI_ID_URL}/user/auth/logout`,
        null,
        {
          headers: {
            Authorization: `KUNCI_ID${
              this.$auth.strategy.token.get().split("KRI")[1]
            }`,
          },
        }
      );
      await this.$auth.logout();
      this.$router.push({ path: "/" });
    },
  },
};
</script>

<style scoped>
.bg,
.root {
  display: none;
}

@media only screen and (max-width: 640px) {
  .bg {
    display: block;
    position: absolute;
    width: 100vw;
    height: 100vh;
    opacity: 0.6;
    background-color: #000000;
    z-index: 99;
    position: fixed;
    top: 0;
  }

  .root {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: calc(100vw - (25px * 2));
    z-index: 999;
    position: fixed;
    background: #1a202c;
    border: 1px solid #5f5f5f;
    border-radius: 12px;

    padding: 15px;

    display: flex;
    flex-direction: column;
  }

  .root img {
    align-self: flex-end;
  }

  .center {
    margin-top: 25px;
    margin-bottom: 40px;

    font-style: normal;
    font-weight: 500;
    font-size: 14px;
    line-height: 140%;
    text-align: center;
    letter-spacing: 0.003em;
    color: #ffffff;

    padding: 0 10px;
  }

  .buttons {
    width: 100%;

    display: flex;
    gap: 15px;
    justify-content: space-between;
    padding: 0 10px;
  }

  .buttons button {
    width: 100%;
    height: 32px;
    border-radius: 8px;
    outline: none;

    font-family: "Poppins", sans-serif;
    font-weight: 600;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    max-width: 130px;
  }

  .secondary-button {
    background: none;
    color: #a692ed;
    border: 1px solid #a692ed;
  }

  .primary-button {
    background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
    color: #fff;
    border: none;
  }
}
</style>
