<i18n>
{
  "en": {
    "Belum Verifikasi": "Not Verified Yet",
    "Mohon lakukan verifikasi akun untuk mengakses fitur-fitur di KRI.": "Please Verify your account in order to get full access of every KunciCoin feature."
  },
  "id": {
    "Belum Verifikasi": "Belum Verifikasi",
    "Mohon lakukan verifikasi akun untuk mengakses fitur-fitur di KRI.": "Please Verify your account in order to get full access of every KunciCoin feature."
  }
}
</i18n>

<template>
  <Fragment>
    <section class="root" v-if="isShow">
      <section class="card">
        <section class="header">
          <img src="/icon/white-close.svg" alt="Close" @click="onHide" />
        </section>

        <img
          src="/illustration/verification.svg"
          alt="Belum Verifikasi"
          class="image"
        />

        <h1 class="card-title">{{ $t("Belum Verifikasi") }}</h1>
        <h3 class="card-subtitle">
          {{
            $t(
              "Mohon lakukan verifikasi akun untuk mengakses fitur-fitur di KRI."
            )
          }}
        </h3>

        <section style="flex-grow: 1" />
        <Button
          title="Verifikasi Akun"
          :onClick="
            () => {
              goToKyc();
              onHide();
            }
          "
        />
      </section>
    </section>

    <section class="bg" @click="onHide" v-if="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import Button from "@/components/Button";

export default {
  name: "NotVerifiedModal",
  props: { isShow: Boolean, onHide: Function },
  components: { Fragment, Button },
  methods: {
    goToKyc() {
      window.location.href = `${process.env.KUNCI_ID_URL}/account-verification`;
    },
  },
};
</script>

<style scoped>
.bg {
  width: 100vw;
  height: 100%;

  opacity: 0.6;
  background-color: #000000;

  z-index: 99;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.root {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 480px;
  z-index: 999;
  position: fixed;

  background: #1a202c;
  background: #1a202c;

  border-radius: 20px;
}

.card {
  width: 480px;
  background: #1a202c;
  background: #1a202c;
  padding: 40px;
  border: 1px solid #5f5f5f;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  width: 100%;
  display: flex;
  justify-content: flex-end;
}
.header img {
  cursor: pointer;
}
.header img:hover {
  opacity: 0.7;
}

.image {
  width: 180px;

  margin-top: 20px;
  margin-bottom: 30px;
}

.card-title {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;

  text-align: center;
  letter-spacing: 0.03em;

  margin-bottom: 10px;
}

.card-subtitle {
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-bottom: 40px;

  text-align: center;
}

@media only screen and (max-width: 640px) {
  .button {
    position: fixed;
    bottom: 25px;
    width: calc(100vw - 50px);
  }

  .bg {
    display: none;
  }

  .root {
    position: fixed;
    left: 0;
    top: 0;

    transform: unset;

    width: 100%;
    height: 100%;
    z-index: 999;

    background: #1a202c;
    box-shadow: unset;
    backdrop-filter: unset;
    /* Note: backdrop-filter has minimal browser support */

    border-radius: unset;

    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .card {
    display: flex;
    flex-direction: column;
    flex-grow: 1;

    width: 100vw;
    padding: 25px;

    background: unset;
    box-shadow: unset;
    backdrop-filter: unset;

    border: unset;
    border-radius: 0;
  }

  .card-subtitle {
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #a0aec0;
  }

  .header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .header img {
    display: none;
  }

  .divider {
    display: none;
  }

  .body {
    padding: 0;
    flex-grow: 1;
  }

  .mBack {
    display: flex;
    width: 100%;
    justify-content: flex-start;
  }

  .mBackButton {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 40px;
    height: 40px;

    background: #27303f;
    border-radius: 8px;
  }

  .button {
    padding: 0;
    height: 40px;
  }

  .image {
    width: 180px;

    margin-top: 70px;
    margin-bottom: 30px;
  }
}
</style>
