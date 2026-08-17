<i18n>
{
  "en": {
    "Total Daily Reward": "Total Daily Reward",
    "Belum ada staking aktif disini.": "You have no active staking yet.",
    "Staking Aktif": "Staking Active"
  },
  "id": {
    "Total Daily Reward": "Total Daily Reward",
    "Belum ada staking aktif disini.": "Belum ada staking aktif disini.",
    "Staking Aktif": "Staking Aktif"
  }
}
</i18n>

<template>
  <div v-if="menu === 'new'">
    <div class="body-total">
      <div class="body-rewards">
        <div class="title-rewards">
          <p>{{ $t("Total Daily Reward") }}</p>
          <img
            src="/icon/dashboard/info-staking.svg"
            alt="education staking"
            class="m-icon"
            @click="() => $emit('show')"
          />
        </div>
        <div class="flex">
          <h1 v-if="totalClaim == 0">0 KunciSOL</h1>
          <h1 v-if="totalClaim != 0">
            {{
              totalClaim.toLocaleString("id-ID", {
                maximumFractionDigits: 6,
              })
            }}
            KunciSOL
          </h1>
          <div class="button">
            <button @click="toClaim" :disabled="totalClaim === 0 || isDisabled">
              <p>Claim</p>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="body-wallet">
      <h5>{{ $t("Staking Aktif") }}</h5>
      <div v-for="(list, x) in active" :key="x">
        <div class="card-wallet" @click="showDetail(list)">
          <div class="header-row">
            <p>{{ getDaysRange(new Date(), list.stake_date_to) }} days left</p>
            <nuxt-img src="/icon/chevron-right-white.svg" />
          </div>
          <div class="row">
            <p class="balance">
              {{
                parseFloat(list.stake_amount).toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KUNCI
            </p>
            <p class="reward">
              +{{
                parseFloat(list.total_reward).toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KunciSOL
            </p>
          </div>
          <div class="row">
            <p>Stacked</p>
            <p>Total Claimed Reward</p>
          </div>
        </div>
      </div>
      <div class="card-wallet empty-state" v-if="active.length === 0">
        <img src="/illustration/no-staking.png" alt="Staking KUNCI" />
        <p>{{ $t("Belum ada staking aktif disini.") }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import {
  getFormattedDateStaking,
  getDate,
  getMonthName2,
  getFullYear,
  getDaysRange,
} from "@/utils/dateUtils.js";
import DetailModal from "@/components/Staking/Reward/DetailModal";

export default {
  middleware: "auth",
  data: () => ({
    isDisabled: false,
  }),
  props: {
    menu: String,
  },
  components: { DetailModal },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
    active() {
      return this.$store.state.staking.histories.active_new_apy;
    },
    totalClaim() {
      return this.$store.state.staking.histories.total_claim_new_apy;
    },
  },
  methods: {
    getFormattedDateStaking,
    getDate,
    getFullYear,
    getMonthName2,
    getDaysRange,
    async toClaim() {
      this.isDisabled = true;
      this.$store.commit("set", true);
      const url = `${process.env.API_KUNCI_ID_URL}/staking/reward/claim`;

      const headers = {
        Authorization: `KUNCI_ID${
          this.$auth.strategy.token.get().split("KRI")[1]
        }`,
      };

      try {
        await axios.post(url, null, {
          headers,
        });

        this.isDisabled = false;

        this.$router.push(
          this.localePath({
            path: "/claim-rewards/success",
          })
        );
      } catch (error) {
        console.log(error);
        this.isDisabled = false;
        this.$router.push(
          this.localePath({
            path:
              "/error?path=" +
              Buffer.from(window.location.href).toString("base64"),
          })
        );
      }
      this.$store.commit("set", false);
    },
    showDetail(data) {
      this.$store.commit("staking/histories/setActiveDetail", data);
      this.$router.push({
        path: "/dashboard/staking-kunci/new-apy",
        query: { id: data.stackingid },
      });
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
.body .body-total {
  margin: 0 25px 0 25px;
  z-index: 0;
}

.body .body-wallet {
  margin: 25px 25px 0 25px;
  z-index: 0;
}

.body .body-wallet h5 {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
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

.body-rewards .button,
.body-rewards-old .button {
  margin-left: auto;
}

.body-rewards .button > button,
.body-rewards-old .button > button {
  padding: 7px 16px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: linear-gradient(103.55deg, #ffeb67 2.06%, #ffc700 70.95%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.body-rewards .button > button:hover,
.body-rewards-old .button > button:hover,
.body-rewards .button > button:disabled,
.body-rewards-old .button > button:disabled {
  opacity: 0.7;
}

.body-rewards .button > button p,
.body-rewards-old .button > button p {
  color: #1a202c !important;
  font-size: 14px !important;
  font-weight: 600 !important;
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

.body .body-rewards .title-rewards img,
.body .body-rewards-old .title-rewards-old img,
.body .body-total .title-total img,
.body .body-intro .title-intro img {
  height: 20px;
  width: 20px;
  margin-left: 8px;
  cursor: pointer;
}

.body .body-wallet .card-wallet {
  background: #27303f;
  border-radius: 12px;
  padding: 15px 20px 15px 20px;
  margin: 10px 0;
}

.body .body-wallet .card-wallet.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.body .body-wallet .card-wallet.empty-state img {
  width: 170px;
}

.body .body-wallet .card-wallet .header-row {
  display: flex;
  justify-content: space-between;
  border-bottom: 0.5px solid #ffffff;
  padding-bottom: 10px;
}

.body .body-wallet .card-wallet .row {
  display: flex;
  justify-content: space-between;
  padding-top: 10px;
}

.body .body-wallet .card-wallet p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.body .body-wallet .card-wallet p.balance {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  color: #a692ed;
}

.body .body-wallet .card-wallet p.reward {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  color: #04b300;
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
</style>
