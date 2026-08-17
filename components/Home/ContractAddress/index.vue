<i18n>
{
  "en": {
    "Ini adalah smart contract yang valid": "This smart contract is valid",
    "Berhasil disalin.": "Copied."
  },
  "id": {
    "Ini adalah smart contract yang valid": "Ini adalah smart contract yang valid",
    "Berhasil disalin.": "Berhasil disalin."
  }
}
</i18n>

<template>
  <div class="contract-address">
    <h3>KUNCI Coin BSC contract</h3>
    <p>0x6cf271270662be1c4fc1b7bb7d7d7fc60cc19125</p>

    <nuxt-img
      src="/icon/copy-home.svg"
      alt="copy bsc"
      class="copy"
      @click="copyText"
    />

    <div class="smart-valid">
      <nuxt-img
        src="/icon/info-circle.svg"
        alt="copy bsc"
        @click="isShow.valid = !isShow.valid"
      />

      <section v-show="isShow.valid">
        <nuxt-img src="/icon/blue-triangle.svg" alt="info" />

        <div>
          <nuxt-img src="/icon/blue-info.svg" alt="info" />
          <p>{{ $t("Ini adalah smart contract yang valid") }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
// Libraries
import copy from "copy-to-clipboard";

export default {
  methods: {
    copyText() {
      copy("0x6cf271270662be1c4fc1b7bb7d7d7fc60cc19125");
      this.$toasted
        .show(this.$t("Berhasil disalin."), {
          className: "toast-success",
        })
        .goAway(1000);
    },
  },
  data: () => ({
    isShow: {
      valid: false,
    },
  }),
};
</script>

<style scoped>
.contract-address {
  height: 44px;
  background-color: #323d4d;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-wrap: wrap;
}

.contract-address > h3 {
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.contract-address > p {
  margin-left: 10px;

  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.contract-address > .copy {
  margin-left: 20px;
  cursor: pointer;
}

@media only screen and (max-width: 640px) {
  .contract-address {
    height: 65px;
    align-content: center;
  }

  .contract-address > h3 {
    font-size: 14px;
  }

  .contract-address > p {
    font-size: 12px;
  }

  .contract-address > .copy {
    margin-left: 7px;
  }
}
</style>

<style scoped>
.smart-valid {
  position: relative;
  display: flex;
  align-items: center;
  margin-left: 20px;
}

.smart-valid > section {
  position: absolute;
  min-width: 240px;
  right: 0;
  top: 40px;
  background: #d6e1f9;
  display: flex;

  padding: 5px 10px;
}

.smart-valid > section > img {
  position: absolute;
  right: 5px;
  top: -6px;
}

.smart-valid > section > div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.smart-valid > section p {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #254ca7;
}

@media only screen and (max-width: 640px) {
  .smart-valid {
    margin-left: 7px;
  }
}
</style>
