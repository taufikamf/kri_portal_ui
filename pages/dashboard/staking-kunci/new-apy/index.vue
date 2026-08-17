<i18n>
{
  "en": {
    "Staking ID": "Staking ID",
    "Staking Balance": "Staking Balance",
    "Bisa di klaim": "Claimable",
    "Telah di klaim": "Claimed",
    "Total Claimed Reward": "Total Claimed Reward",
    "Staking Period": "Staking Period",
    "days": "days",
    "Rewards:": "Rewards:",
    "Starts from": "Starts from",
    "End of period": "End of period"
  },
  "id": {
    "Staking ID": "Staking ID",
    "Staking Balance": "Staking Balance",
    "Bisa di klaim": "Bisa di klaim",
    "Telah di klaim": "Telah di klaim",
    "Total Claimed Reward": "Total Claimed Reward",
    "Staking Period": "Staking Period",
    "days": "days",
    "Rewards:": "Rewards:",
    "Starts from": "Starts from",
    "End of period": "End of period"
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
            @click="$router.go(-1)"
          />
          <h1>Active Staking</h1>

          <div />
        </div>
        <div class="body">
          <div class="card">
            <div class="row">
              <p>{{ $t("Staking ID") }}</p>
              <p>{{ detail.stackingid }}</p>
            </div>
            <hr class="line" />
            <div class="row">
              <p>{{ $t("Staking Balance") }}</p>
              <p>
                {{
                  parseFloat(detail.stake_amount).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
                KUNCI
              </p>
            </div>
            <div class="row">
              <p>{{ $t("Bisa di klaim") }}</p>
              <p>
                {{
                  parseFloat(detail.claimable_amount).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
                KunciSOL
              </p>
            </div>
            <div class="row">
              <p>{{ $t("Total Claimed Reward") }}</p>
              <p>
                {{
                  parseFloat(detail.total_reward).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
                KunciSOL
              </p>
            </div>
            <hr class="line" />
            <div class="title">
              <p>{{ $t("Staking Period") }}</p>
            </div>
            <div class="row">
              <p class="date">
                {{ getDaysRange(new Date(), detail.stake_date_to) }}
                of
                {{ getDaysRange(detail.stake_date_from, detail.stake_date_to) }}
                {{ $t("days") }}
              </p>
              <p class="reward">
                {{ $t("Rewards:") }}
                {{
                  detail.stake_apy *
                  (getDaysRange(detail.stake_date_from, detail.stake_date_to) /
                    365)
                }}%
              </p>
            </div>
            <div class="row">
              <div class="bar">
                <div
                  class="fill"
                  :style="`width: ${
                    ((getDaysRange(
                      detail.stake_date_from,
                      detail.stake_date_to
                    ) -
                      getDaysRange(new Date(), detail.stake_date_to)) /
                      getDaysRange(
                        detail.stake_date_from,
                        detail.stake_date_to
                      )) *
                    100
                  }%`"
                />
              </div>
            </div>
            <div class="title">
              <p>{{ $t("Starts from") }}</p>
              <p>{{ $t("End of period") }}</p>
            </div>
            <div class="row">
              <p class="date">
                {{ getFormattedDateStaking(detail.stake_date_from) }}
              </p>
              <p class="date">
                {{ getFormattedDateStaking(detail.stake_date_to) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import { getFormattedDateStaking, getDaysRange } from "@/utils/dateUtils.js";

export default {
  middleware: "auth",
  head() {
    return {
      title: "Staking New APR | DoyanRebahan",
    };
  },
  components: {
    SpinnerWallet,
  },
  data: () => ({
    detail: {},
  }),
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
    active() {
      return this.$store.state.staking.histories.active_new_apy;
    },
  },
  methods: {
    getFormattedDateStaking,
    getDaysRange,
  },
  async beforeMount() {
    if (!this.$route.query.id) this.$router.replace("/dashboard/staking-kunci");
    this.detail = this.$store.state.staking.histories.active_detail;
    if (!this.detail) {
      await this.$store.dispatch("staking/histories/fetchActive");
      this.detail = this.active.find(
        (data) => data.stackingid === this.$route.query.id
      );
    }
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
}

.card {
  background: #27303f;
  border-radius: 12px;
  padding: 20px 15px;
  margin: 15px;
}

.card .title {
  display: flex;
  justify-content: space-between;
  padding-top: 10px;
}

.card .row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
}

.card .title p,
.card .row p {
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

hr.line {
  border: 0.1px solid #ffffff;
}

.card .row p.date {
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  color: #ffffff;
}

.card .row p.reward {
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  color: #a692ed;
}

.bar {
  height: 8px;
  background: #42526b;
  border-radius: 100px;
  width: 100%;
}

.fill {
  height: 8px;
  background: #04b300;
  border-radius: 100px;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header {
    width: 100%;
  }
}
</style>