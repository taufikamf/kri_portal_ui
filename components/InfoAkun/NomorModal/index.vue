<template>
  <Fragment v-show="isShow">
    <section class="root" v-show="isShow">
      <section class="body">
        <PageIndexZero
          :setPageIndex="setPageIndex"
          :onHide="onHide"
          v-if="pageIndex === 0"
          :akun="akun"
          :onChangeNomorHp="onChangeNomorHp"
        />
        <!-- <PageIndexOne
          :setPageIndex="setPageIndex"
          :onHide="onHide"
          v-if="pageIndex === 1"
        /> -->
      </section>
    </section>
    <section class="bg" @click="onHide" v-show="isShow" />
  </Fragment>
</template>

<script>
import PageIndexZero from "@/components/InfoAkun/NomorModal/PageIndexZero";
import PageIndexOne from "@/components/InfoAkun/NomorModal/PageIndexOne";
import { Fragment } from "vue-fragment";

export default {
  name: "NomorModal",
  components: { PageIndexZero, PageIndexOne, Fragment },
  props: {
    isShow: Boolean,
    onHide: Function,
    akun: Object,
    onChangeNomorHp: Function,
  },
  data: () => {
    return { pageIndex: 0 };
  },
  methods: {
    setPageIndex: function (value) {
      this.pageIndex = value;
    },
  },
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
</style>
