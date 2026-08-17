<i18n>
{
  "en": {
    "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi.": "Your KUNCI amount will appear after the account has been successfully verified.",
    "Riwayat Pembayaran": "Payment History",
    "Halaman:": "Pages:",
    "Gagal mendapatkan riwayat pembayaran.": "Failed to retrieve payment history.",
    "Belum Ada Transaksi": "It’s Still Empty",
    "Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!":"Aww, its seems you still not find your favorite content yet. Let’s get one!",
    "Jelajahi Konten":"Explore Content",
    "Belum Ada Transaksi":"It’s Still Empty"
  },
  "id": {
    "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi.": "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi.",
    "Riwayat Pembayaran": "Riwayat Pembayaran",
    "Halaman:": "Halaman:",
    "Gagal mendapatkan riwayat pembayaran.": "Gagal mendapatkan riwayat pembayaran.",
    "Belum Ada Transaksi": "Belum Ada Transaksi",
    "Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!":"Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!",
    "Jelajahi Konten":"Jelajahi Konten",
    "Belum Ada Transaksi":"Belum Ada Transaksi"
  }
}
</i18n>

<template>
  <div class="container-riwayat-pembayaran flex relative">
    <MobileHeader
      title="Riwayat Pembayaran"
      :onBack="() => $router.push({ path: '/dashboard' })"
    />
    <Navbar />
    <ListingBanner />
    <div class="container-riwayat-pembayaran-content flex">
      <Sidebar />
      <!-- <section
        class="m-note-verified w-full d-hidden"
        v-if="all.results.length && $auth.user.status_kyc !== 'Verified'"
      >
        <p>
          {{
            $t(
              "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi."
            )
          }}
        </p>
      </section> -->
      <section class="content-wrapper flex">
        <section class="content flex">
          <h1 class="m-hidden">{{ $t("Riwayat Pembayaran") }}</h1>
          <span class="divider-1 m-hidden" />
          <!-- <section
            class="note-verified flex w-full m-hidden"
            v-if="all.results.length && $auth.user.status_kyc !== 'Verified'"
          >
            <p>
              {{
                $t(
                  "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi."
                )
              }}
            </p>
          </section> -->
          <Card
            v-for="(item, index) in all.results"
            :key="index"
            :item="item"
            :setSelectedItem="setSelectedItem"
            :setModalShow="setModalShow"
            :lengthData="all.results.length"
            :indexData="index"
          />
          <section v-if="!all.results.length" class="empty-state-container">
            <nuxt-img
              src="/illustration/history-payment-empty.png"
              alt="HistoryPayment"
            />
            <section class="empty-state-desc">
              <section class="empty-state-body">
                <h3>{{ $t("Belum Ada Transaksi") }}</h3>
                <p class="desc">
                  {{
                    $t(
                      "Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!"
                    )
                  }}
                </p>
              </section>
              <button
                type="button"
                class="button"
                @click="$router.push(localeLocation({ path: '/' }))"
              >
                {{ $t("Jelajahi Konten") }}
              </button>
            </section>
          </section>
        </section>
        <section
          class="pagination-wrapper flex relative"
          v-if="all.results.length !== 0"
        >
          <section class="pagination flex">
            <p class="m-hidden">{{ $t("Pages:") }}</p>
            <section class="navigation flex">
              <section
                @click="prevPage"
                :class="`navigation-item-${
                  all.previous ? 'normal' : 'passive'
                }`"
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
                    all.current_page === 1 ||
                    all.current_page === all.total_pages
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
      </section>
    </div>
    <RincianPembayaranModal
      :isShow.sync="isShowModal"
      :onHide="() => setModalShow(false)"
      :item="selectedItem"
    />
    <Spinner v-if="isLoading" />
  </div>
</template>
<script>
import { Fragment } from "vue-fragment";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Spinner from "@/components/Spinner";
import MobileHeader from "@/components/MobileHeader";
import Card from "@/components/RiwayatPembayaran/Card";
import ListingBanner from "@/components/Dashboard/ListingBanner";
import RincianPembayaranModal from "@/components/RiwayatPembayaran/RincianPembayaranModal";
import axios from "axios";

export default {
  middleware: "auth",
  components: {
    Card,
    Navbar,
    Sidebar,
    Spinner,
    Fragment,
    MobileHeader,
    ListingBanner,
    RincianPembayaranModal,
  },
  head() {
    return {
      title: "Riwayat Pembayaran | Community",
    };
  },
  watch: {
    all() {
      this.all.results = this.configureResults(this.all.results);
    },
  },
  data: () => ({
    isLoading: false,
    isShowModal: false,
    selectedItem: {
      user_id: "",
      order_id: "",
      subtotal: "",
      kunci_total: 0,
      fee: "",
      total: "",
      payment_ref: null,
      ticket_code: "",
      status: "",
      url_redirect: {
        detail: "",
      },
      cart: {
        created_at: "",
        cart_items: [
          {
            item: {
              product_type: "",
              product_data: {
                event: {
                  home_banner_image_path: "",
                  event_name: "",
                  end_event_date: "",
                  event_category: {
                    color: "",
                    name: "",
                    status: "",
                    type: "",
                  },
                  event_date: "",
                  event_description: "",
                  event_name: "",
                  event_type_attend: "",
                  ticket_event: [
                    {
                      display_type: "",
                      end_display_time: "",
                      event: 0,
                      id: 0,
                      product: 0,
                      start_display_time: "",
                      ticket_price: "",
                      ticket_quota_number: 0,
                      ticket_variant: {
                        color: "",
                        description: "",
                        status: false,
                        variant_name: "",
                      },
                      updated_at: "",
                    },
                  ],
                },
                display_type: "",
                end_display_time: "",
                id: 0,
                product: 0,
                start_display_time: "",
                ticket_price: "",
                ticket_quota_number: 0,
                ticket_variant: {
                  color: "",
                  description: "",
                  status: false,
                  variant_name: "",
                },
                update_at: "",
              },
            },
          },
        ],
      },
    },
    histories: [],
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
  }),
  async fetch() {
    this.isLoading = true;
    try {
      const response = await this.$axios.get("/commerce/order");
      response.data.results = this.configureResults(response.data.results);
      this.all = response.data;
      if (this.$route.query.ticket_code) {
        this.selectedItem = this.all.results.find(
          (item) =>
            item.ticket_code === this.$route.query.ticket_code.toUpperCase()
        );
        this.isShowModal = true;
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        await axios.post(
          `${process.env.API_KUNCI_ID_URL}/user/auth/logout`,
          null,
          {
            headers: {
              Authorization: `KUNCI_ID${
                this.$auth.strategy.token.get().split("KRI")[1]
              }`,
            },
          }
        );
        await this.$auth.logout();
        this.$router.push(this.localePath({ path: "/" }));
        return;
      }

      this.$sentry.captureException(new Error(error));
      this.$toasted
        .show(this.$t("Gagal mendapatkan riwayat pembayaran."), {
          className: "toast-error",
        })
        .goAway(5000);
    }
    this.isLoading = false;
  },
  methods: {
    setSelectedItem: function (item) {
      this.selectedItem = item;
    },
    setModalShow: function (value) {
      this.isShowModal = value;
    },
    configureResults(results) {
      return results.map((item) => {
        let kunci_total = 0;
        item.cart.cart_items.map((item2) => {
          kunci_total += parseFloat(item2.item.kunci_value);
        });
        return { ...item, kunci_total };
      });
    },
    async movePage(pageNumber) {
      this.isLoading = true;
      try {
        let link = this.all.base_link + pageNumber;
        if (this.all.base_link.substring(0, 5) === "http:") {
          link = "https" + this.all.base_link.substring(4) + pageNumber;
        }
        const response = await this.$axios.get(link);
        this.all = response.data;
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        this.$toasted
          .show(this.$t("Gagal mendapatkan riwayat pembayaran."), {
            className: "toast-error",
          })
          .goAway(5000);
      }
      this.isLoading = false;
    },
    // Halaman pertama
    async firstPage() {
      this.isLoading = true;
      try {
        let link = this.all.base_link + "1";
        if (this.all.base_link.substring(0, 5) === "http:") {
          link = "https" + this.all.base_link.substring(4) + "1";
        }
        const response = await this.$axios.get(link);
        this.all = response.data;
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        this.$toasted
          .show(this.$t("Gagal mendapatkan riwayat pembayaran."), {
            className: "toast-error",
          })
          .goAway(5000);
      }
      this.isLoading = false;
    },
    // Halaman terakhir
    async lastPage() {
      this.isLoading = true;
      try {
        let link = this.all.base_link + this.all.total_pages;

        if (this.all.base_link.substring(0, 5) === "http:") {
          link =
            "https" + this.all.base_link.substring(4) + this.all.total_pages;
        }
        const response = await this.$axios.get(link);
        this.all = response.data;
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        this.$toasted
          .show(this.$t("Gagal mendapatkan riwayat pembayaran."), {
            className: "toast-error",
          })
          .goAway(5000);
      }
      this.isLoading = false;
    },
    // Halaman sebelumnya
    async prevPage() {
      this.isLoading = true;
      if (this.all.previous) {
        try {
          let link = this.all.previous;
          if (this.all.previous.substring(0, 5) === "http:") {
            link = "https" + this.all.previous.substring(4);
          }
          const response = await this.$axios.get(link);
          this.all = response.data;
        } catch (error) {
          this.$sentry.captureException(new Error(error));
          this.$toasted
            .show(this.$t("Gagal mendapatkan riwayat pembayaran."), {
              className: "toast-error",
            })
            .goAway(5000);
        }
      }
      this.isLoading = false;
    },
    // Halaman selanjutnya
    async nextPage() {
      this.isLoading = true;
      if (this.all.next) {
        try {
          let link = this.all.next;
          if (this.all.next.substring(0, 5) === "http:") {
            link = "https" + this.all.next.substring(4);
          }
          const response = await this.$axios.get(link);
          this.all = response.data;
        } catch (error) {
          this.$sentry.captureException(new Error(error));
          this.$toasted
            .show(this.$t("Gagal mendapatkan riwayat pembayaran."), {
              className: "toast-error",
            })
            .goAway(5000);
        }
      }
      this.isLoading = false;
    },
  },
};
</script>
<style scoped>
.desc {
  color: #cecece;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}
.container-riwayat-pembayaran {
  background: var(--bg-artboard);
  min-height: 100vh;
  margin: 0 auto;
  color: var(--grayscale-10);
  font-family: "Poppins", sans-serif;
  flex-direction: column;
  gap: 40px;
  overflow: hidden;
}

.container-riwayat-pembayaran-content {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  overflow-x: hidden;
  gap: 40px;
}
.content-wrapper {
  flex-grow: 1;
  flex-direction: column;
  gap: 40px;
}
.content {
  flex-grow: 1;
  background: #27303f;
  border-radius: 20px;
  padding: 20px;
  flex-direction: column;
  gap: 20px;
}
.content h1 {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: var(--grayscale-10);
}

.pagination-wrapper {
  margin-top: 40px;
  margin-bottom: 60px;
  justify-content: flex-end;
}
.pagination {
  align-items: center;
  gap: 20px;
}
.navigation {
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
  color: var(--grayscale-100);
}
.navigation-item-active {
  color: var(--grayscale-10);
  background: rgba(148, 124, 233, 0.4);
  border: 1px solid var(--text-link);
}
.navigation-item-normal {
  background: #bbbbbb;
  color: var(--grayscale-100);
  border: 1px solid #eeeeee;
}
.navigation-item-normal:hover {
  opacity: 0.7;
}
.note-verified {
  background: url("@/static/icon/dashboard/blue-info.png");
  background-color: #d6e1f9;
  color: #2a56bd;
  height: 32px;
  background-repeat: no-repeat;
  background-position: left;
  align-items: center;
  border-radius: 5px;
  font-size: 12px;
  padding-left: 29px;
}
.empty-state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-top: 30px;
  gap: 20px;
}
.empty-state-container > img {
  width: 200px;
  height: 200px;
}
.empty-state-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.empty-state-body > h3 {
  font-size: 16px;
  font-weight: 600;
  line-height: 150%;
}

.empty-state-body > p {
  font-size: 12px;
  font-weight: 400;
  line-height: 150%;
}
.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  max-width: 320px;
  padding: 7px 16px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;

  font-size: 12px;
  line-height: 150%;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  max-height: 32px;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

.button:disabled {
  opacity: 0.5;
}
.empty-state-desc {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 300px;
  gap: 20px;
}

@media only screen and (max-width: 640px) {
  /* .button {
    border-radius: 12px;
  } */
  .container-riwayat-pembayaran {
    background: var(--bg-artboard);
    gap: 0;
  }

  .content-wrapper {
    padding: 0 25px;
    margin-top: 20px;
  }
  .content {
    padding: 0;
    background: none;
    box-shadow: none;
    backdrop-filter: none;
  }
  .container-riwayat-pembayaran-content {
    width: 100vw;
    min-height: 100vh;
    margin: 0;
    display: block;
    padding: 0;
  }
  .m-cards-history {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  .m-card-history {
    background: var(--bg-container);
    border: 1px solid #666666;
    box-sizing: border-box;
    border-radius: 16px;
    padding: 16px;
    display: flex;
    gap: 16px;
  }
  .m-card-history .thumbnail {
    width: 64px;
    height: 64px;
    object-fit: cover;
    object-position: center;
    border-radius: 4px;
  }
  .m-card-history .right-history {
    flex-grow: 1;
    flex-direction: column;
  }
  .m-card-history .right-history .time-history,
  .m-card-history .right-history .bottom-history .event-organizer-history p {
    font-size: 14px;
    line-height: 150%;
    letter-spacing: -0.02em;
    color: #a3a8b3;
  }
  .m-card-history .right-history .title-history {
    font-weight: 600;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: -0.02em;
    color: #f2f2f2;
    max-height: 42px;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .m-card-history .right-history .bottom-history {
    margin-top: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .pagination-wrapper {
    justify-content: center;
    margin-top: 0;
    margin-bottom: 40px;
  }
  .m-note-verified {
    background-color: #d6e1f9;
    color: #2a56bd;
    height: 54px;
    display: flex;
    align-items: center;
    font-size: 12px;
    padding: 0 29px;
  }
}
</style>
