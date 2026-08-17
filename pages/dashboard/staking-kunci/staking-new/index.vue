<i18n>
{
  "en": {
    "Fitur staking hanya dapat digunakan jika saldo Anda lebih dari 100 KUNCI.": "The staking feature can only be used if your balance is more than 100 KUNCI.",
    "Jumlah Staking": "Staking Amount",
    "Pilih Jangka Waktu":"Period of time",
    "Hari": "Days",
    "Tahun": "Years",
    "Lanjut": "Continue",
    "Simulasi reward:": "Reward Simulation:",
    "Available": "Available"
  },
  "id": {
    "Fitur staking hanya dapat digunakan jika saldo Anda lebih dari 100 KUNCI.": "Fitur staking hanya dapat digunakan jika saldo Anda lebih dari 100 KUNCI.",
    "Jumlah Staking": "Jumlah Staking",
    "Pilih Jangka Waktu": "Pilih Jangka Waktu",
    "Hari": "Hari",
    "Tahun": "Tahun",
    "Lanjut": "Lanjut",
    "Simulasi reward:": "Simulasi reward:",
    "Available": "Total Balance"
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
              $router.push(
                localeLocation({
                  path: '/dashboard/staking-kunci/',
                })
              )
            "
          />
          <h1>New Staking</h1>

          <div />
        </div>
        <section class="info-staking">
          <img src="/icon/dashboard/info-presale-closed.svg" alt="info" />
          <p>
            {{
              $t(
                "Fitur staking hanya dapat digunakan jika saldo Anda lebih dari 100 KUNCI."
              )
            }}
          </p>
        </section>
      </div>
      <div class="body">
        <div class="input-group">
          <p class="label-input">{{ $t("Jumlah Staking") }}</p>
          <!-- <div
            @click="
              $router.push({
                path: '/dashboard/staking-kunci/staking-new/staking-input-value/',
              })
            "
            class="input-box"
          > -->
          <div
            @click="validate100kunci"
            :class="`input-box${kunciWallet < 100 ? '-disabled' : ''}`"
          >
            <p v-if="kunciAmount == null">0 KUNCI</p>
            <p v-else style="color: #fff">
              {{
                kunciAmount.toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KUNCI
            </p>
          </div>
          <div class="wallet">
            <p>{{ $t("Available") }}</p>
            <p>
              {{
                this.kunciWallet.toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                })
              }}
              KUNCI
            </p>
          </div>
        </div>

        <div class="divider" />

        <div class="periode-time">
          <p>
            {{ $t("Pilih Jangka Waktu") }}
            <img
              src="/icon/dashboard/question.svg"
              alt="education staking"
              class="m-icon"
              @click="isShow.infoPeriode = true"
            />
          </p>
          <div class="periode-card">
            <div
              v-for="(periodeList, index) in periode"
              :key="index"
              @click="
                () => {
                  if (
                    periodeList.time.days == 30 ||
                    periodeList.time.days == 60
                  ) {
                  } else if (kunciAmount != null) {
                    periodValue = periodeList;
                  }
                }
              "
              :class="`select-modal-card${
                periodeList.id === periodValue.id
                  ? '-active'
                  : kunciAmount == null
                  ? '-disabled'
                  : periodeList.time.days == 30
                  ? '-disabled'
                  : periodeList.time.days == 60
                  ? '-disabled'
                  : ''
              }`"
            >
              <div class="staking-wrapper">
                <p class="badge-staking" v-if="index == 0">Best Choice</p>
                <div class="data-staking">
                  <div class="apy-section">
                    <p class="apy-title">KUNCI Rewards</p>
                    <p class="apy-value">
                      {{ periodeList.apy * (periodeList.time.id / 12) }}%
                    </p>
                  </div>
                  <div class="duration-section">
                    <p class="dur-title">{{ periodeList.time.days }} Days</p>
                    <p class="dur-value">
                      {{ periodeList.time.id / 12 }}
                      {{ periodeList.time.id / 12 !== 1 ? "Years" : "Year" }}
                    </p>
                  </div>
                  <img
                    src="/icon/Intersect.svg"
                    alt="intersect"
                    :class="`select-icon${
                      periodeList.id === periodValue.id ? '-active' : ''
                    }`"
                    :style="{ top: index == 0 ? '-40px' : '-10px' }"
                    @click="isShow.infoPeriode = true"
                  />
                </div>

                <section
                  :class="`m-divider${
                    periodeList.id === periodValue.id ? '-active' : ''
                  }`"
                />
                <div
                  :class="`simulation${
                    periodeList.id === periodValue.id ? '-active' : ''
                  }`"
                >
                  <p
                    :class="`simulation-reward${
                      periodeList.id === periodValue.id ? '-active' : ''
                    }`"
                  >
                    {{ $t("Simulasi reward:") }}
                  </p>
                  <p
                    :class="`simulation-reward-value${
                      periodeList.id === periodValue.id ? '-active' : ''
                    }`"
                    style="text-align: right"
                  >
                    {{
                      (
                        kunciAmount *
                        (periodeList.apy / 100) *
                        (periodeList.time.id / 12)
                      ).toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                    }}
                    KunciSOL
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section style="flex-grow: 1" />

        <div class="m-bottom">
          <button
            @click="sendData()"
            class="btn-next"
            :disabled="kunciAmount == null || periodValue.apy == 0"
          >
            <p>{{ $t("Lanjut") }}</p>
          </button>
        </div>
      </div>
      <Periode :isShowProp="isShow" />
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import Periode from "@/components/Staking/Periode";
import { getAddressByWalletType } from "@/utils/wallet";

export default {
  middleware: "auth",
  head() {
    return {
      title: "Staking Plan | Community",
    };
  },
  components: {
    SpinnerWallet,
    Periode,
    getAddressByWalletType,
  },
  watch: {
    periodValue: function () {
      if (this.kunciAmount != 0) {
        this.$auth.$storage.setLocalStorage("period", this.periodValue);
      } else {
        this.periodValue = {
          apy: 0,
          time: { id: 0, days: 0 },
        };
      }
    },
  },
  methods: {
    sendData() {
      this.stakingValue = {
        period: this.periodValue,
        amountStaking: this.kunciAmount,
      };
      this.$auth.$storage.setLocalStorage("staking_data", this.stakingValue);
      this.$router.push(
        this.localePath({
          path: "/dashboard/staking-kunci/staking-confirmation",
        })
      );
    },
    validate100kunci() {
      if (this.kunciWallet >= 100) {
        this.$router.push(
          this.localePath({
            path: "/dashboard/staking-kunci/staking-new/staking-input-value/",
          })
        );
      }
    },
  },
  data: () => ({
    stakingValue: [],
    kunciAmount: 0,
    kunciWallet: 0,
    isShow: {
      infoPeriode: false,
    },
    periodValue: {
      apy: 0,
      time: { id: 0, days: 0 },
    },
    wallet: {
      id: 1,
      saldo: 150000,
    },
    periode: [
      {
        id: 1,
        time: { id: 36, days: 1095 },
        apy: 10,
      },
      {
        id: 2,
        time: { id: 24, days: 730 },
        apy: 8,
      },
      {
        id: 3,
        time: { id: 12, days: 365 },
        apy: 6,
      },
    ],
  }),
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  async beforeMount() {
    // if (this.$auth.loggedIn) {
    //   this.$router.push(this.localePath({ path: "/dashboard" }));
    // } else {
    //   this.$router.push(this.localePath({ path: "/login" }));
    // }
    try {
      this.$store.commit("set", true);
      const response = await this.$axios.get("/wallet/network");
      const networks = [];

      for (const key in response.data) {
        if (response.data.hasOwnProperty(key)) {
          networks.push({
            name: key,
            fee: response.data[key],
            address: getAddressByWalletType(this.$auth.user.addresses, key),
          });
        }
      }

      this.kunciWallet = this.$auth.user.addresses.filter(
        (item) => item.wallet_type === "KUNCI"
      )[0].balance;

      console.log("wallet", this.kunciWallet);

      this.$store.commit("set", false);
    } catch (error) {
      this.$store.commit("set", false);
      // console.log("error", error);
      this.$router.push(
        this.localePath({
          path:
            "/error?path=" +
            Buffer.from(window.location.href).toString("base64"),
        })
      );
    }

    this.kunciAmount = this.$auth.$storage.getLocalStorage("amount_kunci");

    let localPeriod = this.$auth.$storage.getLocalStorage("period");

    if (localPeriod.apy != 0) {
      this.periodValue = localPeriod;
    } else {
      this.periodValue = {
        apy: 0,
        time: { id: 0, days: 0 },
      };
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
  padding-top: 120px;
  gap: 25px;
  display: flex;
  flex-direction: column;
}

.body .card-staking p {
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.body .card-staking h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.input-group {
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-group .label-input {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.input-group > .input-box,
.input-group input {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;

  width: 100%;
  height: 44px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid #cecece;
  border-radius: 12px;
  cursor: pointer;
  outline: none;

  color: #fff;
}

.input-group > .input-box-disabled {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;

  width: 100%;
  height: 44px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid #cecece;
  border-radius: 12px;
  cursor: pointer;
  outline: none;

  color: #fff;
  opacity: 0.3;
  cursor: not-allowed;
}

.input-group > .wallet {
  display: flex;
  justify-content: space-between;
  margin-top: 5px;
}

.input-group > .wallet > p {
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.input-group > div p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #858585;
}

.input-group > div > img {
  height: 24px;
  width: 24px;
}

.input-group > section {
  display: flex;
  justify-content: space-between;
}

.input-group > section > p {
  width: calc(480px - 50px - 15px - 60px);
  word-wrap: break-word;

  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.input-group > section > div {
  width: 44px;
  height: 44px;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.input-group > section > div:hover {
  opacity: 0.7;
}

.body .periode-time {
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.body .periode-time p {
  display: flex;
  align-items: center;
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body .periode-time p img {
  width: 20px;
  height: 20px;
  margin-left: 11px;
  cursor: pointer;
}

.body .periode-time .periode-card {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.body
  .periode-time
  .periode-card
  .staking-wrapper
  .data-staking
  .apy-section
  .apy-title {
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body
  .periode-time
  .periode-card
  .staking-wrapper
  .data-staking
  .apy-section
  .apy-value {
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.body
  .periode-time
  .periode-card
  .staking-wrapper
  .data-staking
  .duration-section
  .apy-title {
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.body .periode-time .periode-card .duration-section .dur-title {
  font-weight: 400;
}

.body .periode-time .periode-card .duration-section .dur-value {
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.divider {
  background: #ffffff;
  opacity: 0.05;
  height: 5px;
  width: 100%;
}

.select-modal-card {
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  border: 1px solid #5f5f5f;
  box-sizing: border-box;
  border-radius: 12px;
  cursor: pointer;
}

.select-modal-card-disabled {
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  border: 1px solid #5f5f5f;
  box-sizing: border-box;
  border-radius: 12px;
  cursor: not-allowed;
  opacity: 0.3;
}

.select-modal-card .badge-staking,
.select-modal-card-disabled .badge-staking {
  background: #52e250;
  border-radius: 10px;
  padding: 2px 8px;
  width: 77px;
  margin-bottom: 10px;
  display: flex !important;
  justify-content: center;
  font-size: 10px !important;
}

.select-modal-card-active .badge-staking {
  /* display: none !important; */
  background: #52e250;
  border-radius: 10px;
  padding: 2px 8px;
  width: 77px;
  margin-bottom: 10px;
  display: flex !important;
  justify-content: center;
  font-size: 10px !important;
}

.select-modal-card > .staking-wrapper > .data-staking,
.select-modal-card-active > .staking-wrapper > .data-staking,
.select-modal-card-disabled > .staking-wrapper > .data-staking {
  display: flex;
  justify-content: space-between;
  width: 100%;
  position: relative;
}

.select-icon {
  display: none;
}

.select-icon-active {
  position: absolute;
  display: flex;
  right: -16px;
  top: -10px;
}

.select-modal-card-active {
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.05);
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid #a692ed;
}

.select-modal-card:hover {
  opacity: 0.7;
}

.simulation {
  display: none;
}

.simulation-active {
  display: flex;
  justify-content: space-between;
}

.simulation-reward {
  display: none !important;
}

.simulation-reward-active {
  display: flex;
  width: 50%;
}

.simulation-reward-active {
  font-style: normal !important;
  font-weight: normal !important;
  font-size: 12px !important;
  line-height: 150% !important;
  letter-spacing: 0.003em !important;
  color: #ffffff;
}

.simulation-reward-value {
  display: none !important;
}

/* .simulation-reward-value-active {
  width: 50%;
} */

.m-divider {
  display: none;
}

.m-divider-active {
  border-bottom: 0.5px solid #5b6068;
  width: 100%;
  margin-top: 15px;
  margin-bottom: 15px;
}

.m-bottom {
  background: #323a49;
  height: 88px;
  width: 480px;
  padding: 20px 25px;
  bottom: 0;
  display: flex;
  justify-content: space-between;
}
.m-bottom > .btn-next {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  font-weight: 600;
  color: #ffffff;
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  border: none;
  cursor: pointer;
}

.m-bottom > .btn-next:hover {
  opacity: 0.7;
}

.m-bottom > .btn-next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.info-staking {
  /* background: url("@/static/icon/dashboard/blue-info.png"); */
  background-color: #d6e1f9;
  color: #2a56bd;
}

.info-staking {
  height: 40px;
  width: 100%;
  background-repeat: no-repeat;
  background-position: left;
  display: flex;
  align-items: center;
  margin-top: 60px;
}

.info-staking p {
  font-size: 10px;
  line-height: 160%;
  padding-left: 10px;
  margin-right: 10px;
}

.info-staking img {
  width: 16px;
  height: 16px;
  margin-left: 10px;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header {
    width: 100%;
  }

  .m-bottom {
    width: 100%;
  }
}
</style>
