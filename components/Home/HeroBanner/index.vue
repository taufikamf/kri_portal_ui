<i18n>
{
  "en": {
    "Selamat datang di": "Welcome to",
    ", situs komunitas kripto Indonesia. Gabung bersama kami untuk menjadi bagian dari ekosistem": ", the website for the crypto enthusiast and the place where KunciCoin was born. Come join us and become a part of the ecosystem",
    "Ini adalah smart contract yang valid": "This smart contract is valid",
    "Berhasil disalin.": "Copied."
  },
  "id": {
    "Selamat datang di": "Selamat datang di",
    ", situs komunitas kripto Indonesia. Gabung bersama kami untuk menjadi bagian dari ekosistem": ", situs komunitas kripto Indonesia. Gabung bersama kami untuk menjadi bagian dari ekosistem",
    "Ini adalah smart contract yang valid": "Ini adalah smart contract yang valid",
    "Berhasil disalin.": "Berhasil disalin."
  }
}
</i18n>

<template>
  <div class="banner">
    <section class="banner-left">
      <h1>Kaum Rebahan Indonesia</h1>
      <p>
        {{ $t("Selamat datang di") }} <strong>doyanrebahan.com</strong>
        {{
          $t(
            ", situs komunitas kripto Indonesia. Gabung bersama kami untuk menjadi bagian dari ekosistem"
          )
        }}
        <a href="https://kuncicoin.com/" target="_blank"
          ><strong><u>KunciCoin</u></strong></a
        >.
      </p>
      <ButtonBanner :isShow="isShow" />
      <section class="bsc-section">
        <p class="bsc">BSC contract</p>
        <div>
          <p class="bsc-code" @click="copyText()">
            0x6cf271270662be1c4fc1b7bb7d7d7fc60cc19125
            <nuxt-img src="/icon/copy-home.svg" alt="copy bsc" />
          </p>

          <div>
            <nuxt-img
              src="/icon/info-circle.svg"
              alt="copy bsc"
              @click="isShow.valid = !isShow.valid"
            />

            <section class="smart-valid" v-show="isShow.valid">
              <nuxt-img src="/icon/blue-triangle.svg" alt="info" />

              <div>
                <nuxt-img src="/icon/blue-info.svg" alt="info" />
                <p>{{ $t("Ini adalah smart contract yang valid") }}</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </section>
    <section class="banner-right">
      <nuxt-img
        class="banner-img-desktop"
        src="/illustration/hero-image.png"
        alt="banner img"
      />
      <nuxt-img
        class="banner-img-mobile"
        src="/illustration/m-bg-homepage.png"
        alt="banner img mobile"
      />
    </section>
    <MitraKamiModal :isShow="isShow" />
  </div>
</template>

<script>
import copy from "copy-to-clipboard";
import ButtonBanner from "@/components/Home/ButtonBanner";
import MitraKamiModal from "@/components/Home/MitraKamiModal";
export default {
  components: {
    ButtonBanner,
    MitraKamiModal,
  },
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
      dropdown: false,
      valid: false,
    },
  }),
};
</script>

<style scoped>
.banner {
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  gap: 40px;
  justify-content: space-between;
  margin-top: 176px;
  width: 1180px;
  height: 474px;
  margin-bottom: 60px;
}

.banner-left {
  max-width: 50%;
  margin-top: 85px;
  z-index: 2;
}

.banner-right {
  position: absolute;
}

.banner .banner-left h1 {
  font-weight: 600;
  font-size: 70px;
  line-height: 120%;
  letter-spacing: 0.03em;
}

.banner .banner-left > p {
  font-weight: 200;
  font-size: 20px;
  line-height: 30px;
  max-width: 600px;
  font-style: normal;
}

.banner .banner-left p strong {
  font-weight: 600;
}

.banner .banner-right .banner-img-desktop {
  width: 1031px;
  height: 474px;
  margin-left: 284px;
}

.banner .banner-right .banner-img-mobile {
  display: none;
}

.banner .banner-left a {
  text-decoration: none;
  color: #fff;
}

.banner .banner-left .bsc-section > div {
  display: flex;
  gap: 20px;
}

.banner .banner-left .bsc-section > div > div {
  display: flex;
  position: relative;
}

.banner .banner-left .bsc-section > div > p > img {
  cursor: pointer;
  transition: 300ms;
  width: 30px;
  height: 30px;
}

.banner .banner-left .bsc-section > div > p > img:hover {
  opacity: 0.7;
}

.banner .banner-left .bsc-section > div > div > img {
  cursor: pointer;
  transition: 300ms;
  width: 30px;
  height: 30px;
}

.banner .banner-left .bsc-section > div > div > img:hover {
  opacity: 0.7;
}

.smart-valid {
  position: absolute;
  min-width: 240px;
  right: 0;
  top: 40px;
  background: #d6e1f9;
  display: flex;

  padding: 5px 10px;
}

.smart-valid > img {
  position: absolute;
  right: 5px;
  top: -6px;
}

.smart-valid > div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.smart-valid p {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #254ca7;
}

.banner .banner-left .bsc-section .bsc {
  /* margin-top: 30px; */
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.banner .banner-left .bsc-section .bsc-code {
  display: flex;
  font-weight: normal;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.banner .banner-left .bsc-section .bsc-code img {
  margin-left: 20px;
}

@media only screen and (max-width: 640px) {
  .banner {
    flex-direction: column-reverse;
    width: auto;
    margin: 0 25px;
    gap: 0;
    height: auto;
  }

  .banner-left {
    max-width: 100%;
    margin-top: -25px;
    z-index: 99;
  }

  .banner .banner-left h1 {
    text-align: center;
    font-size: 28px;
    line-height: 120%;
  }

  .banner .banner-left p {
    text-align: center;
    margin-top: 10px;
    font-size: 16px;
    line-height: 150%;
  }

  .banner-right {
    position: relative;
    margin: 0 auto;
  }

  .banner .banner-right .banner-img-mobile {
    position: relative;
    width: 100vw;
    height: auto;
    margin-top: 110px;
    margin-left: -25px;
    background: linear-gradient(
      358.88deg,
      #1a202c 1.26%,
      rgba(14, 20, 37, 0) 96.55%
    );
  }

  .banner .banner-right .banner-img-desktop {
    display: none;
  }

  .banner .banner-right .banner-img-mobile {
    display: flex;
  }

  .banner .banner-left .bsc-section .bsc {
    margin-top: 30px;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #ffffff;
  }

  .banner .banner-left .bsc-section .bsc-code {
    display: flex;
    justify-content: center;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
  }

  .banner .banner-left .bsc-section .bsc-code img {
    margin-left: 12px;
  }

  .banner .banner-left .bsc-section > div {
    gap: 2px;
  }

  .banner .banner-left .bsc-section > div img {
    width: 30px;
    height: 30px;
  }

  .banner .banner-left .bsc-section > div > p > img {
    margin-top: -5px;
  }

  .banner .banner-left .bsc-section > div > div > img {
    margin-top: 5px;
    margin-left: 5px;
  }
}
</style>
