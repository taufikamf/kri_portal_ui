<template>
  <client-only>
    <Slider
      :interval="5000"
      :speed="1000"
      height="90px"
      width="1180px"
      :indicators="false"
      class="slider-banner"
      style="display: none"
    >
      <!-- <SliderItem>
      <MaintenanceBanner />
    </SliderItem> -->
      <!-- <SliderItem>
        <section class="maintenance-banner-done gradient-maintenance-done">
          <img src="/illustration/maintenance_desktop.png" alt="Maintenance" />
          <p>
            Pemeliharaan sistem telah selesai. Anda dapat menggunakan fitur KRI.
          </p>
        </section>
      </SliderItem> -->
      <SliderItem>
        <WarningBanner />
      </SliderItem>
      <SliderItem v-for="exchange in exchanges" :key="exchange.code">
        <section class="banner-hot" :style="exchange.style">
          <a
            :href="exchange.url"
            target="_blank"
            :id="`redirect-${exchange.code}`"
          >
            <section class="main-banner">
              <nuxt-img
                class="banner-img"
                :src="`/illustration/${exchange.code}_desktop.png`"
                :alt="exchange.code"
              />
              <p>
                BRACE YOURSELF! : KunciCoin is now listed on<img
                  :src="`/icon/${exchange.code}-logo.svg`"
                  :alt="exchange.code"
                />
              </p>
              <button class="btn-check">Check Now</button>
            </section>
          </a>
        </section>
      </SliderItem>
    </Slider>
  </client-only>
</template>

<script>
import { Slider, SliderItem } from "vue-easy-slider";
import WarningBanner from "./WarningBanner";
import MaintenanceBanner from "./MaintenanceBanner";
import exchangesData from "@/constants/exchanges";

export default {
  components: {
    Slider,
    SliderItem,
    WarningBanner,
    MaintenanceBanner,
  },
  data: () => ({
    exchanges: [],
  }),
  created() {
    this.exchanges = [...exchangesData].reverse().slice(0, 10);
  },
};
</script>

<style scoped>
.maintenance-banner-done {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 20px;
}

.maintenance-banner-done p {
  font-size: 18px;
  line-height: 110%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.maintenance-banner-done img {
  width: 89px;
}
</style>

<style scoped>
.slider-banner {
  margin: 0 auto;
  z-index: 1;
}

@media only screen and (max-width: 640px) {
  .slider-banner {
    display: none;
  }
}
</style>

// Item

<style scoped>
.banner-hot {
  width: 1180px;
  height: 90px;
  margin: 0 auto;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.banner-hot > a {
  text-decoration: none;
}

.banner-hot > a > .main-banner > .banner-img {
  height: 90px;
}

.banner-hot > a > .main-banner {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}

.banner-hot > a > .main-banner > .btn-check {
  padding: 10px 16px;
  width: 112px;
  background: #ffffff;
  color: #3267e3;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}

.banner-hot > a > .main-banner > .btn-check:hover {
  opacity: 0.7;
}

.banner-hot > a > .main-banner > p {
  display: flex;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  display: flex;
  align-items: center;
  letter-spacing: 0.003em;

  color: #ffffff;
}

.banner-hot > a > .main-banner > p > img {
  height: 25px;
  margin-left: 10px;
}

@media only screen and (max-width: 640px) {
  .banner-hot {
    display: none;
  }
}
</style>
