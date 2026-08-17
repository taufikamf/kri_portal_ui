<i18n>
{
  "en": {
    "Detail Transaksi": "Transaction Detail",
    "Terima": "Receive",
    "Kirim": "Send",
    "Coba Lagi": "Try Again",
    "Gagal Memuat Data": "Failed to Retrieve History",
    "Refresh halaman untuk menampilkan data": "Try to refresh the page to retrieve the history",
    "Refresh Halaman": "Refresh Page",
    "Gagal": "Failed",
    "Tanggal": "Date",
    "Alamat": "Address",
    "Biaya Transaksi": "Transaction Fee",
    "Koin": "Coin",
    "Dikirim": "Send",
    "Diterima": "Receive",
    "Salin": "Copy",
    "Berhasil disalin.": "Copied."
  },
  "id": {
    "Detail Transaksi": "Detail Transaksi",
    "Terima": "Terima",
    "Kirim": "Kirim",
    "Coba Lagi": "Coba Lagi",
    "Gagal Memuat Data": "Gagal Memuat Data",
    "Refresh halaman untuk menampilkan data": "Refresh halaman untuk menampilkan data",
    "Refresh Halaman": "Refresh Halaman",
    "Gagal": "Gagal",
    "Tanggal": "Tanggal",
    "Alamat": "Alamat",
    "Biaya Transaksi": "Biaya Transaksi",
    "Koin": "Koin",
    "Dikirim": "Dikirim",
    "Diterima": "Diterima",
    "Salin": "Salin",
    "Berhasil disalin.": "Berhasil disalin."
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <div class="m-header">
        <img
          src="/icon/m-arrow-left.svg"
          alt="Back"
          @click="
            $router.push(
              localeLocation({
                path: '/wallet/history',
              })
            )
          "
        />
        <h1>{{ $t("Detail Transaksi") }}</h1>
        <section />
      </div>

      <section class="body-detail-transaksi">
        <div class="m-summary">
          <p v-if="transactionDetail.amount < 0">
            {{ $t("Kirim") }} {{ $t("Koin") }}
          </p>
          <p v-else>{{ $t("Terima") }} {{ $t("Koin") }}</p>
          <!-- width and height are optional -->
          <lottie
            :options="lottieOptions.third"
            :width="100"
            :height="100"
            v-on:animCreated="handleAnimation($event, 'thirdAnim')"
            v-if="transactionDetail.on_blockchain == false"
          />
          <lottie
            :options="lottieOptions.second"
            :width="100"
            :height="100"
            v-on:animCreated="handleAnimation($event, 'secondAnim')"
            v-if="transactionDetail.on_blockchain == true"
          />
          <h3>{{ transactionDetail.amount }} KUNCI</h3>
        </div>

        <div class="m-details">
          <div class="m-detail" style="align-items: center">
            <p>{{ $t("Kirim") }}</p>
            <p
              v-if="transactionDetail.on_blockchain == false"
              class="m-badge-failed"
            >
              {{ $t("Gagal") }}
            </p>
            <p
              v-if="transactionDetail.on_blockchain == true"
              class="m-badge-success"
            >
              Complete
            </p>
            <!-- <p v-if="typeData == 'failed'" class="m-badge-failed">Gagal</p> -->
          </div>

          <div class="m-detail">
            <p>{{ $t("Tanggal") }}</p>
            <p>{{ getFormattedDateWallet(transactionDetail.created_at) }}</p>
          </div>

          <div class="m-detail">
            <p>Trx ID</p>
            <p>{{ transactionDetail.transaction_id }}</p>
          </div>

          <!-- <div class="m-detail">
          <p>Jaringan</p>
          <p>BEP20</p>
        </div> -->

          <!-- <div class="m-detail">
          <p>Metode</p>
          <p>Internal</p>
        </div> -->

          <div class="m-detail">
            <p>{{ $t("Alamat") }}</p>
            <p>{{ transactionDetail.address_to }}</p>
          </div>

          <div v-if="transactionDetail.amount < 0" class="m-detail">
            <p>{{ $t("Biaya Transaksi") }}</p>
            <p>{{ transactionDetail.fee }} KUNCI</p>
          </div>

          <div class="m-detail">
            <p v-if="transactionDetail.amount < 0">
              {{ $t("Koin") }} {{ $t("Dikirim") }}
            </p>
            <p v-else>{{ $t("Koin") }} {{ $t("Diterima") }}</p>
            <p>{{ transactionDetail.amount }} KUNCI</p>
          </div>
        </div>

        <div
          :class="`m-bottom${
            !transactionDetail.on_blockchain ? '-resend' : ''
          }`"
        >
          <button
            v-if="!transactionDetail.on_blockchain"
            @click="() => resend()"
          >
            {{ $t("Coba Lagi") }}
          </button>
          <div @click="() => onSalin(transactionDetail.transaction_id)">
            <img src="/icon/wallet/copy.svg" alt="Salin" />
            <p>{{ $t("Salin") }} Trx ID</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import {
  getFormattedDateWallet,
  getDate,
  getMonthName2,
  getFullYear,
  getHours,
  getMinutes,
} from "@/utils/dateUtils.js";
import copy from "copy-to-clipboard";
import lottie from "vue-lottie/src/lottie.vue";
import * as waitingAnimationData from "~/static/json/process-sign.json";
import * as successAnimationData from "~/static/json/success.json";
import * as failedAnimationData from "~/static/json/failed.json";

export default {
  components: {
    lottie,
  },
  data() {
    return {
      anim: {
        firstAnim: null,
        secondAnim: null,
        thirdAnim: null,
      }, // for saving the reference to the animation
      lottieOptions: {
        first: { animationData: waitingAnimationData.default, loop: false },
        second: { animationData: successAnimationData.default, loop: false },
        third: { animationData: failedAnimationData.default, loop: false },
      },
      statusData: "failed",
      typeData: "failed",
      transactionDetail: {},
    };
  },
  methods: {
    getFormattedDateWallet,
    getDate,
    getFullYear,
    getMonthName2,
    getHours,
    getMinutes,
    onSalin(value) {
      copy(value);
      this.$toasted
        .show(this.$t("Berhasil disalin."), {
          className: "toast-success",
        })
        .goAway(1000);
    },
    handleAnimation: function (anim) {
      this.anim = anim;
    },
    async resend() {
      this.$store.commit("set", true);
      try {
        await this.$axios.post("/wallet/redo-withdrawal", {
          mutation_id: this.transactionDetail.id,
        });
        this.$router.push({ path: "/wallet/history" });
      } catch (error) {
        this.$toasted
          .show(error.response.data.amount_kunci, {
            className: "toast-error",
          })
          .goAway(5000);
      }
      this.$store.commit("set", false);
    },
  },
  beforeMount() {
    let params = this.$route.params.id;
    this.transactionDetail =
      this.$auth.$storage.getLocalStorage("history_wallet")[params];
    if (Math.abs(this.transactionDetail.fee) < 1.0) {
      var e = parseInt(this.transactionDetail.fee.toString().split("e-")[1]);
      if (e) {
        this.transactionDetail.fee *= Math.pow(10, e - 1);
        this.transactionDetail.fee =
          "0." +
          new Array(e).join("0") +
          this.transactionDetail.fee.toString().substring(2);
      }
    } else {
      var e = parseInt(x.toString().split("+")[1]);
      if (e > 20) {
        e -= 20;
        this.transactionDetail.fee /= Math.pow(10, e);
        this.transactionDetail.fee += new Array(e + 1).join("0");
      }
    }
    return this.transactionDetail.fee;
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

.m-header {
  height: 60px;
  width: 100%;

  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #27303f;
  padding: 0 20px;

  border-bottom: 0.5px solid #5b6068;
}

.m-header section {
  width: 24px;
}

.m-header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}

.m-summary {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 10px;
}

.m-summary img {
  width: 48px;
  height: 48px;

  object-fit: cover;
  object-position: center;

  border-radius: 50%;
  margin: 0 auto;
}

.m-summary p {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  text-align: center;
}

.m-summary h3 {
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  /* identical to box height, or 24px */

  display: flex;
  align-items: center;
  text-align: center;
  letter-spacing: 0.003em;

  color: #ffffff;
}

.m-details {
  margin-top: 40px;

  padding: 0 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.m-detail {
  display: flex;
  justify-content: space-between;

  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.m-detail p:last-child {
  max-width: 200px;
  word-wrap: break-word;
  color: #fff;
}

.m-divider {
  border-bottom: 0.5px solid #5b6068;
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

.m-bottom-resend {
  background: #323a49;
  height: 150px;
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

.m-bottom-resend > div {
  width: 100%;
  height: 50px;

  display: flex;
  justify-content: center;
  align-items: center;

  gap: 4px;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;

  font-weight: 600;
}

.m-bottom > div > img {
  width: 24px;
  height: 24px;
}

.m-bottom-resend > div > img {
  width: 24px;
  height: 24px;
}

.m-badge-waiting {
  background: #d6e1f9;
  border-radius: 4px;
  padding: 10px;
  color: #3267e3 !important;
}

.m-badge-success {
  background: #e6f8e5;
  border-radius: 4px;
  padding: 10px;
  color: #04b200 !important;
}

.m-badge-failed {
  background: #ffe4e4;
  border-radius: 4px;
  padding: 10px;
  color: #ff0f00 !important;
}

.body-detail-transaksi {
  min-height: 100vh;
}

button {
  width: 100%;
  height: 50px;
  background: none;
  border: 1px solid #a692ed;
  box-sizing: border-box;
  filter: drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.1));
  border-radius: 8px;
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
  padding: 7px;
  margin: 0 10px 10px 0;
  font-size: 16px;
}

button:active {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .container,
  .m-bottom,
  .m-bottom-resend {
    width: 100%;
  }
}
</style>
