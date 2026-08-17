<i18n>
{
  "en": {
    "Info Akun": "Account Info",
    "Referral Leaderboard": "Referral Leaderboard",
    "Riwayat Pembayaran":"Payment History",
    "Rewards":"Rewards"
  },
  "id": {
    "Info Akun": "Info Akun",
    "Referral Leaderboard": "Referral Leaderboard",
    "Riwayat Pembayaran":"Riwayat Pembayaran",
    "Rewards":"Rewards"
  }
}
</i18n>

<template>
  <section class="card-list">
    <Menu v-if="!$auth.user.is_lord" style="width: 100%" />
    <Lord v-if="$auth.user.is_lord" />
    <section class="carousel carousel-center">
      <Wallet v-if="!$auth.user.is_lord" :onStaking="onStaking" />
      <WalletSol v-if="!$auth.user.is_lord" />
    </section>
    <!-- <section
      class="card"
      @click="$router.push(localeLocation({ path: '/dashboard/info-akun/' }))"
    >
      <section class="card-left">
        <nuxt-img
          src="/icon/info-akun.svg"
          alt="Location"
          class="icon-dashboard"
        />
        <p>{{ $t("Info Akun") }}</p>
      </section>
      <nuxt-img
        src="/icon/arrow-right.svg"
        alt="Location"
        class="icon-dashboard-arrow"
      />
    </section> -->
    <!-- <section
        class="card"
        @click="$router.push({ path: '/dashboard/keamanan/' })"
      >
        <section class="card-left">
          <nuxt-img
            src="/icon/keamanan-dashboard.svg"
            alt="Keamanan"
            class="icon-dashboard"
          />
          <p>Keamanan</p>
        </section>
        <nuxt-img
          src="/icon/arrow-right.svg"
          alt="Keamanan"
          class="icon-dashboard-arrow"
        />
      </section> -->
    <!-- <section class="card" @click="onPresale">
        <section class="card-left">
          <nuxt-img
            src="/icon/discount-dashboard.svg"
            alt="Location"
            class="icon-dashboard"
          />Presale Kunci
        </section>
        <nuxt-img
          src="/icon/arrow-right.svg"
          alt="Location"
          class="icon-dashboard-arrow"
        />
      </section> -->
    <!-- <section
      class="card"
      @click="$router.push({ path: '/dashboard/staking-kunci/' })"
    >
      <section class="card-left">
        <nuxt-img
          src="/icon/dashboard/staking.svg"
          alt="staking"
          class="icon-dashboard"
        />Staking KUNCI
      </section>
      <nuxt-img
        src="/icon/arrow-right.svg"
        alt="Location"
        class="icon-dashboard-arrow"
      />
    </section> -->
    <div class="container-staking-card" v-if="!$auth.user.is_lord">
      <div class="staking-card-content">
        <img src="/icon/staking-growth.svg" alt="staking" />
        <div>
          <p>Staking KUNCI</p>
          <p>Earn rewards up to 30%.</p>
        </div>
      </div>
      <img src="/icon/chevron-wallet.svg" alt="Staking" @click="onStaking" />
    </div>
    <section
      class="card"
      v-if="$auth.user.referral_code != null"
      @click="
        $router.push(
          localeLocation({ path: '/dashboard/referral-leaderboard' })
        )
      "
    >
      <section class="card-left">
        <nuxt-img
          src="/icon/referral-leaderboard.svg"
          alt="Location"
          class="icon-dashboard"
        />{{ $t("Referral Leaderboard") }}
        <section class="badge-wrapper">
          <p class="badge green">VIP</p>
        </section>
      </section>
      <nuxt-img
        src="/icon/arrow-right.svg"
        alt="Location"
        class="icon-dashboard-arrow"
      />
    </section>
    <section
      class="card"
      @click="
        $router.push(localeLocation({ path: '/dashboard/claim-rewards' }))
      "
    >
      <section class="card-left">
        <nuxt-img
          src="/icon/claim-reward.svg"
          alt="Rewards"
          class="icon-dashboard"
        />{{ $t("Rewards") }}
      </section>
      <nuxt-img
        src="/icon/arrow-right.svg"
        alt="Location"
        class="icon-dashboard-arrow"
      />
    </section>

    <section
      class="card"
      @click="
        $router.push(localeLocation({ path: '/dashboard/riwayat-pembayaran' }))
      "
      :style="{ 'margin-bottom': '35px' }"
    >
      <section class="card-left">
        <nuxt-img
          src="/icon/riwayat-pembayaran.svg"
          alt="Location"
          class="icon-dashboard"
        />{{ $t("Riwayat Pembayaran") }}
      </section>
      <nuxt-img
        src="/icon/arrow-right.svg"
        alt="Location"
        class="icon-dashboard-arrow"
      />
    </section>

    <section class="card" @click="modal.logout = true" style="margin-top: 20px">
      <section class="card-left">
        <nuxt-img
          src="/icon/key-dashboard.svg"
          alt="Location"
          class="icon-dashboard"
        />Log Out
      </section>
      <nuxt-img
        src="/icon/arrow-right.svg"
        alt="Location"
        class="icon-dashboard-arrow"
      />
    </section>
  </section>
</template>

<script>
import Wallet from "@/components/Wallet";
import Lord from "@/components/Wallet/Lord";
import WalletSol from "@/components/Wallet/Solana";
import Menu from "@/components/KunciAccess/Menu";

export default {
  props: ["modal"],
  components: {
    Wallet,
    Lord,
    WalletSol,
    Menu,
  },
  methods: {
    onStaking() {
      if (this.$auth.user.status_kyc === "Verified") {
        this.$router.push({
          path: this.localePath("/dashboard/staking-kunci"),
        });
      } else {
        this.modal.notVerifiedStakingModalShow = true;
      }
    },
  },
};
</script>

<style scoped>
.card,
.card-list {
  display: none;
}

.badge-wrapper {
  display: flex !important;
}

.green {
  background-color: #65d835;
  color: white !important;
}

.red {
  background-color: #ffe4e4;
  color: #c40b00 !important;
}

.blue {
  background-color: #bbccf6;
  color: #3267e3 !important;
}

.badge {
  padding: 5px 12px;
  font-weight: 600 !important;
  font-size: 8px !important;
  line-height: 12px !important;
  letter-spacing: 0.2em !important;
  border-radius: 50px !important;
  max-height: 35px;
  display: flex;
  text-align: center;
}

.carousel.carousel-center {
  display: none;
}

.container-staking-card {
  display: flex;
  background: linear-gradient(127.6deg, #494d83 3.05%, #373a63 93.04%);
  border-radius: 12px;
  padding: 10px 27px;
  height: 70px;
  align-items: center;
  gap: 10px;
  justify-content: space-between;
}

.container-staking-card .staking-card-content {
  display: flex;
  gap: 10px;
}

.container-staking-card .staking-card-content div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.container-staking-card .staking-card-content div p:first-child {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  letter-spacing: 0.003em;
  text-align: left;
}

.container-staking-card .staking-card-content div p:last-child {
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: 0.003em;
  color: #cecece;
}

.container-staking-card img:last-child {
  width: 16px;
  height: 16px;
}

@media only screen and (max-width: 640px) {
  .carousel.carousel-center {
    display: flex;
    padding-right: 25px;
    gap: 15px;
    /* margin-top: 50px; */
    overflow-x: scroll;
    width: 110%;
  }

  .card-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
    z-index: 99;
    padding: 0 25px 40px 25px;

    margin-top: 53px;
  }

  .card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    height: 55px;
    padding: 0 19px;
    background: #27303f;
    backdrop-filter: blur(20.3526px);
    border-radius: 12px;
    z-index: 99;
  }

  .card:hover {
    opacity: 0.7;
  }

  .card-left {
    display: flex;
    align-items: center;

    gap: 10px;
    font-weight: 500;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.003em;
  }

  .icon-dashboard {
    width: 16px;
    height: 16px;
    object-fit: cover;
    object-position: center;
  }

  .icon-dashboard-arrow {
    width: 16px;
    height: 16px;
    object-fit: cover;
    object-position: center;
    float: right;
  }
}
</style>
