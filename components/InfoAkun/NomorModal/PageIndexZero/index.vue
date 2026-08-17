<i18n>
{
  "en": {
    "Tambah No. Hp": "Add Mobile Number",
    "No. Hp": "Your mobile number"
  },
  "id": {
    "Tambah No. Hp": "Tambah No. Hp",
    "No. Hp": "No. Hp"
  }
}
</i18n>

<template>
  <Fragment>
    <section class="card-header">
      <h1>{{ $t("Tambah No. Hp") }}</h1>
      <nuxt-img
        src="/icon/white-close.svg"
        alt="Close"
        class="close"
        @click="onHide"
      />
    </section>

    <section class="input-wrapper">
      <label htmlFor="noHp">{{ $t("No. Hp") }}</label>
      <input
        id="noHp"
        type="text"
        placeholder="08123456789"
        :value="akun.nomorHp"
        @input="onChangeNomorHp"
      />
    </section>
    <Button
      :onClick="onHide"
      :isDisabled="akun.nomorHp === ''"
      title="Simpan"
    />
  </Fragment>
</template>

<script>
import Button from "@/components/Button";
import { Fragment } from "vue-fragment";

export default {
  components: { Button, Fragment },
  props: {
    setPageIndex: Function,
    onHide: Function,
    akun: Object,
    onChangeNomorHp: Function,
  },
  computed: {
    isValidNoHp: function () {
      return { isDisabled: akun.nomorHp === "", title: "Verifikasi Nomor" };
    },
  },
};
</script>

<style scoped>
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
