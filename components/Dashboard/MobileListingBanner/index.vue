<template>
  <client-only>
    <Slider
      :duration="5000"
      :speed="1000"
      height="50px"
      width="100%"
      :indicators="false"
      class="m-slider-banner"
      navigationEnabled="true"
      style="display: none"
    >
      <!-- <SliderItem>
      <section class="m-maintenance-kri">
        <img class="legal" src="/icon/maintenance-kri.svg" alt="maintenance" />
        <p class="m-wording-maintenance-kri">
          <strong>Mohon maaf,</strong> website dalam pemeliharaan. Fitur di KRI
          tidak dapat digunakan hingga 5 April 2022.
        </p>
      </section>
    </SliderItem> -->
      <!-- <SliderItem>
        <section class="maintenance-banner gradient-maintenance-done">
          <nuxt-img
            src="/illustration/maintenance_desktop.png"
            alt="Maintenance"
          />
          <p>
            Pemeliharaan sistem telah selesai. Anda dapat menggunakan fitur KRI.
          </p>
        </section>
      </SliderItem> -->

      <SliderItem>
        <section
          class="m-warning"
          @click="() => $router.push({ path: '/legal-statement' })"
        >
          <nuxt-img class="legal" src="/icon/warning-legal.svg" alt="warning" />
          <p class="m-wording-warning">
            Waspadai penipuan pihak-pihak yang mengaku sebagai KunciCoin.
            <strong><u>Selengkapnya.</u></strong>
          </p>
        </section>
      </SliderItem>
      <SliderItem v-for="exchange in exchanges" :key="exchange.code">
        <section class="m-header-hot-item" :style="exchange.style">
          <a
            :href="exchange.url"
            target="_blank"
            :id="`redirect-${exchange.code}`"
          >
            <nuxt-img
              :src="`/illustration/kunci_${exchange.code}_mobile.png`"
              :alt="exchange.code"
            />
            <p>
              KunciCoin is now listed on<nuxt-img
                :src="`/icon/${exchange.code}-logo.svg`"
                :alt="exchange.code"
              />
            </p>
          </a>
        </section>
      </SliderItem>
    </Slider>
  </client-only>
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
    this.exchanges = [...exchangesData].reverse().slice(0, 10);
  },
};
</script>

<style scoped>
@media only screen and (max-width: 640px) {
  .maintenance-banner {
    width: 100vw;
    height: 50px;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .maintenance-banner img {
    width: auto;
    height: 50px;
  }

  .maintenance-banner p {
    padding-left: 25px;
    font-size: 12px;
    line-height: 130%;
    letter-spacing: 0.003em;
    color: #ffffff;
  }
}
</style>

<style>
@media only screen and (max-width: 640px) {
  .m-slider-banner {
    height: 50px !important;
  }

  .m-slider-banner .slider-btn-right {
    display: none !important;
  }

  .m-slider-banner .slider-btn-left {
    display: none !important;
  }
}
</style>

<style scoped>
.m-slider-banner {
  display: none;
}

.m-warning {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}

/* warning banner */
.m-warning > .m-banner-img {
  display: none;
}

.m-warning > .legal {
  width: 30px;
  height: 27px;
  margin-right: 20px;
  margin-left: 20px;
}

.m-warning > .m-wording-warning {
  display: none;
}

.m-maintenance-kri {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}

/* maintenance banner */
.m-maintenance-kri > .m-banner-img {
  display: none;
}

.m-maintenance-kri > .legal {
  width: 30px;
  height: 27px;
  margin-right: 20px;
  margin-left: 20px;
}

.m-maintenance-kri > .m-wording-maintenance-kri {
  display: none;
}

@media only screen and (max-width: 640px) {
  .m-slider-banner {
    display: flex;
    height: 50px !important;
  }

  .m-header-hot-item {
    height: 50px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
  }

  .m-header-hot-item > a {
    display: flex;
    width: 100%;
    text-decoration: none;
  }

  .m-header-hot-item > a > img {
    display: flex;
    height: 50px;
  }

  .m-header-hot-item > a > p {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 400;
    margin-left: auto;
    margin-right: auto;
    line-height: 19px;
    color: #ffffff;
  }

  .m-header-hot-item > a > p > img {
    margin-left: 5px;
    width: 96.3px;
    height: 15px;
  }

  .m-warning {
    background: linear-gradient(90.22deg, #d47f2f 0%, #ffad60 100%);
    height: 50px;
    /* width: 100%; */
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
  }

  .m-warning > img {
    display: flex;
    width: 18px;
    height: 16px;
  }

  .m-warning > p {
    display: flex;
    align-items: center;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .m-warning {
    width: 100vw;
    height: 50px;
    /* padding: 0 25px; */

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .m-warning > .m-banner-img {
    /* position: absolute; */
    display: flex;
    height: 50px;
  }

  .m-warning > .m-wording {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    margin-left: auto;
    margin-right: auto;
    line-height: 19px;
    color: #ffffff;
  }

  .m-warning > .m-wording-warning {
    display: block;
    align-items: center;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .m-warning > .m-wording > img {
    margin-left: 5px;
    width: 96.3px;
    height: 15px;
  }
  .m-maintenance-kri {
    background: linear-gradient(90.22deg, #d47f2f 0%, #ffad60 100%);
    height: 50px;
    /* width: 100%; */
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
  }

  .m-maintenance-kri > img {
    display: flex;
    width: 18px;
    height: 16px;
  }

  .m-maintenance-kri > p {
    display: flex;
    align-items: center;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .m-maintenance-kri {
    width: 100vw;
    height: 50px;
    /* padding: 0 25px; */

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .m-maintenance-kri > .m-banner-img {
    /* position: absolute; */
    display: flex;
    height: 50px;
  }

  .m-maintenance-kri > .m-wording {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    margin-left: auto;
    margin-right: auto;
    line-height: 19px;
    color: #ffffff;
  }

  .m-maintenance-kri > .m-wording-maintenance-kri {
    display: block;
    align-items: center;
    font-weight: normal;
    font-size: 11px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .m-maintenance-kri > .m-wording > img {
    margin-left: 5px;
    width: 96.3px;
    height: 15px;
  }
}
</style>
