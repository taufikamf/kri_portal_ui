<template>
  <section class="mitra-kami">
    <h1>Terdaftar di</h1>
    <section v-for="(exchangeArray, index) in exchanges" :key="index">
      <a
        v-for="exchange in exchangeArray"
        :key="exchange.code"
        :href="exchange.url"
        target="_blank"
        :id="`redirect-${exchange.code}`"
      >
        <nuxt-img
          :src="`/icon/${exchange.code}-mitra.svg`"
          :alt="exchange.code"
        />
      </a>
    </section>
  </section>
</template>

<script>
import { Slider, SliderItem } from "vue-easy-slider";
import exchangesData from "@/constants/exchanges";

export default {
  components: {
    Slider,
    SliderItem,
  },
  data: () => ({
    exchanges: [],
  }),
  created() {
    const _exchange = [];

    for (let i = 0; i < exchangesData.length / 4; i++) {
      _exchange.push(exchangesData.slice(i * 4, i * 4 + 4));
    }

    this.exchanges = _exchange;
  },
};
</script>

<style scoped>
.mitra-kami {
  width: 1180px;
  margin: 0 auto;
}

.mitra-kami > h1 {
  font-weight: 600;
  font-size: 36px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.mitra-kami > section {
  margin-top: 55px;
  display: flex;
  justify-content: center;
  gap: 50px;
}

@media only screen and (max-width: 640px) {
  .mitra-kami {
    width: 100%;
  }

  .mitra-kami > h1 {
    font-size: 20px;
  }

  .mitra-kami > section {
    align-items: center;
    flex-direction: column;
    gap: 20px;
  }

  .mitra-kami > section:not(:nth-child(2)) {
    margin-top: 20px;
  }

  .mitra-kami img {
    height: 30px;
  }
}
</style>
