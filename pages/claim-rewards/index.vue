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
    "Akunmu belum terverifikasi.": "Your account is not verified."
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
    "Akunmu belum terverifikasi.": "Akunmu belum terverifikasi."
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <div class="header-wrapper">
        <div class="header">
          <img
            src="/icon/m-arrow-left.svg"
            alt="Back"
            @click="
              $router.replace(
                localeLocation({
                  path: '/dashboard/staking-kunci',
                })
              )
            "
          />
          <h1>Claim Rewards</h1>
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
        <div class="body-total">
          <div class="body-rewards">
            <div class="title-rewards">
              <p>Staking Rewards</p>
            </div>
            <div class="flex">
              <h1 v-if="histories == 0">0 KUNCI</h1>
              <h1 v-if="histories != 0">
                {{
                  totalReward.toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
                KUNCI
              </h1>
            </div>
          </div>
          <hr style="margin: 20px 0" />
          <h5>Wallet Address</h5>
          <p>Choose your desire wallet to receive the rewards.</p>
          <div class="wallet">
            <div class="wallet-icon">
              <img src="/icon/kunci-icon.png" />
            </div>
            <div>
              <p>Kunci Wallet</p>
              <p>2qRYmcLacu7DcQyaYSy...wVt</p>
            </div>
            <div class="radio">
              <img src="/icon/radio-purple-fill.svg" />
            </div>
          </div>
          <section class="add-wallet" @click="addWallet">
            <img :src="`/icon/input/purple-plus.svg`" />
            <p>Add Wallet</p>
          </section>
        </div>
      </div>
      <div class="modal-wrapper" style="display: flex">
        <div class="modal-bg" />
        <div class="select-modal">
          <div class="row">
            <p>Total rewards:</p>
            <p class="right rewards">100 KUNCI</p>
          </div>
          <div class="row">
            <p>Transaction fee:</p>
            <p class="right">-</p>
          </div>
          <div class="claim-now">
            <p>Claim Now</p>
          </div>
        </div>
      </div>
      <Wallet :isShowProp="isShow" />
    </div>

    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import Wallet from "@/components/Staking/Wallet";
import { Slider, SliderItem } from "vue-easy-slider";
import {
  getFormattedDateStaking,
  getDate,
  getMonthName2,
  getFullYear,
} from "@/utils/dateUtils.js";

export default {
  middleware: "auth",
  head() {
    return {
      title: "Home Staking Kunci | DoyanRebahan",
    };
  },
  data: () => ({
    oldTotalReward: 0,
    totalReward: 0,
    dateNow: new Date(),
    isShow: {
      infoRewards: false,
    },
    periodValue: {
      apy: 0,
      time: { id: 0, days: 0 },
    },
    histories: [],
    available: {},
    periode: [
      {
        id: 1,
        time: { id: 36, days: 1095 },
        apy: 9,
      },
      {
        id: 2,
        time: { id: 24, days: 730 },
        apy: 8,
      },
      {
        id: 3,
        time: { id: 12, days: 365 },
        apy: 7,
      },
      {
        id: 4,
        time: { id: 3, days: 90 },
        apy: 6,
      },
      {
        id: 5,
        time: { id: 2, days: 60 },
        apy: 5.4,
      },
      {
        id: 6,
        time: { id: 1, days: 30 },
        apy: 4.8,
      },
    ],
  }),
  components: {
    SpinnerWallet,
    Wallet,
    Slider,
    SliderItem,
  },
  methods: {
    getFormattedDateStaking,
    getDate,
    getFullYear,
    getMonthName2,
    toClaim() {
      this.$router.push(
        this.localePath({
          path: "/claim-rewards",
        })
      );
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
    async klaimStaking() {
      this.$store.commit("set", true);
      try {
        const responseStopStaking = await this.$axios.get("/staking/stop");
        this.$toasted
          .show(this.$t("Berhasil klaim staking."), {
            className: "toast-success",
          })
          .goAway(5000);
        console.log(responseStopStaking);
      } catch (error) {
        this.$toasted
          .show(this.$t("Gagal klaim staking."), {
            className: "toast-error",
          })
          .goAway(5000);
      }
      this.$store.commit("set", false);
    },
    addWallet() {
      console.log("add wallet..");
      this.isShow.infoRewards = true;
    },
  },

  computed: {
    isLoading() {
      return this.$store.state.isLoading;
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
    } else {
      console.log("success");
    }
    try {
      this.$store.commit("set", true);
      const responseDataHistories = await this.$axios.get("/staking/histories");
      const responseDataAvailable = await this.$axios.get("/staking/available");

      this.histories = responseDataHistories.data.histories;
      this.available = responseDataAvailable.data[0];

      if (this.histories != 0) {
        const periodeList = [...this.periode];

        const dataAvailable = [];

        for (const key in this.available) {
          if (this.available.hasOwnProperty(key)) {
            if (this.available[key]) {
              dataAvailable.push({
                p_key: key,
                accountBalance: this.available[key].accountBalance,
                activationEpoch: this.available[key].activationEpoch,
                activeStake: this.available[key].activeStake,
                creditsObserved: this.available[key].creditsObserved,
                delegatedStake: this.available[key].delegatedStake,
                delegatedVoteAccountAddress:
                  this.available[key].delegatedVoteAccountAddress,
                rentExemptReserve: this.available[key].rentExemptReserve,
                stakeType: this.available[key].stakeType,
                staker: this.available[key].staker,
                withdrawer: this.available[key].withdrawer,
              });
            }
          }
        }

        let newDate = new Date("2022-09-06");
        let oldTotal = 0;
        let total = 0;
        let histories = [];

        this.histories = responseDataHistories.data.histories
          .map((history) => {
            const _available = dataAvailable.filter(
              (item) => item.p_key === history.public_key
            );

            histories.push({
              ...history,
              period: periodeList.filter(
                (item) => item.time.id === history.period
              )[0],
            });

            // if (_available.length) {
            //   total += parseFloat(
            //     _available[0].accountBalance * 0.000001 - history.amount
            //   );

            if (_available.length) {
              // let val = (total += parseFloat(
              //   _available[0].accountBalance * 0.000001 - history.amount
              // ));

              if (newDate < new Date(history.start_date)) {
                let val = (total += parseFloat(history.reward));
                if (val < 0) {
                  total = 0;
                } else {
                  val;
                }
              } else {
                let oldVal = (oldTotal += parseFloat(history.reward));
                if (oldVal < 0) {
                  total = 0;
                } else {
                  oldVal;
                }
              }

              return {
                ...history,
                period: periodeList.filter(
                  (item) => item.time.id === history.period
                )[0],
                available: _available[0],
              };
            }
          })
          .filter((item) => item);

        this.oldTotalReward = oldTotal;
        this.totalReward = total;

        this.$auth.$storage.setLocalStorage("data_staking", histories);

        this.histories = this.histories.filter((item) => item.is_active == 1);
      }

      this.$store.commit("set", false);
    } catch (error) {
      this.$store.commit("set", false);
    }

    this.kunciAmount = this.$auth.$storage.getLocalStorage("amount_kunci");
    this.periodValue = this.$auth.$storage.getLocalStorage("period");
  },
};
</script>

<style>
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
  padding-top: 85px;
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

.body .body-rewards {
  border-radius: 15px;
  margin-top: 10px;
  padding: 20px 25px;
  background: url("@/static/illustration/bg-rewards-2.png"),
    url("@/static/illustration/bg-rewards-1.png"), #254ca7;
  background-repeat: no-repeat, no-repeat, no-repeat;
  background-position: right top, left bottom;
  background-size: 100px 100px, 70px 20px;
}

.body .body-intro {
  margin: 0 25px 0 25px;
  border-radius: 15px;
  padding: 20px 25px;
  background: url("@/static/illustration/bg-intro.png"), #27303f;
  background-repeat: no-repeat, no-repeat, no-repeat;
  background-position: right top, left bottom;
  background-size: 100px 100px, 70px 20px;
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
.body .body-total .title-total img,
.body .body-intro .title-intro img {
  height: 20px;
  width: 20px;
  margin-left: 8px;
  cursor: pointer;
}

.body .body-rewards h1,
.body .body-intro h1 {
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

.body-rewards .button {
  margin-left: auto;
}

.body-rewards .button > div {
  padding: 7px 16px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: 1px solid #fff;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.body-rewards .button > div:hover {
  opacity: 0.7;
}

.body-rewards .button > div p {
  color: #fff !important;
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

.select-modal .row {
  display: flex;
  padding: 5px 0;
}

.select-modal .row .right {
  margin-left: auto;
}

.select-modal .row .rewards {
  color: #f48c3b;
  font-weight: 600;
}

.bottom {
  display: absolute;
  background-color: #27303f;
  padding: 20px;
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

.wallet {
  display: grid;
  grid-template-columns: 1fr 5fr 1fr;
  border: 1px solid #5b6068;
  border-radius: 12px;
  padding: 10px;
  margin-top: 20px;
}

.wallet .wallet-icon {
  display: flex;
  align-items: center;
}

.wallet .wallet-icon img {
  width: 36px;
  height: 36px;
}

.wallet .radio {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.add-wallet {
  display: flex;
  border: 1px solid #a692ed;
  border-radius: 8px;
  padding: 10px;
  color: #a692ed;
  font-weight: 600;
  justify-content: center;
  margin-top: 20px;
  gap: 10px;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header,
  .m-bottom {
    width: 100%;
  }
  .select-modal,
  .modal-wrapper {
    width: 100%;
  }
}
</style>
