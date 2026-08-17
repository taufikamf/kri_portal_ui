<i18n>
{
  "en": {
    "Saldo kini tergabung":"Presale Balance now merged with Your Wallet balance. Staking feature will utilize Your Wallet balance.",
    "Info Akun": "Account Info",
    "Nama Lengkap": "Name",
    "Ubah": "Change",
    "Upload foto": "Upload photo",
    "No. Hp": "Mobile Number",
    "Nomor KTP": "ID Number",
    "Foto KTP": "ID Card Photo",
    "Foto Selfie+KTP": "Selfie with ID Card",
    "File JPG/PNG maks. 5MB": "File JPG/PNG max 5MB",
    "Simpan": "Save",
    "Ukuran file terlalu besar, coba dengan file lain.": "File size is too big! Try use another file.",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Nama lengkap harus diisi.": "Please make sure to enter Full name.",
    "Nomor hp harus diisi.": "Please make sure to enter Mobile Number.",
    "Silahkan isi nomor KTP terlebih dahulu.": "Please make sure to enter your ID Number.",
    "Silahkan masukkan foto KTP terlebih dahulu.": "Please make sure to put your Photo of your ID card.",
    "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu.": "Please make sure to put your Selfie with ID card.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Nomor hp dan Nama lengkap harus diisi.": "Please make sure to enter your Mobile Number and Fullname.",
    "Riwayat Pembayaran": "Payment History",
    "Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!":"Aww, its seems you still not find your favorite content yet. Let’s get one!",
    "Jelajahi Konten":"Explore Content",
    "Belum Ada Transaksi":"It’s Still Empty"

  },
  "id": {
    "Saldo kini tergabung":"Saldo Presale Balance kini tergabung dengan saldo KRI Wallet. Fitur staking akan menggunakan saldo KRI Wallet.",
    "Info Akun": "Info Akun",
    "Nama Lengkap": "Nama Lengkap",
    "Ubah": "Ubah",
    "Upload foto": "Upload foto",
    "No. Hp": "No. Hp",
    "Nomor KTP": "Nomor KTP",
    "Foto KTP": "Foto KTP",
    "Foto Selfie+KTP": "Foto Selfie+KTP",
    "File JPG/PNG maks. 5MB": "File JPG/PNG maks. 5MB",
    "Simpan": "Simpan",
    "Ukuran file terlalu besar, coba dengan file lain.": "Ukuran file terlalu besar, coba dengan file lain.",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Nama lengkap harus diisi.": "Nama lengkap harus diisi.",
    "Nomor hp harus diisi.": "Nomor hp harus diisi.",
    "Silahkan isi nomor KTP terlebih dahulu.": "Silahkan isi nomor KTP terlebih dahulu.",
    "Silahkan masukkan foto KTP terlebih dahulu.": "Silahkan masukkan foto KTP terlebih dahulu.",
    "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu.": "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Nomor hp dan Nama lengkap harus diisi.": "Nomor hp dan Nama lengkap harus diisi.",
    "Riwayat Pembayaran": "Riwayat Pembayaran",
    "Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!":"Wah tampaknya kamu belum menemukan konten yang cocok nih. Cari yuk!",
    "Jelajahi Konten":"Jelajahi Konten",
    "Belum Ada Transaksi":"Belum Ada Transaksi"

  }
}
</i18n>

<template>
  <div class="container-riwayat-pembayaran flex relative">
    <MobileHeader
      title="Profile"
      :onBack="() => $router.push({ path: localePath('/') })"
    />
    <Navbar />

    <div class="container-riwayat-pembayaran-content flex">
      <Sidebar />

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

    <MobileProfile />
    <MobileMenu :modal="modal" />
    <LogoutModal :isShow="modal.logout" :onHide="onHideLogoutModalShow" />
    <NotVerifiedModal
      :isShow="notVerifiedModalShow"
      :onHide="onHideNotVerifiedModalShow"
    />
    <NotVerifiedModalStaking
      :isShow="modal.notVerifiedStakingModalShow"
      :onHide="
        () => {
          modal.notVerifiedStakingModalShow = false;
        }
      "
    />
    <Spacer />
    <MobileFooter />

    <RincianPembayaranModal
      :isShow.sync="isShowModal"
      :onHide="() => setModalShow(false)"
      :item="selectedItem"
    />
    <!-- <ClaimModal :isShow="true" /> -->
    <Spinner v-if="isLoading" />
  </div>
</template>

<script>
import Button from "@/components/Button";
import Spinner from "@/components/Spinner";
import Navbar from "@/components/Navbar";
import Wallet from "@/components/Wallet";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";
import LogoutModal from "@/components/InfoAkun/LogoutModal";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";
import PopupWalletCard from "@/components/InfoAkun/PopupWalletCard";
import NomorModal from "@/components/InfoAkun/NomorModal";
import NomorKtpModal from "@/components/InfoAkun/NomorKtpModal";
import NamaLengkapModal from "@/components/InfoAkun/NamaLengkapModal";
import UploadSuccessModal from "@/components/InfoAkun/UploadSuccessModal";
import MobileProfile from "@/components/Dashboard/MobileProfile";
import ListingBanner from "@/components/Dashboard/ListingBanner";
import MobileMenu from "@/components/Dashboard/MobileMenu";
// import ClaimModal from "@/components/Rewards/ClaimModal";
import MobileListingBanner from "@/components/Dashboard/MobileListingBanner";
import { Slider, SliderItem } from "vue-easy-slider";
import Card from "@/components/RiwayatPembayaran/Card";
import { Fragment } from "vue-fragment";
import RincianPembayaranModal from "@/components/RiwayatPembayaran/RincianPembayaranModal";
import axios from "axios";

export default {
  name: "DashboardPage",
  middleware: "auth",
  components: {
    Spinner,
    Button,
    Navbar,
    Wallet,
    Sidebar,
    MobileHeader,
    LogoutModal,
    MobileFooter,
    Spacer,
    NomorModal,
    NomorKtpModal,
    NamaLengkapModal,
    PopupWalletCard,
    UploadSuccessModal,
    SliderItem,
    Slider,
    MobileProfile,
    ListingBanner,
    MobileListingBanner,
    MobileMenu,
    // ClaimModal,
    Card,
    Fragment,
    RincianPembayaranModal,
  },
  mounted() {
    this.$store.commit("set", false);
  },
  head() {
    return {
      // script: [
      //   {
      //     id: "ze-snippet",
      //     src: "https://static.zdassets.com/ekr/snippet.js?key=3a68e339-e314-49f5-a53b-e3dcbb69bbdd",
      //   },
      // ],
      title: "Account Info | KunciID",
    };
  },
  data: function () {
    return {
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
      initialAkun: {
        namaLengkap: (this.$auth.user.first_name
          ? this.$auth.user.first_name + " " + this.$auth.user.last_name
          : ""
        ).trim(),
        email: this.$auth.user.email,
        username: this.$auth.user.username,
        nomorHp: this.$auth.user.phone_number ?? "",
        nomorKtp: "",
      },
      akun: {
        namaLengkap: (this.$auth.user.first_name
          ? this.$auth.user.first_name + " " + this.$auth.user.last_name
          : ""
        ).trim(),
        email: this.$auth.user.email,
        username: this.$auth.user.username,
        nomorHp: this.$auth.user.phone_number ?? "",
        nomorKtp: "",
      },

      // logoutModalShow: false,
      notVerifiedModalShow: false,
      modal: {
        notVerifiedStakingModalShow: false,
        logout: false,
      },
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
    };
  },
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
    onHideLogoutModalShow: function () {
      this.modal.logout = false;
    },
    onHideNotVerifiedModalShow: function () {
      this.notVerifiedModalShow = false;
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
  beforeMount() {
    switch (this.$route.query["redirect"]) {
      case "dashboard_rewards":
        this.$router.push(
          this.localePath({
            path: "/dashboard/claim-rewards",
            query: this.$route.query,
          })
        );
        return;
      default:
        break;
    }

    this.notVerifiedModalShow = this.$route.query["notverified"] ? true : false;
    this.$store.commit("set", true);
    const getKycData = async () => {
      try {
        const response = await this.$axios.get("/user/kyc");
        this.akun.nomorKtp = response.data.id_card;
        this.initialAkun.nomorKtp = response.data.id_card;

        this.pathKtp = response.data.ktp;
        this.pathSelfieKtp = response.data.selfie;
      } catch (error) {
        if (error.response.status === 404) {
        } else {
          this.$toasted
            .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
              className: "toast-error",
            })
            .goAway(5000);
        }
      }
    };

    this.$auth.$storage.setLocalStorage("forgot_password", {
      email: this.$auth.user.email,
    });

    getKycData();

    this.$store.commit("set", false);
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

.m-back {
  display: none;
}

.info-closed-presale {
  display: none !important;
}

@media only screen and (max-width: 640px) {
  .container-riwayat-pembayaran {
    background: #1a202c;
    gap: 0;
    background: #1a202c;
  }

  .container-riwayat-pembayaran-content {
    display: none;
  }
}

/* info akun */
.container-main-info-akun {
  background: #1a202c;
  min-height: 100vh;
  margin: 0 auto;

  color: #fff;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow: hidden;
}

.container-info-akun {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  overflow-x: hidden;
  display: flex;
  gap: 40px;
}

.info-akun-content {
  flex-grow: 1;
  background: #27303f;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-akun-content h1 {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.detail-section {
  display: flex;
  gap: 40px;
}

.avatar img {
  width: 120px;
  height: 120px;
  border-radius: 20px;
  object-fit: cover;
  object-position: center;
}

.avatar label {
  display: block;
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #947ce9;

  margin-top: 5px;
  cursor: pointer;
}
.preview-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 20px;
  object-fit: cover;
  object-position: center;
}

.preview-avatar label {
  display: block;
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #947ce9;

  margin-top: 5px;
  cursor: pointer;
}

.data-section {
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.data-wrapper {
  display: flex;
  align-items: center;
  gap: 40px;
}

.data-title {
  width: 120px;
  height: 12px;
  font-size: 14px;
  line-height: 100%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}

.data-value,
.data-value-link {
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.data-value-link {
  color: #947ce9;
  cursor: pointer;
}

.data-value-link:hover,
.avatar label:hover {
  opacity: 0.7;
}

.label-upload {
  width: 120px;
  height: 80px;
  border: 1px dashed white;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.label-upload p {
  font-size: 8px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.foto-preview {
  width: 120px;
  height: 80px;
  border-radius: 10px;
  object-fit: cover;
  object-position: center;
}

.foto-preview-clock {
  width: 24px;
  height: 24px;
  position: relative;
  top: 31px;
  left: -71px;
}

.data-ktp {
  display: flex;
  flex-direction: row;
}

.data-ktp p {
  font-weight: 500;
  font-size: 10px;
  color: #a692ed;
  padding-top: 34px;
}

.label-upload:hover {
  opacity: 0.7;
}

.button-wrapper {
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 0 20px 20px 0;

  flex-grow: 1;
}

.data-title-wrapper {
  height: 100%;
}

.m-content,
.upload-section input {
  display: none;
}

.wait-confirm {
  background: url("@/static/icon/dashboard/blue-info.png");
  background-color: #d6e1f9;
  color: #2a56bd;
}

.info-closed-presale {
  background: url("@/static/icon/dashboard/blue-info.png");
  background-color: #d6e1f9;
  color: #2a56bd;
}
.suspend {
  background: url("@/static/icon/dashboard/red-info.png");
  background-color: #ffe4e4;
  color: #940800;
}

.wait-confirm,
.suspend,
.info-closed-presale {
  height: 32px;
  width: 100%;
  background-repeat: no-repeat;
  background-position: left;
  display: flex;
  align-items: center;
  border-radius: 5px;
}

.wait-confirm p,
.suspend p,
.info-closed-presale p {
  font-size: 10px;
  line-height: 160%;
  padding-left: 10px;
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
  .container-main-info-akun {
    background: #1a202c;
    min-height: 100vh;
    margin: 0;
    gap: 0;
  }

  .container-info-akun {
    width: 100vw;
    margin: 0;
    gap: 0;
  }

  .info-akun-content {
    display: none;
  }

  .m-content {
    width: 100vw;
    min-height: 100vh;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .m-header {
    position: relative;
    height: calc(100vw * 0.424);
  }

  .navigation {
    display: flex;
    position: absolute;
    left: 25px;
    top: 25px;
    z-index: 99;
    width: calc(100vw - 50px);
    align-items: center;
    justify-content: space-between;
  }

  .navigation span {
    width: 40px;
    height: 40px;
  }

  .header-img,
  .header-bg {
    width: 100vw;
    height: calc(100vw * 0.424);
    display: block;
    position: absolute;
  }

  .m-form {
    width: 100vw;
    padding: 0 25px 25px 25px;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .m-input {
    position: relative;
  }

  .m-input label {
    display: block;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.3px;
    color: #bbbbbb;
  }

  .m-input input {
    width: 100%;
    height: 48px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid #bbbbbb;
    box-sizing: border-box;
    border-radius: 12px;
    font-size: 14px;
    outline: none;
    color: #fff;
    padding-left: 48px;
    padding-right: 24px;
    font-family: "Poppins", sans-serif;
  }

  .m-input input:read-only {
    border: none;
    color: #a1a1a1;
  }

  .input-icon {
    width: 20px;
    height: 20px;
    position: absolute;
    bottom: 15px;
    left: 15px;
  }

  .label-upload,
  .foto-preview {
    width: 100%;
    height: 149px;
    display: flex !important;
    justify-content: center;
    align-items: center;
  }

  .label-upload img {
    width: 75px;
    height: 75px;
  }

  .m-input-pass {
    position: relative;
  }

  .m-input-pass label {
    display: block;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.3px;
    color: #bbbbbb;
  }

  .m-input-pass input {
    width: 100%;
    height: 48px;
    background: rgba(255, 255, 255, 0.05);
    box-sizing: border-box;
    border-radius: 12px;
    font-size: 14px;
    outline: none;
    color: #fff;
    padding-left: 48px;
    padding-right: 24px;
  }

  .m-input-pass-field {
    position: relative;
  }

  .m-input-pass-type {
    width: 100%;
    border: none;
    border-radius: 100px;
    padding: 10px 100px 10px 20px;
    line-height: 1;
    box-sizing: border-box;
    outline: none;
  }

  .m-input-pass-btn {
    position: absolute;
    right: 10px;
    top: 15px;
    bottom: 3px;
    border: 0;
    color: #fff;
    outline: none;
    margin: 0;
    padding: 0 10px;
    border-radius: 100px;
    z-index: 2;
    font-weight: 500;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.03em;
    color: #ffffff;
    color: #947ce9;
    cursor: pointer;
  }

  .wait-confirm,
  .suspend,
  .info-closed-presale {
    height: auto;
    padding: 9.5px 16px;
    border-radius: 0;
  }

  .wait-confirm {
    background: #d6e1f9;
  }

  .info-closed-presale {
    background: #d6e1f9;
    display: flex !important;
  }
  .suspend {
    background: #ffe4e4;
  }

  .info-closed-presale img {
    width: 16px;
    margin-right: 6px;
  }

  .foto-preview-sec {
    position: relative;
  }

  .foto-preview-sec .foto-preview-clock {
    width: 24px;
    height: 24px;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
  .m-input p {
    font-weight: 500;
    font-size: 10px;
    color: #a692ed;
    margin-top: 10px;
  }
}

.divider {
  display: block;
  width: 100%;
  border: 0.4px solid #5b6068;
  opacity: 0.3;
  margin: 0 auto;
}

.button-save {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: 160px;
  height: 44px;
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

.button-save:hover:not([disabled]) {
  opacity: 0.7;
}

.button-save:disabled {
  opacity: 0.5;
}
</style>
