<i18n>
{
  "en": {
    "Berhasil disalin.": "Copied.",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Gagal mendapatkan daftar leaderboard.": "Failed to retrieve the leaderboard."
  },
  "id": {
    "Berhasil disalin.": "Berhasil disalin.",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Gagal mendapatkan daftar leaderboard.": "Gagal mendapatkan daftar leaderboard."
  }
}
</i18n>

<template>
  <div class="container-ref-lead">
    <Navbar />
    <ListingBanner />

    <section class="container-ref-lead-main">
      <Sidebar />
      <MobileHeader
        title="Referral Leaderboard"
        :onBack="() => $router.push({ path: '/dashboard' })"
      />
      <section class="content-wrapper-ref-lead">
        <!-- kode referral -->
        <section class="content-ref-lead">
          <header>
            <h1>Kode Referral</h1>
            <p>Undang teman dan dapatkan KUNCI bersama</p>
          </header>
          <span class="divider-ref-lead" />
          <section class="body-ref-lead">
            <section class="bottom-ref-lead">
              <section class="bottom-item-ref-lead">
                <section class="left-ref-lead">
                  <p>Kode Saya</p>
                  <h2>{{ ref_code }}</h2>
                </section>
                <section class="right-ref-lead">
                  <button class="button-ref-lead" @click="copyText(ref_code)">
                    Bagikan Kode
                  </button>
                </section>
              </section>
              <section class="bottom-item-ref-lead">
                <section class="left-ref-lead">
                  <p>Referral Link</p>
                  <h2>{{ ref_url }}</h2>
                </section>
                <section class="right-ref-lead">
                  <button class="button-ref-lead" @click="copyText(ref_url)">
                    Salin URL
                  </button>
                </section>
              </section>
            </section>
          </section>
        </section>
        <!-- ref code mobile -->
        <section class="m-content-ref-lead">
          <section class="m-body-ref-lead">
            <section class="m-bottom-ref-lead">
              <section class="m-bottom-item-ref-lead">
                <section class="m-left-ref-lead">
                  <p>Kode Referral</p>
                  <h2>{{ ref_code }}</h2>
                </section>
                <section class="m-right-ref-lead">
                  <button class="m-button-ref-lead" @click="copyText(ref_code)">
                    Bagikan Kode
                  </button>
                </section>
              </section>
              <span class="m-divider-ref-lead" />
              <section class="m-bottom-item-ref-lead">
                <section class="m-left-ref-lead">
                  <p>Referral Link</p>
                  <h2>{{ ref_url + ref_code }}</h2>
                </section>
                <section class="m-right-ref-lead">
                  <button class="m-button-ref-lead" @click="copyText(ref_url)">
                    Salin URL
                  </button>
                </section>
              </section>
            </section>
          </section>
        </section>

        <!-- leaderboard -->
        <Leaderboard :founderData="founderData" :myRank="myRank" />

        <!-- <section class="pagination-wrapper">
          <section class="pagination">
            <p class="pagination-p">Page:</p>
            <section class="navigation">
              <section class="navigation-item-passive">
                <img id="el" src="/icon/arrow-left.svg" alt="Back" />
              </section>
              <section class="navigation-item-active">
                <p>1</p>
              </section>
              <section class="navigation-item-normal">
                <p>2</p>
              </section>
              <section class="navigation-item-normal">
                <p>...</p>
              </section>
              <section class="navigation-item-normal">
                <p>4</p>
              </section>
              <section class="navigation-item-normal">
                <p>5</p>
              </section>
              <section
                class="navigation-item-normal"
                :style="{ transform: 'rotate(180deg)' }"
              >
                <img src="/icon/arrow-left.svg" alt="Back" />
              </section>
            </section>
          </section>
        </section> -->
      </section>
    </section>
    <Spinner v-if="isLoading" />
  </div>
</template>

<script>
import { Fragment } from "vue-fragment";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Leaderboard from "@/components/ReferralLeaderboard/Leaderboard";
import { numberFormat } from "@/utils/numberFormat.js";
import copy from "copy-to-clipboard";
import ListingBanner from "@/components/Dashboard/ListingBanner";

export default {
  components: {
    MobileHeader,
    Leaderboard,
    Fragment,
    Spinner,
    ListingBanner,
  },
  middleware: "auth",
  data: () => ({
    ref_code: "",
    ref_url: "http://presale.kuncicoin.com/?referral-founder=",
    myRank: {
      id: 0,
      user: {
        username: "",
        email: "",
        first_name: "",
        last_name: "",
        avatar: "",
      },
      reward: "",
      total_invited: 0,
    },
    founderData: [],
    isLoading: true,
  }),
  head() {
    return {
      title: "Leaderboard | Community",
    };
  },
  methods: {
    numberFormat,
    copyText(value) {
      if (value == "http://presale.kuncicoin.com/?referral-founder=") {
        copy(value + this.ref_code);
      } else {
        copy(value);
      }
      this.$toasted
        .show(this.$t("Berhasil disalin."), {
          className: "toasted",
        })
        .goAway(1000);
    },
  },
  async beforeMount() {
    this.ref_code = this.$auth.user.referral_code;
    if (!this.$auth.user.referral_code) {
      this.$router.push({ path: "/" });
      return;
    }

    try {
      this.isLoading = true;
      const response = await this.$axios.get(
        "/commerce/leaderboard?page_size=300"
      );

      this.myRank = response.data.results.filter(
        (item) => item.user.username === this.$auth.user.username
      )[0];

      this.founderData = response.data.results.filter(
        (item) => !(item.user.username === this.$auth.user.username)
      );
      this.isLoading = false;
    } catch (error) {
      this.$sentry.captureException(new Error(error));
      console.log("error", error.response);
      if (error.response) {
        console.log(error.response.status);
        if (error.response.status == 500) {
          this.$toasted
            .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
              className: "toast-error",
            })
            .goAway(5000);
        } else {
          if (error.response.status == 401) {
            this.$toasted
              .show(this.$t("Kredensial otentikasi belum diberikan."), {
                className: "toast-error",
              })
              .goAway(5000);
          } else {
            this.$toasted
              .show(this.$t("Gagal mendapatkan daftar leaderboard."), {
                className: "toast-error",
              })
              .goAway(5000);
          }
        }
      }
      this.isLoading = false;
    }
  },
};
</script>

<style scoped>
.container-ref-lead {
  background: #1a202c;
  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 40px;
  position: relative;
  overflow: hidden;
}

.container-ref-lead .slider-banner {
  margin-left: auto;
  margin-right: auto;
  z-index: 1;
}
.m-body-ref-lead {
  display: none;
}
.container-ref-lead-main {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  overflow-x: hidden;
  display: flex;
  gap: 40px;
}
.content-wrapper-ref-lead {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
/* Pagination */
.pagination-wrapper {
  position: relative;
  display: flex;
  margin-top: 40px;
  margin-bottom: 60px;
  justify-content: flex-end;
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
  background: rgb(238, 238, 238, 0.5);
}
.navigation-item-active {
  background: rgba(148, 124, 233, 0.4);
  border: 1px solid #947ce9;
}
.navigation-item-normal {
  background: #bbbbbb;
}
.navigation-item-normal:hover {
  opacity: 0.7;
}
/* kode referral */
.content-ref-lead {
  position: relative;
  background: #27303f;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  padding: 20px;
  padding-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.content-ref-lead h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
  margin-bottom: 5px;
}
.body-ref-lead {
  display: flex;
  justify-content: space-between;
}
.bottom-ref-lead {
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 80px;
}
.bottom-item-ref-lead {
  display: flex;
  justify-content: space-between;
  width: 100%;
}
.bottom-ref-lead .left-ref-lead {
  height: 49px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.bottom-ref-lead .left-ref-lead p {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}
.bottom-ref-lead .left-ref-lead h2 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-width: 243px;
}
.right-ref-lead {
  display: flex;
  align-items: center;
}
.right-ref-lead img {
  width: 24px;
  height: 24px;
  cursor: pointer;
}
.right-ref-lead img:hover {
  opacity: 0.7;
}
.divider-ref-lead {
  display: block;
  width: 100%;
  border: 0.5px solid #ffffff;
  opacity: 0.5;
  margin: 0 auto;
}
.m-divider-ref-lead {
  display: none;
}
.button-ref-lead {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0 16px;
  height: 36px;
  color: #fff;
  text-align: center;
  width: 100%;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;
}
.button-ref-lead:hover {
  opacity: 0.7;
}
@media only screen and (max-width: 640px) {
  .container-ref-lead {
    background: #1a202c;
  }

  .container-ref-lead .slider-banner {
    display: none;
  }
  .m-content-ref-lead {
    position: relative;
    background: #27303f;
    box-shadow: unset;
    backdrop-filter: unset;
    border-radius: 8px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .content-ref-lead {
    display: none;
  }
  .m-body-ref-lead {
    display: flex;
    justify-content: space-between;
  }
  .m-bottom-ref-lead {
    display: flex;
    justify-content: space-between;
    width: 100%;
    gap: 20px;
    flex-direction: column;
  }
  .m-bottom-item-ref-lead {
    display: flex;
    justify-content: space-between;
    width: 100%;
  }
  .m-bottom-ref-lead .m-left-ref-lead {
    height: 49px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .m-bottom-ref-lead .m-left-ref-lead p {
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.03em;
    color: #bbbbbb;
  }
  .m-bottom-ref-lead .m-left-ref-lead h2 {
    font-weight: 600;
    font-size: 20px;
    line-height: 150%;
    letter-spacing: 0.03em;
    color: #ffffff;
    max-width: 200px;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 125px;
  }
  .m-right-ref-lead {
    display: flex;
    align-items: center;
  }
  .m-right-ref-lead img {
    width: 16px;
    height: 16px;
    cursor: pointer;
    padding-right: 4px;
  }
  .m-left-ref-lead img {
    width: 16px;
    height: 16px;
    cursor: pointer;
    padding-right: 4px;
  }
  .m-right-ref-lead img:hover {
    opacity: 0.7;
  }
  .m-button-ref-lead {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 16px;
    color: #fff;
    text-align: center;
    width: 100%;
    background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
    border-radius: 8px;
    cursor: pointer;
    border: none;
    font-family: "Poppins", sans-serif;
    font-weight: 600;
    transition: 300ms;
    height: 32px;
  }
  .m-button-ref-lead:hover {
    opacity: 0.7;
  }
  .container-ref-lead-main {
    font-family: "Poppins", sans-serif;
    width: 1180px;
    margin: 0 auto;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    gap: 0 !important;
    padding: 0;
    width: 100% !important;
  }
  .content-wrapper-ref-lead {
    width: 100%;
    padding: 25px 25px;
  }
  .m-divider-ref-lead {
    display: block;
    width: 100%;
    border: 0.1px solid #cecece;
    opacity: 0.5;
    margin: 0 auto;
  }
  .divider-ref-lead {
    display: none;
  }
  .pagination-wrapper {
    justify-content: center;
    margin-top: 20px;
    margin-bottom: 40px;
  }
  .pagination-p {
    display: none;
  }
}
</style>

<style>
/* Styles untuk package */
.slider-banner {
  height: 90px !important;
  width: 100%;
}

.slider-banner .slider-icon {
  width: 8px !important;
  height: 8px !important;
}

.slider-banner .slider-icon-left {
  margin-left: 3px !important;
}

.slider-banner .slider-icon-right {
  margin-right: 3px !important;
}

.slider-banner .slider-btn-left {
  left: 42px !important;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 50% !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.slider-banner .slider-btn-right {
  right: 20px !important;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  ) !important;
  height: 24px !important;
  width: 24px !important;
  border-radius: 50px !important;
  top: 50% !important;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

@media only screen and (max-width: 640px) {
  .slider-banner {
    height: 50px !important;
  }

  .slider-banner .slider-btn-right {
    display: none !important;
  }

  .slider-banner .slider-btn-left {
    display: none !important;
  }
}
</style>
