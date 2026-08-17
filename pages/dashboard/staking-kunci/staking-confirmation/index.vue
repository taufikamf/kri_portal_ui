<i18n>
{
  "en": {
    "Konfirmasi Staking": "Staking Confirmation",
    "Jumlah Staking": "Staking Amount",
    "Simulasi reward:": "Reward simulation:",
    "Jangka Waktu": "Period of time",
    "Hari": "Days",
    "Tanggal selesai:": "End of period:",
    "Aset dalam masa staking tidak dapat dijual atau dikirim hingga jangka waktu staking selesai.": "Staking assets cannot be sold or transferred until the staking period is complete.",
    "Periode staking tidak dapat diubah atau dihentikan di tengah-tengah masa staking.": "The staking period cannot be changed or terminated in the middle of a staking period.",
    "Saya telah membaca dan menyetujui": "I have read and agree to",
    "Syarat dan Ketentuan": "Terms and Conditions",
    "staking KUNCI.": "of staking KUNCI.",
    "Selalu pertimbangkan dan evaluasi semua resiko dan ketidakpastian yang terjadi. Kuncicoin tidak bertanggung jawab dan menjamin atas nilai KUNCI.": "Always consider and evaluate all risks and uncertainties that occur. Kuncicoin is not responsible for and guarantees the value of the KUNCI.",
    "Lanjut Staking": "Staking Now",
    "Kembali": "Back"
  },
  "id": {
    "Konfirmasi Staking": "Konfirmasi Staking",
    "Jumlah Staking": "Jumlah Staking",
    "Simulasi reward:": "Simulasi reward:",
    "Jangka Waktu": "Jangka Waktu",
    "Hari": "Hari",
    "Tanggal selesai:": "Tanggal selesai:",
    "Aset dalam masa staking tidak dapat dijual atau dikirim hingga jangka waktu staking selesai.": "Aset dalam masa staking tidak dapat dijual atau dikirim hingga jangka waktu staking selesai.",
    "Periode staking tidak dapat diubah atau dihentikan di tengah-tengah masa staking.": "Periode staking tidak dapat diubah atau dihentikan di tengah-tengah masa staking.",
    "Saya telah membaca dan menyetujui": "Saya telah membaca dan menyetujui",
    "Syarat dan Ketentuan": "Syarat dan Ketentuan",
    "staking KUNCI.": "staking KUNCI.",
    "Selalu pertimbangkan dan evaluasi semua resiko dan ketidakpastian yang terjadi. Kuncicoin tidak bertanggung jawab dan menjamin atas nilai KUNCI.":"Selalu pertimbangkan dan evaluasi semua resiko dan ketidakpastian yang terjadi. Kuncicoin tidak bertanggung jawab dan menjamin atas nilai KUNCI.",
    "Lanjut Staking": "Staking Sekarang",
    "Kembali": "Kembali"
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
                  path: '/dashboard/staking-kunci/staking-new',
                })
              )
            "
          />
          <h1>{{ $t("Konfirmasi Staking") }}</h1>
          <div />
        </div>
      </div>

      <client-only>
        <div class="body">
          <section class="card-wrapper">
            <section class="card">
              <section>
                <p>{{ $t("Jumlah Staking") }}</p>
                <h1>
                  {{ totalStaking }}
                  KUNCI
                </h1>
                <section>
                  <p style="width: 50%; display: flex; align-items: center">
                    {{ $t("Simulasi reward:") }}
                  </p>
                  <p style="width: 50%; text-align: end">
                    {{ rewardSimulation }}
                    KunciSOL
                  </p>
                </section>
              </section>
              <section style="border-bottom: 0.5px solid #5b6068" />

              <section>
                <p>{{ $t("Jangka Waktu") }}</p>
                <section>
                  <p>{{ this.days }} {{ $t("Hari") }}</p>
                  <p>Rewards: {{ apy * (this.period / 12) }}%</p>
                </section>
                <p>
                  {{ $t("Tanggal selesai:") }}
                  {{ getFormattedDateStaking(dateNow) }}
                </p>
              </section>
            </section>
          </section>

          <section class="ketentuan">
            <section>
              <ol>
                <li>
                  The staking assets cannot be sold or transferred until the
                  staking period is complete.
                </li>
                <li>
                  The staking period cannot be changed or terminated in the
                  middle of a staking period.
                </li>
                <li>
                  The staking rewards can be claimed or transferred daily
                  without having to wait for the Staking period to end.
                </li>
              </ol>
            </section>
            <section>
              <input
                type="checkbox"
                name="terms"
                id="terms"
                v-model="isTerms"
              />
              <p>
                {{ $t("Saya telah membaca dan menyetujui") }}
                <b>
                  <nuxt-link
                    :to="
                      localePath('/dashboard/staking-kunci/terms-n-condition')
                    "
                  >
                    {{ $t("Syarat dan Ketentuan") }}</nuxt-link
                  >
                </b>
                {{ $t("staking KUNCI.") }}
              </p>
            </section>
          </section>

          <section class="attention">
            <img
              src="/icon/attention-staking.svg"
              alt="education staking"
              class="m-icon"
            />
            <p>
              {{
                $t(
                  "Selalu pertimbangkan dan evaluasi semua resiko dan ketidakpastian yang terjadi. Kuncicoin tidak bertanggung jawab dan menjamin atas nilai KUNCI."
                )
              }}
            </p>
          </section>

          <section style="flex-grow: 1" />

          <div class="bottom">
            <button
              class="btn-next"
              @click="sendData"
              :disabled="!isTerms || isDisabled"
            >
              {{ $t("Lanjut Staking") }}
            </button>
            <button
              class="btn-back"
              @click="$router.go(-1)"
              :disabled="isDisabled"
            >
              {{ $t("Kembali") }}
            </button>
          </div>
        </div>
      </client-only>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import axios from "axios";
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import {
  getFormattedDateStaking,
  getDate,
  getMonthName2,
  getFullYear,
} from "@/utils/dateUtils.js";
export default {
  head() {
    return {
      title: "Staking Summary | Community",
    };
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  components: {
    SpinnerWallet,
  },
  methods: {
    getFormattedDateStaking,
    getDate,
    getFullYear,
    getMonthName2,
    addDays() {
      Date.prototype.addDays = function (days) {
        var date = new Date(this.valueOf());
        date.setDate(date.getDate() + days);
        return date;
      };

      var date = new Date();

      this.dateNow = date.addDays(this.stakingData.period.time.days);
    },
    async sendData() {
      console.log("send..");
      this.isDisabled = true;
      const url = `${process.env.API_KUNCI_ID_URL}/staking/start`;

      const headers = {
        Authorization: `KUNCI_ID${
          this.$auth.strategy.token.get().split("KRI")[1]
        }`,
      };

      const data = {
        period: this.period,
        amount: this.stakingData.amountStaking.toFixed(6),
      };

      console.log(data);

      try {
        await axios.post(url, data, {
          headers,
        });

        this.isDisabled = false;

        this.$router.push(
          this.localePath({
            path: "/dashboard/staking-kunci/success",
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
    },
  },
  data: () => ({
    isDisabled: false,
    dateNow: "",
    stakingData: [],
    isTerms: false,
    rewardSimulation: 0,
    totalStaking: 0,
    period: 0,
    days: 0,
    apy: 0,
  }),
  mounted() {
    this.$store.commit("set", false);
  },
  beforeMount() {
    // if (this.$auth.loggedIn) {
    //   this.$router.push(this.localePath({ path: "/dashboard" }));
    // } else {
    //   this.$router.push(this.localePath({ path: "/login" }));
    // }

    this.stakingData = this.$auth.$storage.getLocalStorage("staking_data");
    console.log(this.stakingData);
    // prettier-ignore
    this.rewardSimulation = (this.stakingData.amountStaking * (this.stakingData.period.apy / 100) * (this.stakingData.period.time.id / 12))
    .toLocaleString("id-ID", {
      maximumFractionDigits: 6
    });
    this.totalStaking = this.stakingData.amountStaking.toLocaleString("id-ID", {
      maximumFractionDigits: 6,
    });
    this.period = this.stakingData.period.time.id;
    this.days = this.stakingData.period.time.days;
    this.apy = this.stakingData.period.apy;
    // console.log(getFormattedDateStaking(this.dateNow) + 30);
    this.addDays();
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
  padding-top: calc(60px + 25px);
  gap: 25px;
  display: flex;
  flex-direction: column;
}
</style>

<style scoped>
.card-wrapper {
  padding: 0 25px;
}

.card {
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
}

.card > section:first-child {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.card > section:first-child > p {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.card > section:first-child > h1 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.card > section:first-child > section {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.card > section:first-child > section > p:first-child {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card > section:first-child > section > p:last-child {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card > section:last-child {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.card > section:last-child > p:first-child {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.card > section:last-child > section {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.card > section:last-child > section > p:first-child {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card > section:last-child > section > p:last-child {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: right;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.card > section:last-child > p:last-child {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}
</style>

<style scoped>
.ketentuan {
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.ketentuan > section:first-child {
  padding-left: 25px;
}

.ketentuan > section:first-child > ol {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.ketentuan > section:last-child {
  display: flex;
  align-items: center;
  gap: 15px;
}

.ketentuan > section:last-child > input {
  height: 24px;
  width: 24px;
}

.ketentuan > section:last-child a {
  color: #a692ed;
}

.ketentuan > section:last-child > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}
</style>

<style scoped>
.bottom {
  margin-top: 20px;
  padding: 20px 25px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.bottom > .btn-next {
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;

  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  height: 48px;
  cursor: pointer;
}

.bottom > .btn-next:hover {
  opacity: 0.7;
}

.bottom > .btn-next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.bottom > .btn-back {
  background: none;
  border: 1px solid #a692ed;
  box-sizing: border-box;
  border-radius: 8px;

  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
  height: 48px;
  cursor: pointer;
}

.bottom > .btn-back:hover {
  opacity: 0.7;
}
</style>

<style scoped>
.attention {
  display: flex;
  margin: 0 25px 25px 25px;
  background: #d6e1f9;
  border: 0.5px solid #3267e3;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 8px 10px;
}

.attention img {
  margin-right: 5px;
}

.attention p {
  font-style: normal;
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  /* or 15px */

  letter-spacing: 0.003em;

  /* Info/Main */

  color: #3267e3;
}
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header {
    width: 100%;
  }
}
</style>
