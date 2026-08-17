<template>
  <Fragment v-show="isShow" class="m-container">
    <section class="container-modal">
      <section class="root" v-show="isShow">
        <section class="body">
          <section class="header-body">
            <p class="title-text">Detail Claim</p>
            <img src="/icon/close.svg" @click="onHide" />
          </section>
          <section class="modal-text">
            <section
              class="card-staking"
              v-for="(item, index) in claim.data"
              :key="index"
            >
              <section class="card-bottom">
                <section class="first-detail">
                  <h5 class="days">
                    Active Staking
                    {{ +item.stackingid.slice(8, 10) / 12 }}
                    {{
                      +item.stackingid.slice(8, 10) / 12 !== 1
                        ? "Years"
                        : "Year"
                    }}
                  </h5>
                  <h5 class="amount">
                    {{
                      parseFloat(item.claim_amount).toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                    }}
                    {{ item.network === "SOLANA" ? "KunciSOL" : "KUNCI" }}
                  </h5>
                </section>
                <p>
                  End date {{ getFormattedDateStaking(item.stake_date_to) }}
                </p>
              </section>
            </section>

            <hr class="line" />
            <section class="card-staking">
              <section class="card-bottom">
                <section class="first-detail">
                  <h5 class="days">Claimed Reward</h5>
                  <h5 class="amount">
                    {{
                      parseFloat(claim.total_claim_amount).toLocaleString(
                        "id-ID",
                        {
                          maximumFractionDigits: 6,
                        }
                      )
                    }}
                    {{
                      claim.data[0].network === "SOLANA" ? "KunciSOL" : "KUNCI"
                    }}
                  </h5>
                </section>
                <p>{{ getFormattedDateStaking(claim.claim_date) }}</p>
              </section>
            </section>
          </section>
        </section>
      </section>
    </section>
    <section class="bg" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import { intervalToDuration } from "date-fns";
import { getFormattedDateStaking } from "@/utils/dateUtils.js";

export default {
  name: "ModalDetailStakingReward",
  components: { Fragment },
  props: {
    isShow: Boolean,
    onHide: Function,
  },
  computed: {
    claim() {
      return this.$store.state.staking.histories.detail.claim;
    },
  },
  methods: {
    getFormattedDateStaking,
    intervalToDuration,
  },
};
</script>

<style scoped>
* {
  font-family: "Poppins";
  font-style: normal;
}
.bg {
  position: absolute;
  width: 480px;
  height: 100vh;
  opacity: 0.6;
  background-color: #000000;
  z-index: 99;
  position: fixed;
  top: 0;
}

.root {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 400px;
  z-index: 999;
  position: fixed;

  background: #1a202c;
  border-radius: 20px;
}
.illustrations {
  height: 236px;
  width: 236px;
}

.body {
  padding: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-height: 80vh;
}
.modal-text {
  overflow-y: auto;
}
.title-text {
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
}
.detail-text {
  text-align: center;
  font-size: 12px;
  line-height: 140%;
  font-weight: 400;
}
.header-body {
  display: flex;
  flex-direction: row;
  padding-bottom: 20px;
  width: 100%;
  text-align: center;
  justify-content: center;
  gap: 50px;
  border-bottom: 0.5px solid #27303f;
}
.header-body img {
  position: absolute;
  right: 20px;
}

.card-staking {
  padding: 10px 0;
  /* border-bottom: 0.5px solid #ffffff; */
}
.card-staking p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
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
hr.line {
  border: 0.5px solid #27303f;
  margin: 10px 0;
}

@media only screen and (max-width: 768px) {
  .root {
    display: block;
    width: 325px;
    justify-content: center;
    padding: 0 10px 10px 10px;
  }
}
</style>
