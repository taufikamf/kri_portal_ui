<i18n>
{
  "en": {
    "Ubah Nama Lengkap": "Change your name",
    "Nama Lengkap": "Name",
    "nama lengkap sesuai KTP": "use identity card name"
  },
  "id": {
    "Ubah Nama Lengkap": "Ubah Nama Lengkap",
    "Nama Lengkap": "Nama Lengkap",
    "nama lengkap sesuai KTP": "nama lengkap sesuai KTP"
  }
}
</i18n>

<template>
  <Fragment v-show="isShow">
    <section class="root" v-show="isShow">
      <section class="body">
        <header>
          <section class="card-header">
            <h1>{{ $t("Ubah Nama Lengkap") }}</h1>
            <nuxt-img
              src="/icon/white-close.svg"
              alt="Close"
              class="close"
              @click="onHide"
            />
          </section>

          <section class="input-wrapper">
            <label for="nama-lengkap-modal">{{ $t("Nama Lengkap") }}</label>
            <input
              id="nama-lengkap-modal"
              type="text"
              :placeholder="$t('nama lengkap sesuai KTP')"
              v-model="akun.namaLengkap"
            />
          </section>
          <Button
            :onClick="() => onHide()"
            :isDisabled="this.akun.namaLengkap === ''"
            title="Simpan"
          />
        </header>
      </section>
    </section>
    <section class="bg" @click="onHide" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";

export default {
  name: "NamaLengkapModal",
  components: { Fragment },
  props: { isShow: Boolean, onHide: Function, akun: Object },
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

  top: 0;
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
  padding: 40px 40px 70px 40px;
  position: relative;
}

.card-header {
  width: 100%;
  display: flex;

  justify-content: space-between;

  margin-bottom: 40px;
}

.card-header h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
}

.card-header .close {
  cursor: pointer;
}

.card-header .close:hover {
  opacity: 0.7;
}

.input-wrapper {
  position: relative;
}

.input-wrapper label {
  font-weight: 600;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0.03em;

  display: block;
  margin-bottom: 8px;
}

.input-wrapper input {
  width: 400px;
  height: 48px;

  background: #ffffff;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;

  margin-bottom: 20px;
}
</style>
