<i18n>
{
  "en": {
    "Staking Aktif": "Active Staking",
    "Jumlah reward:": "Reward Per Year:",
    "Earning estimation": "Earning estimation:",
    "Hari": "Days",
    "Tanggal selesai": "End date",
    "Keuntungan Staking KUNCI": "Benefit of Staking KUNCI",
    "Riwayat Staking":"Staking History"
  },
  "id": {
    "Staking Aktif": "Staking Aktif",
    "Jumlah reward:": "Reward Per Year:",
    "Earning estimation": "Earning estimation:",
    "Hari": "Hari",
    "Tanggal selesai": "Tanggal selesai",
    "Keuntungan Staking KUNCI": "Keuntungan Staking KUNCI",
    "Riwayat Staking":"Riwayat Staking"
  }
}
</i18n>

<template>
  <div v-if="menu === 'staking'">
    <section v-if="newApys.length != 0">
      <div class="card-title" style="margin-top: 50px">
        <div class="new-apy">New APR</div>
        <div class="title-history">After 01 Feb 2023</div>
      </div>
      <div class="card-staking" v-for="(item, index) in newApys" :key="index">
        <section
          :class="
            index == newApys.length - 1
              ? 'card-bottom'
              : 'card-bottom card-bottom-border'
          "
        >
          <p>{{ getFormattedDateStaking(item.stake_date_from) }}</p>
          <section class="first-detail">
            <h3 class="days">
              {{ getDaysRange(item.stake_date_from, item.stake_date_to) }}
              {{ $t("Hari") }}
            </h3>
            <h3 class="amount">
              {{
                parseFloat(item.stake_amount).toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KUNCI
            </h3>
          </section>
          <section class="second-detail">
            <p class="title">
              {{ $t("Jumlah reward:") }}
            </p>
            <p class="content">{{ item.stake_apy }}%</p>
          </section>
          <section class="second-detail">
            <p class="title">
              {{ $t("Earning estimation:") }}
            </p>
            <p class="content">
              {{
                parseFloat(
                  (item.stake_amount * item.stake_apy) / 100
                ).toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KunciSOL
            </p>
          </section>
          <section class="third-detail">
            <p class="title">
              {{ $t("Tanggal selesai") }}:
              {{ getFormattedDateStaking(item.stake_date_to) }}
            </p>
          </section>
        </section>
      </div>
    </section>
    <section v-if="oldApys.length != 0">
      <div
        class="card-title"
        :style="`margin-top: ${newApys.length ? '0px' : '50px'}`"
      >
        <div class="old-apy">Old APR</div>
        <div class="title-history">Before 01 Feb 2023</div>
      </div>
      <div class="card-staking" v-for="(item, index) in oldApys" :key="index">
        <section
          :class="
            index == oldApys.length - 1
              ? 'card-bottom'
              : 'card-bottom card-bottom-border'
          "
        >
          <p>{{ getFormattedDateStaking(item.stake_date_from) }}</p>
          <section class="first-detail">
            <h3 class="days">
              {{ getDaysRange(item.stake_date_from, item.stake_date_to) }}
              {{ $t("Hari") }}
            </h3>
            <h3 class="amount">
              {{
                parseFloat(item.stake_amount).toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KUNCI
            </h3>
          </section>
          <section class="second-detail">
            <p class="title">
              {{ $t("Jumlah reward:") }}
            </p>
            <p class="content">{{ item.stake_apy }}%</p>
          </section>
          <section class="second-detail">
            <p class="title">
              {{ $t("Earning estimation:") }}
            </p>
            <p class="content">
              {{
                parseFloat(
                  (item.stake_amount * item.stake_apy) / 100
                ).toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KUNCI
            </p>
          </section>
          <section class="third-detail">
            <p class="title">
              {{ $t("Tanggal selesai") }}:
              {{ getFormattedDateStaking(item.stake_date_to) }}
            </p>
          </section>
        </section>
      </div>
    </section>
  </div>
</template>

<script>
import {
  getFormattedDateStaking,
  getDate,
  getMonthName2,
  getFullYear,
  getDaysRange,
} from "@/utils/dateUtils.js";

export default {
  middleware: "auth",
  props: {
    menu: String,
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
    newApys() {
      return this.$store.state.staking.histories.stakingNewApys;
    },
    oldApys() {
      return this.$store.state.staking.histories.stakingOldApys;
    },
  },
  methods: {
    getFormattedDateStaking,
    getDate,
    getFullYear,
    getMonthName2,
    getDaysRange,
    changeMenu(value) {
      this.menu = value;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  async beforeMount() {
    await this.$store.dispatch("staking/histories/fetchStaking");
  },
};
</script>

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
  margin-left: auto;
  margin-right: auto;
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
  display: flex;
  flex-direction: column;
}

.body .card-staking {
  padding: 10px 0;
  /* border-bottom: 0.5px solid #ffffff; */
}

.body .card-staking p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
  margin: 0 25px;
}

.body .card-staking h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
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

.body .body-history {
  margin: 0 25px 0 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 55px;
  padding: 15px;
  backdrop-filter: blur(20.3526px);
  border-radius: 12px;
  background: #27303f;
}

.body .body-history p {
  display: flex;
}

.body .body-history img {
  height: 24px;
  width: 24px;
}

.body .body-history h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body .body-history .img-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.body .body-history .img-box img {
  width: 180px;
  height: 180px;
  margin-bottom: 20px;
}

.body .body-history .img-box h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  margin-bottom: 12px;
}

.body .body-history .img-box p {
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}

.body .card-title {
  display: flex;
  padding: 10px 20px;
  background: #27303f;
  align-items: center;
}

.body .new-apy {
  font-weight: 600;
  font-size: 10px;
  color: #ffffff;
  background: #3267e3;
  border-radius: 5px;
  padding: 2px 8px;
}

.body .old-apy {
  font-weight: 600;
  font-size: 10px;
  color: #ffffff;
  background: #f48c3b;
  border-radius: 5px;
  padding: 2px 8px;
}

.body .title-history {
  font-size: 12px;
  color: #e7e7e7;
  margin-left: auto;
}

.m-bottom {
  background: #323a49;
  height: 88px;
  width: 480px;
  padding: 20px 25px;
  position: fixed;
  bottom: 0;
  cursor: pointer;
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
}

.body .body-rewards {
  margin: 0 25px 0 25px;
  border-radius: 15px;
  padding: 20px 25px;
  background: url("@/static/illustration/bg-rewards-2.png"),
    url("@/static/illustration/bg-rewards-1.png"), #27303f;
  background-repeat: no-repeat, no-repeat, no-repeat;
  background-position: right top, left bottom;
  background-size: 100px 100px, 70px 20px;
}

.body .body-rewards .title-rewards {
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

.body .body-rewards .title-rewards img {
  height: 13px;
  width: 13px;
  margin-left: 8px;
}

.body .body-rewards h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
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

.card-bottom-border {
  border-bottom: 0.5px solid #5b6068;
  padding-bottom: 10px;
}

.card-bottom .first-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 25px;
}

.card-bottom .second-detail {
  display: flex;
  justify-content: space-between;
}

.body .card-staking .card-bottom .second-detail .title {
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.body .card-staking .card-bottom .second-detail .content {
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-bottom .third-detail {
  display: flex;
  justify-content: space-between;
}

.body .card-staking .card-bottom .third-detail .title {
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.body .card-staking .card-bottom .third-detail .content {
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-bottom .first-detail .apy {
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.card-bottom .first-detail .amount {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.card-bottom .first-detail .days {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #fff;
}

.header-tab {
  height: 50px;
  background: #27303f;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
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

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header,
  .m-bottom {
    width: 100%;
  }
}
</style>
