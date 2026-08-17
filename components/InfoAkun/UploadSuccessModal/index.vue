<i18n>
{
  "en": {
    "Upload data berhasil": "Data uploaded succesfully",
    "Terima kasih, data kamu akan diverikasi oleh admin terlebih dahulu": "Thank you and we will start the verification process as soon as possible."
  },
  "id": {
    "Upload data berhasil": "Upload data berhasil",
    "Terima kasih, data kamu akan diverikasi oleh admin terlebih dahulu": "Terima kasih, data kamu akan diverikasi oleh admin terlebih dahulu"
  }
}
</i18n>

<template>
  <Fragment v-show="isShow">
    <section class="root" v-show="isShow">
      <section class="body">
        <nuxt-img
          src="/icon/white-close.svg"
          alt="Close"
          class="close"
          @click="onHide"
        />
        <nuxt-img
          src="/illustration/success-upload.png"
          alt="Success upload"
          class="image"
        />

        <h1 class="card-title">{{ $t("Upload data berhasil") }}</h1>
        <h3 class="card-subtitle">
          {{
            $t(
              "Terima kasih, data kamu akan diverikasi oleh admin terlebih dahulu"
            )
          }}
        </h3>

        <section class="spacer" />

        <Button title="Oke" :onClick="onHide" />
      </section>
    </section>
    <section class="bg" @click="onHide" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import Button from "@/components/Button";

export default {
  components: { Fragment, Button },
  props: { isShow: Boolean, onHide: Function },
};
</script>

<style scoped>
.bg {
  position: absolute;
  width: 100vw;
  height: 100vh;
  opacity: 0.6;
  background-color: #000000;
  z-index: 99;
  position: fixed;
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
  border: 1px solid #5f5f5f;
  border-radius: 20px;
}

.body {
  width: 480px;
  position: relative;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 20px;
}

.image {
  width: 300px;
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

.button-submit:hover {
  opacity: 0.7;
}

.close {
  align-self: flex-end;
  cursor: pointer;
}

.close:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .bg {
    width: unset;
    height: unset;
    opacity: unset;
    background-color: unset;
    z-index: unset;
    position: unset;
  }

  .root {
    top: unset;
    left: unset;
    transform: unset;
    width: 100vw;
    height: 100vh;
    z-index: 999;
    position: fixed;
    box-shadow: unset;
    backdrop-filter: unset;
    background: unset;
    border: none;
    border-radius: 0;

    background: #1a202c;
  }

  .body {
    width: 100%;
    height: 100%;
    position: unset;
    padding: 25px;

    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 20px;
  }

  .card-subtitle {
    font-size: 14px;
    line-height: 140%;
    text-align: center;
    letter-spacing: 0.003em;
    color: #cecece;
  }

  .spacer {
    flex-grow: 1;
  }

  .close {
    display: none;
  }

  .button {
    position: fixed;
    bottom: 25px;
    width: calc(100vw - 50px);
  }

  .image {
    width: 245px;
    margin-top: 70px;
    margin-bottom: 30px;
  }
}
</style>
