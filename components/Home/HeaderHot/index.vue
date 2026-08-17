<template>
  <header
    :class="`header-hot${showHead ? '' : '-hidden'}`"
    style="display: none"
  >
    <client-only>
      <Slider
        :interval="5000"
        :speed="1000"
        width="100%"
        :indicators="false"
        class="slider-home"
      >
        <!-- <SliderItem>
        <section class="header-hot-item-maintenance gradient-maintenance-kri">
          <img class="legal" src="/icon/maintenance-kri.svg" alt="warning" />
          <p class="wording-desktop-maintenance">
            <strong>Mohon maaf, &nbsp;</strong> website dalam pemeliharaan.
            Fitur di KRI tidak dapat digunakan hingga 5 April 2022.
          </p>
          <p class="m-wording-maintenance">
            <strong>Mohon maaf, </strong> website dalam pemeliharaan. Fitur di
            KRI tidak dapat digunakan hingga 5 April 2022.
          </p>
        </section>
      </SliderItem> -->
        <!-- <SliderItem>
          <section class="maintenance-banner gradient-maintenance-done">
            <img
              src="/illustration/maintenance_desktop.png"
              alt="Maintenance"
            />
            <p>
              Pemeliharaan sistem telah selesai. Anda dapat menggunakan fitur
              KRI.
            </p>
          </section>
        </SliderItem> -->
        <SliderItem>
          <section
            class="header-hot-item-warning gradient-warning"
            @click="() => $router.push({ path: '/legal-statement' })"
          >
            <img class="legal" src="/icon/warning-legal.svg" alt="warning" />
            <p class="wording-desktop-warning">
              Waspadai penipuan pihak-pihak yang mengaku sebagai KunciCoin.
              &nbsp;
              <strong><u>Selengkapnya.</u></strong>
            </p>
            <p class="m-wording-warning">
              Waspadai penipuan pihak-pihak yang mengaku sebagai KunciCoin.
              <strong><u>Selengkapnya.</u></strong>
            </p>
          </section>
        </SliderItem>
        <SliderItem v-for="exchange in exchanges" :key="exchange.code">
          <section
            class="header-hot-item"
            @click="() => exchangeRedirect(exchange.url)"
            :id="`redirect-${exchange.code}`"
            :style="exchange.style"
          >
            <nuxt-img
              class="banner-img"
              :src="`/illustration/${exchange.code}_desktop.png`"
              :alt="exchange.code"
            />
            <nuxt-img
              class="m-banner-img"
              :src="`/illustration/kunci_${exchange.code}_mobile.png`"
              :alt="exchange.code"
            />
            <p class="wording-desktop">
              The Wait is Over! KunciCoin is now listed on
              <nuxt-img
                :src="`/icon/${exchange.code}-logo.svg`"
                :alt="exchange.code"
              />
            </p>
            <p class="m-wording">
              KunciCoin is now listed on
              <nuxt-img
                :src="`/icon/${exchange.code}-logo.svg`"
                :alt="exchange.code"
              />
            </p>
          </section>
        </SliderItem>
      </Slider>
    </client-only>
  </header>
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
    showHead: true,
    lastScrollPosition: 0,
    exchanges: [],
  }),
  mounted() {
    window.addEventListener("scroll", this.onScroll);
  },
  created() {
    this.exchanges = [...exchangesData].reverse().slice(0, 10);
  },
  methods: {
    exchangeRedirect(link) {
      window.open(link, "_blank");
    },
    onScroll() {
      const currentScrollPosition =
        window.pageYOffset || document.documentElement.scrollTop;
      if (currentScrollPosition < 0) {
        return;
      }
      // Stop executing this function if the difference between
      // current scroll position and last scroll position is less than some offset
      if (Math.abs(currentScrollPosition - this.lastScrollPosition) < 200) {
        return;
      }
      this.showHead = currentScrollPosition < this.lastScrollPosition;
      this.lastScrollPosition = currentScrollPosition;
    },
  },

  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll);
  },
};
</script>

<style scoped>
.maintenance-banner {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}

.maintenance-banner p {
  font-size: 18px;
  line-height: 110%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.maintenance-banner img {
  width: 89px;
}

@media only screen and (max-width: 640px) {
  .maintenance-banner {
    width: 100vw;
    height: 50px;
    justify-content: space-between;
  }

  .maintenance-banner img {
    width: auto;
    height: 50px;
  }

  .maintenance-banner p {
    font-size: 12px;
    line-height: 130%;
    padding-left: 25px;
  }
}
</style>

<style>
/* Styles untuk package */
.slider-home {
  height: 90px !important;
  width: 100%;
}

.slider-home .slider-icon {
  width: 8px !important;
  height: 8px !important;
}

.slider-home .slider-icon-left {
  margin-left: 3px !important;
}

.slider-home .slider-icon-right {
  margin-right: 3px !important;
}

.slider-home .slider-btn-left {
  left: 130px !important;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 50% !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.slider-home .slider-btn-right {
  right: 130px !important;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 50% !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

@media only screen and (max-width: 640px) {
  .slider-home {
    height: 50px !important;
  }

  .slider-home .slider-btn-right {
    display: none !important;
  }

  .slider-home .slider-btn-left {
    display: none !important;
  }
}
</style>

<style scoped>
.header-hot {
  width: 100vw;
  height: 90px;
  position: fixed;
  cursor: pointer;
  z-index: 9999;

  transform: translate3d(0, 0, 0);
  transition: 500ms all ease-out;
}

.header-hot-hidden {
  width: 100vw;
  height: 90px;
  position: fixed;
  cursor: pointer;
  z-index: 9999;

  box-shadow: none;
  transform: translate3d(0, -300%, 0);
  transition: 500ms all ease-out;
}

.header-hot-item {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}

.header-hot-item > .banner-img {
  width: 124px;
  height: 90px;
}

.header-hot-item-warning {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}
.header-hot-item-warning > .banner-img {
  width: 124px;
  height: 90px;
}

.header-hot-item-maintenance {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}

.header-hot-item-maintenance > .banner-img {
  width: 124px;
  height: 90px;
}

.header-hot-item > .m-banner-img {
  display: none;
}

.header-hot-item > .wording-desktop-warning {
  font-weight: normal;
  font-size: 20px;
  line-height: 150%;
  display: flex;
  align-items: center;
  letter-spacing: 0.003em;
}

.header-hot-item > .wording-desktop > img {
  height: 25px;
  margin-left: 10px;
}

.header-hot-item > .wording-desktop {
  font-family: "Poppins", sans-serif;
  margin-left: 30px;
  display: flex;
  align-items: center;
  font-size: 20px;
  line-height: 30px;
  font-weight: 600;
  letter-spacing: 0.003em;
  color: #ffffff;
}
.header-hot-item > .m-wording {
  display: none;
}

.header-hot-item-warning > .m-banner-img {
  display: none;
}

.header-hot-item-warning > .wording-desktop-warning {
  font-weight: normal;
  font-size: 20px;
  line-height: 150%;
  display: flex;
  align-items: center;
  letter-spacing: 0.003em;
}

.header-hot-item-warning > .legal {
  width: 30px;
  height: 27px;
  margin-right: 20px;
  margin-left: 20px;
}

.header-hot-item-warning > .wording-desktop > img {
  width: 160px;
  height: 25px;
  margin-left: 10px;
}

.header-hot-item-warning > .wording-desktop {
  font-family: "Poppins", sans-serif;
  margin-left: 30px;
  display: flex;
  align-items: center;
  font-size: 20px;
  line-height: 30px;
  font-weight: 600;
  letter-spacing: 0.003em;
  color: #ffffff;
}
.header-hot-item-warning > .m-wording-warning {
  display: none;
}

dahsbdja .header-hot-item-maintenance > .m-banner-img {
  display: none;
}

.header-hot-item-maintenance > .wording-desktop-maintenance {
  font-weight: normal;
  font-size: 20px;
  line-height: 150%;
  display: flex;
  align-items: center;
  letter-spacing: 0.003em;
}

.header-hot-item-maintenance > .legal {
  width: 30px;
  height: 27px;
  margin-right: 20px;
  margin-left: 20px;
}

.header-hot-item-maintenance > .wording-desktop > img {
  width: 160px;
  height: 25px;
  margin-left: 10px;
}

.header-hot-item-maintenance > .wording-desktop {
  font-family: "Poppins", sans-serif;
  margin-left: 30px;
  display: flex;
  align-items: center;
  font-size: 20px;
  line-height: 30px;
  font-weight: 600;
  letter-spacing: 0.003em;
  color: #ffffff;
}
.header-hot-item-maintenance > .m-wording-maintenance {
  display: none;
}

.header-hot a:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .header-hot {
    width: 100vw;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .header-hot-item {
    width: 100vw;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .header-hot-item > .m-banner-img {
    display: flex;
    width: 43px;
    height: 50px;
  }

  .header-hot-item > .banner-img {
    display: none;
  }

  .header-hot-item > .wording-desktop {
    display: none;
  }

  .header-hot-item > .m-wording {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    margin-left: auto;
    margin-right: auto;
    line-height: 19px;
    color: #ffffff;
  }

  .header-hot-item > .wording-desktop-warning {
    display: none;
  }

  .header-hot-item > .wording-desktop-maintenance {
    display: none;
  }

  .header-hot-item > .m-wording-warning {
    display: block;
    align-items: center;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .header-hot-item > .m-wording-maintenance {
    display: block;
    align-items: center;
    font-weight: normal;
    font-size: 11px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .header-hot-item > .m-wording > img {
    margin-left: 5px;
    height: 15px;
  }

  .header-hot-item-warning {
    width: 100vw;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .header-hot-item-warning > .m-banner-img {
    display: flex;
    width: 43px;
    height: 50px;
  }

  .header-hot-item-warning > .banner-img {
    display: none;
  }

  .header-hot-item-warning > .wording-desktop {
    display: none;
  }

  .header-hot-item-warning > .m-wording {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    margin-left: auto;
    margin-right: auto;
    line-height: 19px;
    color: #ffffff;
  }

  .header-hot-item-warning > .wording-desktop-warning {
    display: none;
  }

  .header-hot-item-warning > .m-wording-warning {
    display: block;
    align-items: center;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .header-hot-item-warning > .m-wording > img {
    margin-left: 5px;
    width: 96.3px;
    height: 15px;
  }

  asdjhbajsd .header-hot-item-maintenance {
    width: 100vw;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .header-hot-item-maintenance > .m-banner-img {
    display: flex;
    width: 43px;
    height: 50px;
  }

  .header-hot-item-maintenance > .banner-img {
    display: none;
  }

  .header-hot-item-maintenance > .wording-desktop {
    display: none;
  }

  .header-hot-item-maintenance > .m-wording {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    margin-left: auto;
    margin-right: auto;
    line-height: 19px;
    color: #ffffff;
  }

  .header-hot-item-maintenance > .wording-desktop-maintenance {
    display: none;
  }

  .header-hot-item-maintenance > .m-wording-maintenance {
    display: block;
    align-items: center;
    font-weight: normal;
    font-size: 11px;
    line-height: 18px;
    letter-spacing: 0.003em;
  }

  .header-hot-item-maintenance > .m-wording > img {
    margin-left: 5px;
    width: 96.3px;
    height: 15px;
  }
}
</style>
