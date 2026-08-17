<i18n>
{
  "en": {
    "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi.": "Your KUNCI amount will appear after the account has been successfully verified.",
    "Riwayat Pembayaran": "Payment History",
    "Halaman:": "Pages:",
    "You've No Reward, Yet..":"You've No Reward, Yet..",
    "Join DoyanRebahan events and your rewards will show up here!":"Join the KunciCoin events and your rewards will show up here!"
    
    
  },
  "id": {
    "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi.": "Jumlah Kunci koin Anda akan muncul setelah akun berhasil diverifikasi.",
    "Riwayat Pembayaran": "Riwayat Pembayaran",
    "Halaman:": "Halaman:",
    "You've No Reward, Yet..":"Yah.. Rewards-nya Masih Kosong",
    "Join DoyanRebahan events and your rewards will show up here!":"Join the KunciCoin events and your rewards will show up here!"
  }
}
</i18n>

<template>
  <section class="container">
    <div class="container-claim-rewards flex relative">
      <MobileHeader
        title="Rewards"
        :onBack="() => $router.push({ path: '/dashboard' })"
      />
      <Navbar />
      <div class="container-claim-rewards-content flex">
        <Sidebar />

        <section class="content-wrapper flex">
          <section class="content flex">
            <h1 class="m-hidden">{{ $t("Rewards") }}</h1>
            <span class="divider-1 m-hidden" />
            <section
              class="tab-filter"
              style="padding: 15px 0px"
              v-if="dataRewards.length > 0"
            >
              <!-- <span class="tab-filters">ACTIVE</span> -->
              <span
                class="tab-filters"
                :class="isClaimedActive ? 'tab-filter-active' : ''"
                @click="filters('claimed')"
                >Claimed</span
              >
              <!-- <span
                class="tab-filters"
                :class="isExpiredActive ? 'tab-filter-active' : ''"
                @click="filters('expired')"
                >Expired</span
              > -->
            </section>
            <Card :dataRewards="dataRewards" v-if="dataRewards.length > 0" />
            <section v-else class="empty-rewards">
              <img src="/illustration/empty-rewards.png" />
              <p class="no-rewards">{{ $t("You've No Reward, Yet..") }}</p>
              <p class="join-activities">
                {{
                  $t(
                    "Join DoyanRebahan events and your rewards will show up here!"
                  )
                }}
              </p>
            </section>
          </section>
        </section>
      </div>
      <Spinner v-if="isLoading" />
      <ClaimModal :isShow="isShowModal" :onHide="onHideModalClaim" />
    </div>
  </section>
</template>
<script>
import { Fragment } from "vue-fragment";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Spinner from "@/components/Spinner";
import MobileHeader from "@/components/MobileHeader";
import ClaimModal from "@/components/Rewards/ClaimModal";
import Card from "@/components/Rewards/Card";

export default {
  middleware: "auth",
  components: {
    Card,
    Navbar,
    Sidebar,
    Spinner,
    Fragment,
    MobileHeader,
    ClaimModal,
  },
  head() {
    return {
      title: "Claim Rewards | Community",
    };
  },
  // computed: {
  //   isClaimed() {
  //     if (this.isClaimedActive) {
  //       this.isExpiredActive = false;
  //       return "tab-filter-active";
  //     }
  //   },
  // },
  watch: {
    all() {
      this.all.results = this.configureResults(this.all.results);
    },
  },
  data: () => ({
    isLoading: false,
    isShowModal: false,
    isClaimedActive: true,
    isExpiredActive: false,
    dataRewards: [],
  }),
  async beforeMount() {
    this.isLoading = true;

    try {
      const res = await this.$axios.get("/commerce/redeem");
      if (res) {
        this.isLoading = false;
        this.dataRewards = res.data.results;
      }
    } catch (error) {
      this.isLoading = false;
      this.$sentry.captureException(new Error(error));
      this.$router.push({
        path:
          "/error?path=" + Buffer.from(window.location.href).toString("base64"),
      });
    }
  },

  methods: {
    onHideModalClaim() {
      this.isShowModal = false;
    },
    filters(name) {
      if (name === "claimed") {
        this.isClaimedActive = true;
        this.isExpiredActive = false;
      } else {
        this.isClaimedActive = false;
        this.isExpiredActive = true;
      }
    },
  },
  mounted() {
    if (this.$route.query.redirect === "dashboard_rewards") {
      this.isShowModal = true;
    } else {
      this.isShowModal = false;
    }
  },
};
</script>
<style scoped>
.tab-filter {
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 15px;
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.tab-filters {
  /* border: 1px solid; */
  padding: 5px 15px;
  border-radius: 20px;
  /* background: #947ce933; */
  border: 1px solid #fff;
  color: #fff;
  cursor: pointer;
}
.tab-filter-active {
  background: rgba(148, 124, 233, 0.2);
  border: 1px solid #947ce9;
  color: #947ce9;
}
.container-claim-rewards {
  background: var(--bg-artboard);
  min-height: 100vh;
  margin: 0 auto;
  color: var(--grayscale-10);
  font-family: "Poppins", sans-serif;
  flex-direction: column;
  gap: 40px;
  overflow: hidden;
}

.container-claim-rewards-content {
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
  gap: 10px;
}
.content h1 {
  font-weight: 600;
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
.empty-rewards {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 30px;
  gap: 10px;
  text-align: center;
}
.empty-rewards > img {
  width: 250px;
  height: 250px;
}
.no-rewards {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
}
.join-activities {
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  color: #cecece;
  width: 75%;
}

@media only screen and (max-width: 640px) {
  .no-rewards {
    font-size: 14px;
  }
  .join-activities {
    font-size: 12px;
    width: 100%;
  }

  .container-claim-rewards {
    background: var(--bg-artboard);
    gap: 0;
  }
  .tab-filter {
    font-size: 14px;
    line-height: 140%;
    text-transform: none;
  }
  .tab-filters {
    padding: 10px 20px;
    color: #858585;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid #cecece;
  }
  .tab-filter-active {
    background: #e2d7e9;
    color: #703893;
    border: 1px solid #703893;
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
  .container-claim-rewards-content {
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
