<i18n>
{
  "en": {
    "Daftar Transaksi": "Transaction History",
    "Terima": "Receive",
    "Kirim": "Send",
    "Coba Lagi": "Try Again",
    "Gagal Memuat Data": "Failed to Retrieve History",
    "Refresh halaman untuk menampilkan data": "Try to refresh the page to retrieve the history",
    "Refresh Halaman": "Refresh Page",
    "Gagal": "Failed"
  },
  "id": {
    "Daftar Transaksi": "Daftar Transaksi",
    "Terima": "Terima",
    "Kirim": "Kirim",
    "Coba Lagi": "Coba Lagi",
    "Gagal Memuat Data": "Gagal Memuat Data",
    "Refresh halaman untuk menampilkan data": "Refresh halaman untuk menampilkan data",
    "Refresh Halaman": "Refresh Halaman",
    "Gagal": "Gagal"
  }
}
</i18n>

<template>
  <div class="layout">
    <div v-if="loadData" class="container">
      <div class="m-header">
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
        <h1>{{ $t("Daftar Transaksi") }}</h1>
      </div>

      <!-- <div class="m-filter">
        <div
          class="m-filter-item"
          @click="switchTab('all')"
          :style="filterData == 'all' ? activeStyle : {}"
        >
          <p>Semua</p>
        </div>
        <div
          class="m-filter-item"
          @click="switchTab('send')"
          :style="filterData == 'send' ? activeStyle : {}"
        >
          <p>Kirim</p>
        </div>
        <div
          class="m-filter-item"
          @click="switchTab('receive')"
          :style="filterData == 'receive' ? activeStyle : {}"
        >
          <p>Terima</p>
        </div>
      </div> -->

      <div class="m-card-list">
        <!-- <section style="margin-bottom: -20px" class="m-divider" /> -->

        <div class="m-card" v-if="BEP20 != 0 && !$auth.user.is_lord">
          <div class="m-card-top" style="justify-content: flex-end">
            <p class="m-card-top-right-success">On Process</p>
          </div>
          <div class="m-card-bottom">
            <p class="m-card-bottom-left">{{ $t("Terima") }}</p>
            <p class="m-card-bottom-right">
              {{ BEP20 + " KUNCI" }}
            </p>
          </div>
          <section class="m-divider" />
        </div>

        <div
          :class="`m-card${!history.on_blockchain ? '-resend' : ''}`"
          @click="
            history.on_blockchain
              ? $router.push(
                  localeLocation({ path: `/wallet/history/${index}` })
                )
              : ''
          "
          v-for="(history, index) in resultsData"
          :key="index"
        >
          <div
            class="m-card-top"
            @click="
              !history.on_blockchain
                ? $router.push(
                    localeLocation({ path: `/wallet/history/${index}` })
                  )
                : ''
            "
          >
            <p class="m-card-top-left">
              {{ getFormattedDateWallet(history.created_at) }}
            </p>
            <p class="m-card-top-right-failed" v-if="!history.on_blockchain">
              {{ $t("Gagal") }}
            </p>
            <p class="m-card-top-right-success" v-else>Complete</p>
          </div>
          <div
            class="m-card-bottom"
            @click="
              !history.on_blockchain
                ? $router.push(
                    localeLocation({ path: `/wallet/history/${index}` })
                  )
                : ''
            "
          >
            <p class="m-card-bottom-left" v-if="history.amount < 0">
              {{ $t("Kirim") }}
            </p>
            <p class="m-card-bottom-left" v-else>{{ $t("Terima") }}</p>
            <p class="m-card-bottom-right">{{ history.amount }}</p>
          </div>
          <section>
            <button v-if="!history.on_blockchain" @click="() => resend(index)">
              {{ $t("Coba Lagi") }}
            </button>
          </section>

          <section class="m-divider" />
        </div>
      </div>

      <section class="pagination-wrapper" v-if="all.results.length !== 0">
        <section class="pagination">
          <!-- <p class="pagination-p">Halaman:</p> -->
          <section class="navigation">
            <section
              @click="prevPage"
              :class="`navigation-item-${all.previous ? 'normal' : 'passive'}`"
            >
              <img src="/icon/pagination/left.svg" alt="Previous" />
            </section>

            <Fragment v-if="all.total_pages < 6">
              <section
                :class="`navigation-item-${
                  all.current_page === pageNumber ? 'active' : 'normal'
                }`"
                v-for="pageNumber in all.pages"
                :key="pageNumber"
                @click="() => movePage(pageNumber)"
              >
                <p>
                  {{ pageNumber }}
                </p>
              </section>
            </Fragment>

            <Fragment v-else>
              <section
                @click="firstPage"
                :class="`navigation-item-${
                  all.current_page === 1 ? 'active' : 'normal'
                }`"
              >
                <p>1</p>
              </section>

              <section
                class="navigation-item-normal"
                v-if="
                  all.current_page !== 1 &&
                  all.current_page !== all.total_pages &&
                  all.current_page - 1 !== 1
                "
              >
                <p>...</p>
              </section>

              <section
                :class="`navigation-item-${
                  all.current_page === 1 || all.current_page === all.total_pages
                    ? 'normal'
                    : 'active'
                }`"
              >
                <p>
                  {{
                    all.current_page === 1 ||
                    all.current_page === all.total_pages
                      ? "..."
                      : all.current_page
                  }}
                </p>
              </section>

              <section
                class="navigation-item-normal"
                v-if="
                  all.current_page !== 1 &&
                  all.current_page !== all.total_pages &&
                  all.current_page + 1 !== all.total_pages
                "
              >
                <p>...</p>
              </section>

              <section
                :class="`navigation-item-${
                  all.current_page === all.total_pages ? 'active' : 'normal'
                }`"
                @click="lastPage"
              >
                <p>{{ all.total_pages }}</p>
              </section>
            </Fragment>

            <section
              :class="`navigation-item-${all.next ? 'normal' : 'passive'}`"
              @click="nextPage"
            >
              <img src="/icon/pagination/right.svg" alt="Next" />
            </section>
          </section>
        </section>
      </section>
    </div>
    <div v-else class="container-cannot-load">
      <div class="m-header">
        <img
          src="/icon/m-arrow-left.svg"
          alt="Back"
          @click="$router.push({ path: '/dashboard' })"
        />
        <h1>{{ $t("Daftar Transaksi") }}</h1>
      </div>
      <div class="content-error">
        <img src="/illustration/500.png" alt="Page Cannot Load" />
        <h1>{{ $t("Gagal Memuat Data") }} Failed to Retrieve History</h1>
        <p>{{ $t("Refresh halaman untuk menampilkan data") }}</p>

        <button class="button-cannot-load" @click="onRefresh">
          {{ $t("Refresh Halaman") }}
        </button>
      </div>
    </div>
    <SpinnerWallet v-if="isLoading" />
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
import { Fragment } from "vue-fragment";
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
export default {
  middleware: "auth",
  head() {
    return {
      title: "Daftar Transaksi | Community",
    };
  },
  data: () => ({
    BEP20: 0,
    activeStyle: {
      fontWeight: 600,
      color: "#3A3A3A",
      background: "#FFFFFF",
      opacity: 1,
      padding: "10px 20px",
    },
    filterData: "all",
    all: {
      base_link: "",
      count: 1,
      current_page: 1,
      end_index: 10,
      next: "",
      pages: [1],
      previous: null,
      results: [],
      start_index: 1,
      total_pages: 1,
    },
    resultsData: [],
    loadData: Boolean,
  }),
  components: {
    SpinnerWallet,
    Fragment,
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  methods: {
    switchTab(event) {
      // console.log(event);
      this.filterData = event;
      if (event == "send") {
        this.resultsData = this.all.results.filter((item) => item.amount < 0);
        this.$auth.$storage.setLocalStorage("history_wallet", this.resultsData);
      } else if (event == "receive") {
        this.resultsData = this.all.results.filter((item) => item.amount > 0);
        this.$auth.$storage.setLocalStorage("history_wallet", this.resultsData);
      } else {
        this.resultsData = this.all.results;
        this.$auth.$storage.setLocalStorage("history_wallet", this.resultsData);
      }
    },
    getFormattedDateWallet,
    getDate,
    getFullYear,
    getMonthName2,
    getHours,
    getMinutes,
    async movePage(pageNumber) {
      this.$store.commit("set", true);
      try {
        let link = this.all.base_link + pageNumber;
        // if (this.all.base_link.substring(0, 5) === "https") {
        //   link = "http" + this.all.base_link.substring(5);
        // }

        const response = await this.$axios.get(link);
        this.all = response.data;
        this.loadData = true;
        if (this.filterData == "send") {
          this.resultsData = this.all.results.filter((item) => item.amount < 0);
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        } else if (this.filterData == "receive") {
          this.resultsData = this.all.results.filter((item) => item.amount > 0);
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        } else {
          this.resultsData = response.data.results;
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        }
      } catch (error) {
        this.loadData = false;
        // this.$toasted
        //   .show("Gagal mendapatkan riwayat pembayaran", {
        //     className: "toast-error",
        //   })
        //   .goAway(5000);
      }
      this.$store.commit("set", false);
    },

    // Halaman pertama
    async firstPage() {
      this.$store.commit("set", true);
      try {
        let link = this.all.base_link + "1";
        // if (this.all.base_link.substring(0, 5) === "https") {
        //   link = "http" + this.all.base_link.substring(5);
        // }

        const response = await this.$axios.get(link);
        this.all = response.data;
        this.loadData = true;
        if (this.filterData == "send") {
          this.resultsData = this.all.results.filter((item) => item.amount < 0);
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        } else if (this.filterData == "receive") {
          this.resultsData = this.all.results.filter((item) => item.amount > 0);
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        } else {
          this.resultsData = response.data.results;
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        }
      } catch (error) {
        this.loadData = false;
        // this.$toasted
        //   .show("Gagal mendapatkan riwayat pembayaran", {
        //     className: "toast-error",
        //   })
        //   .goAway(5000);
      }
      this.$store.commit("set", false);
    },

    // Halaman terakhir
    async lastPage() {
      this.$store.commit("set", true);
      try {
        let link = this.all.base_link + this.all.total_pages;
        // if (this.all.base_link.substring(0, 5) === "https") {
        //   link = "http" + this.all.base_link.substring(5);
        // }

        const response = await this.$axios.get(link);
        this.all = response.data;
        this.loadData = true;
        if (this.filterData == "send") {
          this.resultsData = this.all.results.filter((item) => item.amount < 0);
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        } else if (this.filterData == "receive") {
          this.resultsData = this.all.results.filter((item) => item.amount > 0);
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        } else {
          this.resultsData = response.data.results;
          this.$auth.$storage.setLocalStorage(
            "history_wallet",
            this.resultsData
          );
        }
      } catch (error) {
        this.loadData = false;
        // this.$toasted
        //   .show("Gagal mendapatkan riwayat pembayaran", {
        //     className: "toast-error",
        //   })
        //   .goAway(5000);
      }
      this.$store.commit("set", false);
    },

    // Halaman sebelumnya
    async prevPage() {
      this.$store.commit("set", true);

      if (this.all.previous) {
        try {
          let link = this.all.previous;
          // if (this.all.previous.substring(0, 5) === "https") {
          //   link = "http" + this.all.previous.substring(5);
          // }
          const response = await this.$axios.get(link);
          this.all = response.data;
          this.loadData = true;
          if (this.filterData == "send") {
            this.resultsData = this.all.results.filter(
              (item) => item.amount < 0
            );
            this.$auth.$storage.setLocalStorage(
              "history_wallet",
              this.resultsData
            );
          } else if (this.filterData == "receive") {
            this.resultsData = this.all.results.filter(
              (item) => item.amount > 0
            );
            this.$auth.$storage.setLocalStorage(
              "history_wallet",
              this.resultsData
            );
          } else {
            this.resultsData = response.data.results;
            this.$auth.$storage.setLocalStorage(
              "history_wallet",
              this.resultsData
            );
          }
        } catch (error) {
          this.loadData = false;
          // this.$toasted
          //   .show("Gagal mendapatkan riwayat pembayaran", {
          //     className: "toast-error",
          //   })
          //   .goAway(5000);
        }
      }
      this.$store.commit("set", false);
    },
    // Halaman selanjutnya
    async nextPage() {
      this.$store.commit("set", true);

      if (this.all.next) {
        try {
          let link = this.all.next;
          // if (this.all.next.substring(0, 5) === "https") {
          //   link = "http" + this.all.next.substring(5);
          // }
          const response = await this.$axios.get(link);
          this.all = response.data;
          this.loadData = true;
          if (this.filterData == "send") {
            this.resultsData = this.all.results.filter(
              (item) => item.amount < 0
            );
            this.$auth.$storage.setLocalStorage(
              "history_wallet",
              this.resultsData
            );
          } else if (this.filterData == "receive") {
            this.resultsData = this.all.results.filter(
              (item) => item.amount > 0
            );
            this.$auth.$storage.setLocalStorage(
              "history_wallet",
              this.resultsData
            );
          } else {
            this.resultsData = response.data.results;
            this.$auth.$storage.setLocalStorage(
              "history_wallet",
              this.resultsData
            );
          }
        } catch (error) {
          this.loadData = false;
          // this.$toasted
          //   .show("Gagal mendapatkan riwayat pembayaran", {
          //     className: "toast-error",
          //   })
          //   .goAway(5000);
        }
      }
      this.$store.commit("set", false);
    },
    onRefresh() {
      location.reload();
    },
    async resend(param) {
      this.$store.commit("set", true);
      try {
        const response = await this.$axios.post("/wallet/redo-withdrawal", {
          mutation_id: this.resultsData[param].id,
        });
        window.location.reload();
        // console.log("data", response);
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
    this.$store.commit("set", true);

    const fetchData = async () => {
      try {
        const response = await this.$axios.get("/wallet/mutation?");
        this.all = response.data;
        this.resultsData = response.data.results;
        this.loadData = true;
        this.$auth.$storage.setLocalStorage("history_wallet", this.resultsData);
        this.BEP20 = this.$auth.user.addresses
          .filter((item) => item.wallet_type === "BEP20")[0]
          .actual_balance.toLocaleString("id-ID", {
            maximumFractionDigits: 6,
          });
        console.log("data", this.BEP20);
      } catch (error) {
        // console.log(error.response);
        if (error.response.status === 500) {
          this.$router.push({
            path:
              "/error?path=" +
              Buffer.from(window.location.href).toString("base64"),
          });
          return;
        } else {
          this.loadData = false;
          // this.$toasted
          //   .show("Data gagal dimuat, coba lagi", {
          //     className: "toast-error",
          //   })
          //   .goAway(5000);
        }
      }
    };

    fetchData();

    this.$store.commit("set", false);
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
  background: #27303f;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 20px;

  border-bottom: 0.5px solid #5b6068;
}

.m-header img {
  cursor: pointer;
}

.m-header img:hover {
  opacity: 0.7;
}

.m-header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  margin-right: auto;
  margin-left: auto;
}

.m-filter {
  width: 100%;
  padding: 0 20px;

  margin: 30px 0;

  display: flex;
  gap: 15px;
}

.m-filter-item,
.m-filter-item-active {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;

  padding: 5px 10px;
  border-radius: 20px;
}

.m-filter-item {
  color: #ffffff;
  border: 1px solid #777777;
  padding: 10px 20px;
  background: #27303f;
  cursor: pointer;
}

.m-filter-item:hover {
  opacity: 0.7;
}

.m-filter-item p {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
}

.m-filter-item-active {
  color: #ffffff;
  border: 1px solid #ffffff;
}

.m-card-list {
  padding: 0 20px;
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.m-card {
  width: 100%;
  height: 50px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 10px;
}

.m-card-resend {
  width: 100%;
  height: 102px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 10px;
}

.m-card-top,
.m-card-bottom {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

/* .m-card-top {
  padding-bottom: 10px;
}

.m-card-bottom {
  padding-bottom: 14px;
} */

.m-card-top p {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.m-card-top .m-card-top-right-process {
  padding: 4px 8px;
  background: #d6e1f9;
  color: #3267e3;
  border-radius: 4px;
}

.m-card-top .m-card-top-right-failed {
  padding: 4px 8px;
  background: #ffe4e4;
  color: #dd453c;
  border-radius: 4px;
}

.m-card-top .m-card-top-right-success {
  padding: 4px 8px;
  background: #e6f8e5;
  color: #04b200;
  border-radius: 4px;
}

.m-card-top-left {
  color: #858585;
}

.m-card-bottom p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
}

.m-card-bottom-left {
  font-weight: 600;
}

.m-card-bottom-right {
  font-weight: 500;
}

.m-divider {
  border-bottom: 0.5px solid #5b6068;
}

.m-card-resend > .m-divider {
  border-bottom: 0.5px solid #5b6068;
  margin-top: 15px;
}

/* Pagination */
.pagination-wrapper {
  position: relative;
  display: flex;
  margin-top: 40px;
  padding-bottom: 40px;
  justify-content: center;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 20px;
}

.navigation {
  display: flex;
  align-items: center;
  gap: 8px;
}

.navigation-item-passive,
.navigation-item-active,
.navigation-item-normal {
  cursor: pointer;
  border-radius: 4px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.navigation-item-passive {
  background: #858585;
  color: #3a3a3a;
}

.navigation-item-active {
  color: #fff;
  background: rgba(148, 124, 233, 0.4);
  border: 1px solid #947ce9;
}

.navigation-item-normal {
  background: #bbbbbb;
  color: #3a3a3a;
  border: 1px solid #eeeeee;
}

.navigation-item-normal:hover {
  opacity: 0.7;
}

/* cannot load data */
.container-cannot-load {
  position: relative;
  width: 480px;
  min-height: 100vh;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.content-error {
  margin-top: 75px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
}

.content-error img {
  width: 180px;
  height: 180px;
  margin-bottom: 30px;
}

.content-error h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #ffffff;

  margin-bottom: 10px;
}

.content-error p {
  font-size: 14px;
  line-height: 140%;
  /* or 20px */

  text-align: center;
  letter-spacing: 0.003em;

  /* Grayscale/5O */

  color: #cecece;
}

.button-cannot-load {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);

  border-radius: 8px;
  cursor: pointer;
  border: none;

  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  height: 48px;

  margin-top: 40px;
  width: 400px;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

button {
  width: 100%;
  height: 40px;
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
}

button:active {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }

  .container-cannot-load {
    width: 100%;
  }

  .button-cannot-load {
    width: 85%;
  }
}
</style>
