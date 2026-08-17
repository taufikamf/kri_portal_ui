<i18n>
{
  "en": {
    "Staking Aktif": "Active Staking",
    "Belum ada staking yang aktif":"No active staking yet",
    "Saldo Staking":"Staking balance",
    "Saldo awal:":"Early Balance:",
    "Jangka Waktu":"Staking Period",
    "Hari": "Days",
    "Tanggal mulai": "Starts from",
    "Tanggal selesai": "End of period",
    "Keuntungan Staking KUNCI": "Benefit of Staking KUNCI",
    "Cari tau keuntungan tambahan dari Staking KUNCI.":"Find out more about more benefit of staking KUNCI",
    "Riwayat Staking":"Staking History",
    "Tambah Staking": "New Staking",
    "Berhasil klaim staking.": "Claim Success.",
    "Gagal klaim staking.": "Claim Failed.",
    "Akunmu belum terverifikasi.": "Your account is not verified.",
    "Staking Under Maintenance while we’re crafting the new APR! Relax, the ongoing staking won’t be disturbed.": "Staking Under Maintenance while we’re crafting the new APR! Relax, the ongoing staking won’t be disturbed."
  },
  "id": {
    "Staking Aktif": "Staking Aktif",
    "Belum ada staking yang aktif":"Belum ada staking yang aktif",
    "Saldo Staking":"Saldo Staking",
    "Saldo awal:":"Saldo awal:",
    "Jangka Waktu":"Jangka Waktu",
    "Hari": "Hari",
    "Tanggal mulai": "Tanggal mulai",
    "Tanggal selesai": "Tanggal selesai",
    "Keuntungan Staking KUNCI": "Keuntungan Staking KUNCI",
    "Cari tau keuntungan tambahan dari Staking KUNCI.":"Cari tau keuntungan tambahan dari Staking KUNCI.",
    "Riwayat Staking":"Riwayat Staking",
    "Tambah Staking": "Staking Baru",
    "Berhasil klaim staking.": "Berhasil klaim staking.",
    "Gagal klaim staking.": "Gagal klaim staking.",
    "Akunmu belum terverifikasi.": "Akunmu belum terverifikasi.",
    "Staking Under Maintenance while we’re crafting the new APR! Relax, the ongoing staking won’t be disturbed.": "Staking Under Maintenance while we’re crafting the new APR! Relax, the ongoing staking won’t be disturbed."
  }
}
</i18n>

<template>
  <div class="layout">
    <Spinner v-if="isLoading" />
    <div class="container">
      <div class="header-wrapper">
        <div class="header">
          <img
            src="/icon/m-arrow-left.svg"
            alt="Back"
            @click="
              $router.push(
                localeLocation({
                  path: '/dashboard',
                })
              )
            "
          />
          <h1>Staking KUNCI</h1>
          <nuxt-link to="/dashboard/staking-kunci/riwayat-staking">
            <img
              src="/icon/dashboard/staking-history.svg"
              alt="education staking"
              class="m-icon"
            />
          </nuxt-link>
        </div>
      </div>
      <div class="body">
        <div class="header-tab" v-if="oldApy > 0">
          <p :class="menu === 'new' ? 'active' : ''" @click="changeMenu('new')">
            New APR
          </p>
          <p :class="menu === 'old' ? 'active' : ''" @click="changeMenu('old')">
            Old APR
          </p>
        </div>
        <div class="body-intro" :style="`margin-top: ${oldApy > 0 ? 48 : 0}px`">
          <p>
            Starting 1 Feb 2023, we’ve introduced a new reward for Staking
            Programs <br />
            <a href="/dashboard/staking-kunci/terms-n-condition">Learn more</a>
          </p>
          <!-- <div class="intro-starting">
            <p>
              Introducing the updated and new APR for improving your experience.
            </p>
            <div class="next">NEXT</div>
          </div> -->
        </div>
        <StakingNew :menu="menu" @show="showInfo" />
        <StakingOld :menu="menu" @show="showInfo" />

        <div
          class="body-benefit"
          v-if="totalReward == 0"
          @click="
            $router.push(
              localeLocation({
                path: '/staking-education',
              })
            )
          "
        >
          <img src="/illustration/benefit.png" alt="benefit" class="m-icon" />
          <div class="wording-benefit">
            <h1>{{ $t("Keuntungan Staking KUNCI") }}</h1>
            <p>{{ $t("Cari tau keuntungan tambahan dari Staking KUNCI.") }}</p>
          </div>
        </div>

        <div class="m-bottom" v-if="menu === 'new'">
          <div @click="toInputStaking">
            <p>{{ $t("Tambah Staking") }}</p>
          </div>
        </div>
      </div>
      <Rewards :isShowProp="isShow" />

      <!-- Modals -->
      <NewApy
        :onHide="onHideOnboardingNewApy"
        :isShow="isShow.onboardingNewApy"
      />
    </div>
    <!-- <SpinnerWallet v-if="isLoading" /> -->
  </div>
</template>

<script>
import Spinner from "@/components/Spinner/Staking";
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import Rewards from "@/components/Staking/Rewards";
import { Slider, SliderItem } from "vue-easy-slider";
import {
  getFormattedDateStaking,
  getDate,
  getMonthName2,
  getFullYear,
} from "@/utils/dateUtils.js";
import NewApy from "@/components/Staking/Onboarding/NewApy.vue";

export default {
  middleware: "auth",
  head() {
    return {
      title: "Home Staking Kunci | Community",
    };
  },
  data: () => ({
    menu: "new",
    oldTotalReward: 0,
    totalReward: 0,
    dateNow: new Date(),
    isShow: {
      infoRewards: false,
      onboardingNewApy: false,
    },
    periodValue: {
      apy: 0,
      time: { id: 0, days: 0 },
    },
    histories: [],
    available: {},
  }),
  components: {
    SpinnerWallet,
    Rewards,
    Slider,
    SliderItem,
    NewApy,
    Spinner,
  },
  methods: {
    getFormattedDateStaking,
    getDate,
    getFullYear,
    getMonthName2,
    changeMenu(value) {
      this.menu = value;
    },
    showInfo() {
      this.isShow.infoRewards = true;
    },
    toInputStaking() {
      this.$auth.$storage.removeLocalStorage("amount_kunci");
      this.$auth.$storage.setLocalStorage("period", {
        apy: 0,
        time: { id: 0, days: 0 },
      });
      this.$router.push(
        this.localePath({
          path: "/dashboard/staking-kunci/staking-new",
        })
      );
    },
    onHideOnboardingNewApy() {
      this.isShow.onboardingNewApy = false;
      this.$auth.$storage.setLocalStorage("isOnboardedNewApy", true);
    },
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
    oldApy() {
      return this.$store.state.staking.histories.total_claim_old_apy;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  async beforeMount() {
    if (this.$auth.user.is_lord) {
      this.$router.push(this.localePath({ path: "/dashboard/" }));
    }
    if (this.$auth.user.status_kyc !== "Verified") {
      this.$router.push(this.localePath({ path: "/dashboard/" }));
      this.$toasted
        .show(this.$t("Akunmu belum terverifikasi."), {
          className: "toast-error",
        })
        .goAway(1000);
    }

    // -- Onboarding NewAPR Check --
    const isOnboardedNewApy =
      this.$auth.$storage.getLocalStorage("isOnboardedNewApy");
    if (isOnboardedNewApy !== true) {
      this.isShow.onboardingNewApy = true;
    }
    // -- Onboarding NewAPR Check --

    await this.$store.dispatch("staking/histories/fetchActive");
  },
};
</script>

<style>
.verification-alert {
  border: none;
  border-radius: 0px;
  margin-top: 0px;
  display: flex;
  background-color: #d6e1f9;
  padding: 10px;
  line-height: 15px;
}

.verification-alert label {
  color: #254ca7;
  font-size: 11px;
}

.slider-staking {
  height: 355px !important;
}

.slider-staking .slider-indicators {
  bottom: -5px !important;
}

.slider-staking .slider-indicator-icon {
  background: #ffffff !important;
}

.slider-staking .slider-indicator-active {
  background: #a692ed !important;
  border-radius: 8px !important;
  width: 20px !important;
}

.slider-staking .slider-btn-left {
  left: 85% !important;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 12px !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.slider-staking .slider-btn-right {
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 12px !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.slider-staking .slider-icon {
  width: 10px !important;
  height: 10px !important;
}

.slider-staking .slider-icon-left {
  margin-left: 3px;
  margin-top: 5px;
}

.slider-staking .slider-icon-right {
  margin-right: 3px;
  margin-top: 3px;
}

.slider-rewards {
  height: 120px !important;
}

.slider-rewards .slider-indicators {
  bottom: -5px !important;
}

.slider-rewards .slider-indicator-icon {
  background: #ffffff !important;
}

.slider-rewards .slider-indicator-active {
  background: #a692ed !important;
  border-radius: 8px !important;
  width: 20px !important;
}

.slider-rewards .slider-btn-left {
  left: 85% !important;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 12px !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.slider-rewards .slider-btn-right {
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 12px !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.slider-rewards .slider-icon {
  width: 10px !important;
  height: 10px !important;
}

.slider-rewards .slider-icon-left {
  margin-left: 3px;
  margin-top: 5px;
}

.slider-rewards .slider-icon-right {
  margin-right: 3px;
  margin-top: 3px;
}

@media only screen and (max-width: 640px) {
  .slider-staking .slider-btn-right {
    right: -10px !important;
  }
  .slider-rewards .slider-btn-right {
    right: -10px !important;
  }
}
</style>

<style scoped>
.layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}

.container {
  position: relative;
  width: 480px;
  min-height: 100vh;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.header-wrapper {
  width: 480px;
  position: fixed;
  top: 0;
  z-index: 99;
  background: #27303f;
}

.header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 0.5px solid #5b6068;
  position: fixed;
  width: 480px;
  padding: 0 20px;
  background: #27303f;
}

.header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  margin-right: auto;
  margin-left: auto;
}

.header img {
  cursor: pointer;
}

.header img:hover {
  opacity: 0.7;
}

.body {
  min-height: 100vh;
  background: #1a202c;
  padding-top: 60px;
  gap: 25px;
  display: flex;
  flex-direction: column;
  z-index: 0;
}

.body .body-total {
  margin: 0 25px 0 25px;
  z-index: 0;
}

.body .body-wallet {
  margin: 0 25px 0 25px;
  z-index: 0;
}

.body .body-total h5 {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body .body-wallet h5 {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
  margin-bottom: -20px;
}

.body .body-wallet .card-wallet {
  background: #27303f;
  border-radius: 12px;
  padding: 15px 20px 15px 20px;
  margin-top: 30px;
}

.body .body-wallet .active {
  background: #27303f;
  border-radius: 12px;
  padding: 15px 20px 15px 20px;
  margin-top: 30px;
  height: 306px;
}

.body .body-wallet .card-wallet p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.body .body-wallet .card-wallet h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.body .body-wallet .card-wallet > div {
  display: flex;
}

.body .body-benefit {
  margin: 0 25px 0 25px;
  display: flex;
  background: rgba(148, 124, 233, 0.15);
  border: 1px solid #947ce9;
  box-sizing: border-box;
  border-radius: 12px;
  padding: 15px 20px 15px 20px;
  height: 85px;
  gap: 15px;
  justify-content: space-evenly;
  align-items: center;
  cursor: pointer;
  margin-bottom: 100px;
}

.body .body-benefit .wording-benefit {
  display: grid;
  gap: 5px;
}
.body .body-benefit img {
  width: 33px;
  height: 35px;
}

.body .body-benefit h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.body .body-benefit p {
  font-style: normal;
  font-weight: normal;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.body .body-histories {
  margin: 0 25px 0 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 55px;
  padding: 15px;
  backdrop-filter: blur(20.3526px);
  border-radius: 12px;
  background: #27303f;
  cursor: pointer;
}

.body .body-histories p {
  display: flex;
}

.body .body-histories img {
  height: 24px;
  width: 24px;
}

.body .body-histories h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body .body-histories .img-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.body .body-histories .img-box img {
  width: 180px;
  height: 180px;
  margin-bottom: 20px;
}

.body .body-histories .img-box h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  margin-bottom: 12px;
}

.body .body-histories .img-box p {
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}

.m-bottom {
  background: #323a49;
  height: 88px;
  width: 480px;
  padding: 20px 25px;
  bottom: 0;
  z-index: 0;
  position: fixed;
}
.m-bottom > div {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.m-bottom > div:hover {
  opacity: 0.7;
}

.body .body-rewards,
.body .body-rewards-old {
  border-radius: 15px;
  margin-top: 10px;
  padding: 20px 25px;
  background: url("@/static/illustration/bg-rewards-2.png"),
    url("@/static/illustration/bg-rewards-1.png"), #254ca7;
  background-repeat: no-repeat, no-repeat, no-repeat;
  background-position: right top, left bottom;
  background-size: 100px 100px, 70px 20px;
}

.body .body-rewards-old {
  background: url("@/static/illustration/bg-rewards-2.png"),
    url("@/static/illustration/bg-rewards-1.png"), #27303f !important;
  background-repeat: no-repeat, no-repeat, no-repeat !important;
  background-position: right top, left bottom !important;
  background-size: 100px 100px, 70px 20px !important;
}

.body .body-intro {
  padding: 20px 25px;
  background: linear-gradient(90.13deg, #05343c 0%, #084664 67.68%);
}

.body .body-intro p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #d9d9d9;
  padding: 4px 0;
}

.body .body-intro a {
  font-weight: bold;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.body .body-rewards .title-rewards,
.body .body-rewards-old .title-rewards-old,
.body .body-total .title-total,
.body .body-intro .title-intro {
  display: flex;
  align-items: center;
}

.body .body-rewards .title-rewards p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #fff;
}

.body .body-rewards-old .title-rewards-old p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.body .body-intro .title-intro p {
  font-weight: bold;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #fff;
}

.body .body-rewards .title-rewards img,
.body .body-rewards-old .title-rewards-old img,
.body .body-total .title-total img,
.body .body-intro .title-intro img {
  height: 20px;
  width: 20px;
  margin-left: 8px;
  cursor: pointer;
}

.body .body-rewards-old h1,
.body .body-intro h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
  display: flex;
  align-items: center;
}

.body .body-rewards h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #fff;
  display: flex;
  align-items: center;
}
.m-divider {
  border-bottom: 0.5px solid #5b6068;
  width: 100%;
  margin-top: 15px;
  margin-bottom: 15px;
}

.card-bottom {
  display: flex;
  gap: 10px;
  flex-direction: column;
}

.card-bottom .first-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-bottom .second-detail {
  display: flex;
  justify-content: space-between;
}

.body-wallet .card-wallet .card-bottom .second-detail .date-title {
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.card-bottom .third-detail {
  display: flex;
  justify-content: space-between;
}

.body-wallet .card-wallet .card-bottom .third-detail .date-content {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body-wallet .button {
  margin-left: auto;
  padding: 18px 0;
}

.body-wallet .button > div {
  padding: 7px 16px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.body-wallet .button > div:hover {
  opacity: 0.7;
}

.body-wallet .button > div p {
  color: #fff !important;
  font-size: 14px !important;
  font-weight: 600 !important;
}

.body-rewards .button,
.body-rewards-old .button {
  margin-left: auto;
}

.body-rewards .button > div,
.body-rewards-old .button > div {
  padding: 7px 16px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: linear-gradient(103.55deg, #ffeb67 2.06%, #ffc700 70.95%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.body-rewards .button > div:hover,
.body-rewards-old .button > div:hover {
  opacity: 0.7;
}

.body-rewards .button > div p,
.body-rewards-old .button > div p {
  color: #1a202c !important;
  font-size: 14px !important;
  font-weight: 600 !important;
}

.card-bottom .first-detail .apy {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  text-align: right;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.card-bottom .first-detail .period {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.btn-klaim-staking {
  border-radius: 8px;
  border: 1px solid #a692ed;
  box-sizing: border-box;
  background: transparent;
  color: #a692ed;
  filter: drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.1));
  margin-top: 10px;
}
.modal-wrapper {
  bottom: 0;

  position: fixed;

  flex-direction: column;
  justify-content: flex-end;
}

.modal-bg {
  position: absolute;
  height: 100%;
  width: 100%;

  z-index: 999;
}

.select-modal {
  width: 480px;

  padding: 20px 25px;

  animation: fadeInBottom 0.3s;

  background: #27303f;
  position: relative;
}

.claim-now {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  height: 48px;
  color: #fff;
  text-align: center;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;
}

.header-tab {
  position: fixed;
  width: 480px;
  height: 50px;
  background: #27303f;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  z-index: 99;
}

.header-tab p {
  align-items: center;
  justify-content: center;
  display: flex;
  font-size: 14px;
  border-bottom: 1px solid #5b6068;
}

.header-tab p.active {
  border-bottom: 1px solid #a692ed;
  color: #a692ed;
  font-weight: 600;
}

.intro-starting {
  position: absolute;
  background: #42526b;
  border-radius: 12px;
  padding: 15px;
  width: 511px;
}

.next {
  display: flex;
  justify-content: flex-end;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  color: #a692ed;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header,
  .m-bottom {
    width: 100%;
  }

  .header-tab {
    position: fixed;
    width: 100%;
    height: 50px;
    background: #27303f;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    z-index: 99;
  }
}
</style>
