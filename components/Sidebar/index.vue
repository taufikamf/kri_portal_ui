<i18n>
{
  "en": {
    "Info Akun": "Account Info",
    "Referral Leaderboard": "Referral Leaderboard",
    "Riwayat Pembayaran":"Payment History",
     "Saldo kini tergabung":"Presale Balance now merged with KRI Wallet balance. Staking feature will utilize KRI Wallet balance."

  },
  "id": {
    "Info Akun": "Info Akun",
    "Referral Leaderboard": "Referral Leaderboard",
    "Riwayat Pembayaran":"Riwayat Pembayaran",
    "Saldo kini tergabung":"Saldo Presale Balance kini tergabung dengan saldo KRI Wallet. Fitur staking akan menggunakan saldo KRI Wallet."
  }
}
</i18n>

<template>
  <div>
    <section class="sidebar">
      <Profile />
      <Menu v-if="!$auth.user.is_lord" />
      <Lord v-if="$auth.user.is_lord" />
      <section class="wallet-list" v-if="!$auth.user.is_lord">
        <Wallet />
        <WalletSol />
      </section>
      <Staking :onStaking="onStaking" v-if="!$auth.user.is_lord" />

      <section
        :class="menu.isRender ? 'menu' : 'menu-hide'"
        v-for="menu in menus"
        :key="menu.label"
        :style="menu.isActive ? 'cursor: default; opacity: 1' : ''"
      >
        <section>
          <img
            :src="`/icon/${menu.icon}${menu.isActive ? '-active' : ''}.svg`"
            :alt="menu.label"
          />
          <p
            @click="$router.push(localeLocation({ path: menu.path }))"
            :style="menu.isActive ? activeStyle : {}"
            :title="menu.label"
          >
            {{ $t(menu.label) }}
          </p>
          <img :src="menu.badge" v-if="menu.badge" :alt="menu.label" />
        </section>
        <img
          :src="`/icon/arrow-right${menu.isActive ? '-active' : ''}.svg`"
          :alt="menu.label"
        />
      </section>
    </section>

    <NotVerifiedModal
      :isShow="isShow.notVerified"
      :onHide="
        () => {
          isShow.notVerified = false;
        }
      "
    />
    <NotVerifiedModalStaking
      :isShow="isShow.notVerifiedStaking"
      :onHide="
        () => {
          isShow.notVerifiedStaking = false;
        }
      "
    />
    <PopupWalletCard />
  </div>
</template>

<script>
import Wallet from "@/components/Wallet";
import Lord from "@/components/Wallet/Lord";
import Profile from "@/components/Sidebar/Profile";
import NotVerifiedModal from "@/components/NotVerifiedModal";
import NotVerifiedModalStaking from "@/components/NotVerifiedModalStaking";
import PopupWalletCard from "@/components/InfoAkun/PopupWalletCard";
import WalletSol from "@/components/Wallet/Solana";
import Staking from "@/components/Wallet/Staking";
import Menu from "@/components/KunciAccess/Menu";

export default {
  name: "Sidebar",
  components: {
    Wallet,
    Profile,
    PopupWalletCard,
    NotVerifiedModal,
    NotVerifiedModalStaking,
    Lord,
    WalletSol,
    Staking,
    Menu,
  },
  data: () => ({
    activeStyle: {
      fontWeight: 600,
      color: "#A692ED",
      opacity: 1,
    },
    isShow: {
      notVerified: false,
      notVerifiedStaking: false,
    },
    menus: [],
  }),
  methods: {
    onStaking() {
      if (this.$auth.user.status_kyc === "Verified") {
        this.$router.push(
          this.localePath({ path: "/dashboard/staking-kunci" })
        );
      } else {
        this.isShow.notVerifiedStaking = true;
      }
    },
  },
  beforeMount() {
    this.notVerifiedModalShow = this.$route.query["notverified"] ? true : false;
    this.menus = [
      // {
      //   routeName: "dashboard-info-akun___",
      //   path: "/dashboard/info-akun",
      //   label: "Info Akun",
      //   icon: "info-akun",
      //   isRender: true,
      //   isActive:
      //     this.$route.name.substring(0, 15) ===
      //       "dashboard-info-akun".substring(0, 15) ||
      //     this.$route.name === "dashboard___id" ||
      //     this.$route.name === "dashboard___en",
      //   badge: false,
      // },
      {
        routeName: "dashboard-referral-leaderboard___",
        path: "/dashboard/referral-leaderboard",
        label: "Referral Leaderboard",
        icon: "referral-leaderboard",
        isRender: this.$auth.user.referral_code,
        isActive:
          this.$route.name.substring(0, 15) ===
          "dashboard-referral-leaderboard".substring(0, 15),
        badge: "/icon/vip-badge.svg",
      },
      {
        routeName: "dashboard-riwayat-pembayaran___",
        path: "/dashboard/riwayat-pembayaran",
        label: "Riwayat Pembayaran",
        icon: "riwayat-pembayaran",
        isRender: true,
        isActive:
          this.$route.name.substring(0, 15) ===
          "dashboard-riwayat-pembayaran".substring(0, 15),
        badge: false,
      },
      {
        routeName: "dashboard-claim-rewards___",
        path: "/dashboard/claim-rewards",
        label: "Claim Rewards",
        icon: "claim-reward",
        isRender: true,
        isActive:
          this.$route.name.substring(0, 15) ===
          "dashboard-claim-rewards".substring(0, 15),
        badge: false,
      },
    ];
  },
};
</script>

<style scoped>
.sidebar {
  width: 300px;
  /* max-height: 650px; */
  height: auto;
  background: #27303f;

  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  padding: 20px 20px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-wallet {
  background: #313b4b;
}

.menu {
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  transition: 300ms;
}

.menu-hide {
  display: none;
}

.menu:hover {
  opacity: 0.7;
}

.menu > section {
  display: flex;
  gap: 10px;
}

.menu > section > p {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;

  display: flex;
  justify-content: space-between;
}

.info-closed-presale {
  background: #d6e1f9;
  height: auto;
  padding: 9.5px 16px;
  border-radius: 0;
  background-color: #d6e1f9;
  color: #2a56bd;
  width: 100%;
  background-repeat: no-repeat;
  background-position: left;
  display: flex;
  align-items: center;
  border-radius: 5px;
}

.info-closed-presale img {
  width: 16px;
  margin-right: 6px;
}

.info-closed-presale p {
  font-size: 10px;
  line-height: 160%;
  padding-left: 10px;
}

.wallet-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media only screen and (max-width: 640px) {
  .sidebar {
    display: none;
  }
}
</style>
