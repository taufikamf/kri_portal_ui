<i18n>
{
  "en": {
    "Info Akun": "Account Info",
    "Baru":"New",
    "Daftar": "Register",
    "Keluar": "Logout",
    "Riwayat Pembayaran":"Payment History",
    "Event" : "Event",
    "Sign In": "Login",
    "Setting": "My KunciID"
  },
  "id": {
    "Info Akun": "Info Akun",
    "Baru":"Baru",
    "Daftar" : "Daftar",
    "Keluar": "Keluar",
    "Riwayat Pembayaran":"Riwayat Pembayaran",
    "Event" : "Event",
    "Sign In": "Login",
    "Setting": "My KunciID"
  }
}
</i18n>

<template>
  <client-only>
    <Fragment>
      <section
        class="profile-bg"
        @click="modal = false"
        :style="{
          display: modal && showHead ? 'block' : 'none',
        }"
      />
      <!-- mobile header loggedin -->
      <section
        class="dropdown"
        v-if="$auth.loggedIn"
        v-show="modal && showHead"
      >
        <section
          class="menu-list"
          @click="
            () => {
              this.$router.push(localePath('/dashboard'));
            }
          "
        >
          <section class="avatar-container">
            <img
              :src="$auth.user.avatar || '/img/default-user.svg'"
              draggable="false"
              alt="avatar"
              class="avatar"
            />
            <p
              style="
                font-size: 14px;
                line-height: 140%;
                letter-spacing: 0.003em;
              "
            >
              Dashboard
            </p>
          </section>

          <nuxt-img src="/icon/wallet/chevron-right.svg" />
        </section>
        <ProductsMobile />
        <CommunityMobile />

        <nuxt-link :to="localePath('/staking-education')" class="dropdown-item"
          >Staking KUNCI
        </nuxt-link>
        <nuxt-link :to="localePath('/kunci-access')" class="dropdown-item"
          >KunciAccess <span>{{ $t("Baru") }}</span>
        </nuxt-link>
        <a @click="toContactUs" class="dropdown-item">Contact Us</a>
        <!-- <Language /> -->
        <p @click="onLogout" class="button dropdown-item-login">
          {{ $t("Keluar") }}
        </p>
        <!-- <nuxt-link :to="localePath('/dashboard')" class="dropdown-item">{{
          $t("Info Akun")
        }}</nuxt-link> -->

        <!-- <div @click="onLogout" class="dropdown-item">Logout</div> -->
      </section>

      <section class="dropdown" v-else v-show="modal && showHead">
        <nuxt-link
          :to="localePath('/dashboard')"
          class="dropdown-item"
          v-if="$auth.user"
          >Dashboard</nuxt-link
        >
        <ProductsMobile />
        <CommunityMobile />

        <nuxt-link :to="localePath('/staking-education')" class="dropdown-item"
          >Staking KUNCI</nuxt-link
        >
        <nuxt-link :to="localePath('/kunci-access')" class="dropdown-item"
          >KunciAccess <span>{{ $t("Baru") }}</span></nuxt-link
        >
        <a @click="toContactUs" class="dropdown-item">Contact Us</a>
        <!-- <Language /> -->

        <p @click="login" class="button dropdown-item-login">
          {{ $t("Sign In") }}
        </p>
      </section>
      <!-- navbar di dober -->
      <header class="header" :class="{ 'header-hidden': !showHead }">
        <section>
          <h1>
            <section @click="toKunciCoin()" class="dropdown-item">
              <nuxt-img src="/icon/navbar/brand.png" class="brand" />
            </section>
          </h1>

          <!-- navbar login -->
          <section
            class="profile"
            v-if="$auth.loggedIn"
            style="font-weight: 600"
          >
            <Products />
            <Community />

            <nuxt-link :to="localePath('/staking-education')"
              >Staking Kunci
              <!-- <nuxt-img
                :src="`/icon/${$i18n.locale == 'id' ? 'baru' : 'new'}.svg`"
                alt="KunciAccess"
              /> -->
            </nuxt-link>
            <nuxt-link :to="localePath('/kunci-access')"
              >KunciAccess
              <nuxt-img
                :src="`/icon/${$i18n.locale == 'id' ? 'baru' : 'new'}.svg`"
                alt="KunciAccess"
              />
            </nuxt-link>
            <a @click="toContactUs" class="dropdown-item">Contact Us</a>

            <!-- <Language /> -->

            <!-- todo here hdwn -->
            <section class="menu-list" @mouseenter="open">
              <section class="avatar-container">
                <img
                  :src="$auth.user.avatar || '/img/default-user.svg'"
                  draggable="false"
                  alt="avatar"
                  class="avatar"
                />
                <p
                  style="
                    font-size: 14px;
                    line-height: 140%;
                    letter-spacing: 0.003em;
                  "
                >
                  {{ $auth.user.username }}
                </p>
              </section>

              <nuxt-img
                src="/icon/chevron-down-lang-white.svg"
                alt="chevron"
                height="6px"
                style="transition-duration: 0.3s"
                :class="{ chevron: modal }"
              />
            </section>

            <section
              class="profile-menu-bg"
              :style="{ display: modal && showHead ? 'flex' : 'none' }"
            />
            <section
              class="profile-menu-float"
              :style="{ display: modal && showHead ? 'flex' : 'none' }"
              @mouseleave="close"
            >
              <section class="menu-float-item">
                <Triangle class="triangle" />
                <!-- <nuxt-link
                  :to="localePath('/dashboard')"
                  class="menu-items-group"
                >
                  <section class="menu-items-group-section">
                    <nuxt-img
                      src="/icon/profile-menu/users.svg"
                      alt="Info Akun"
                    />
                    <p>{{ $t("Info Akun") }}</p>
                  </section>

                  <nuxt-img
                    src="/icon/chevron-right-white.svg"
                    style="height: 8px"
                  />
                </nuxt-link> -->

                <nuxt-link
                  :to="localePath('/dashboard')"
                  class="menu-items-group"
                  style="display: none"
                >
                  <section class="menu-items-group-section">
                    <nuxt-img
                      src="/icon/profile-menu/Folder.svg"
                      alt="Kamar Saya"
                    />
                    <!-- <p>{{ $t("Kamar Saya") }}</p> -->
                    <p>Kamar Saya</p>
                  </section>

                  <nuxt-img
                    src="/icon/chevron-right-white.svg"
                    alt="Akun Saya"
                    style="height: 8px"
                  />
                </nuxt-link>

                <section class="dropdown-avatar">
                  <img
                    :src="$auth.user.avatar || '/img/avatar-default.png'"
                    draggable="false"
                    alt="avatar"
                    class="avatar"
                  />

                  <p class="username">
                    {{ $auth.user.username }}
                    <img
                      v-if="$auth.user.status_kyc == 'Verified'"
                      src="/icon/verified.svg"
                      alt="verified"
                      class="verified"
                    />
                  </p>
                </section>
                <Menu v-if="!$auth.user.is_lord" />
                <Wallet class="mt-5" />
                <section class="menu-container">
                  <a
                    @click="() => this.$router.push(localePath('/dashboard'))"
                    class="menu-items-group"
                  >
                    <section class="menu-items-group-section">
                      <nuxt-img src="/icon/profile.svg" alt="Keluar" />
                      <p>
                        {{ $t("Dashboard") }}
                      </p>
                    </section>
                    <nuxt-img
                      src="/icon/chevron-right-white.svg"
                      alt="Akun Saya"
                      style="height: 8px"
                    />
                  </a>
                  <a @click="profile" class="menu-items-group">
                    <section class="menu-items-group-section">
                      <nuxt-img src="/icon/kunci-id.svg" alt="MyKunciID" />
                      <p>
                        {{ $t("Setting") }}
                      </p>
                    </section>
                    <nuxt-img
                      src="/icon/chevron-right-white.svg"
                      alt="Akun Saya"
                      style="height: 8px"
                    />
                  </a>
                  <a @click="onLogout" class="menu-items-group">
                    <section class="menu-items-group-section">
                      <nuxt-img src="/icon/logout.svg" alt="Keluar" />
                      <p>{{ $t("Keluar") }}</p>
                    </section>
                    <nuxt-img
                      src="/icon/chevron-right-white.svg"
                      alt="Akun Saya"
                      style="height: 8px"
                    />
                  </a>
                </section>
              </section>
            </section>
          </section>
          <!-- navbar tidak login -->
          <section class="unlogin-desktop" v-else>
            <Products />
            <Community />
            <nuxt-link
              :to="localePath('/staking-education')"
              style="
                display: flex;
                gap: 10px;
                text-decoration: none;
                color: #fff;
              "
              >Staking Kunci
              <!-- <nuxt-img
                :src="`/icon/${$i18n.locale == 'id' ? 'baru' : 'new'}.svg`"
                alt="KunciAccess"
              /> -->
            </nuxt-link>

            <!-- <nuxt-link :to="localePath('/news')">News</nuxt-link> -->
            <nuxt-link
              :to="localePath('/kunci-access')"
              style="
                display: flex;
                gap: 10px;
                text-decoration: none;
                color: #fff;
              "
              >KunciAccess
              <nuxt-img
                :src="`/icon/${$i18n.locale == 'id' ? 'baru' : 'new'}.svg`"
                alt="KunciAccess"
              />
            </nuxt-link>
            <a @click="toContactUs" class="dropdown-item">Contact Us</a>

            <!-- <Language /> -->
            <p @click="login" class="button">
              {{ $t("Sign In") }}
            </p>
          </section>

          <section class="hamburger-menu">
            <img
              :src="$auth.user.avatar || '/img/default-user.svg'"
              draggable="false"
              alt="avatar"
              class="avatar-mobile"
              @click="onClickAvatar"
              v-if="$auth.loggedIn"
            />
            <section v-if="!$auth.loggedIn">
              <nuxt-img
                v-if="!modal"
                src="/icon/burger.svg"
                alt="burger"
                class="user-icon"
                style="transition-duration: 0.3s"
                @click="toggleMenu"
              />
              <nuxt-img
                v-if="modal"
                src="/icon/close.svg"
                alt="close"
                class="user-icon"
                style="transition-duration: 0.3s"
                @click="toggleMenu"
              />
            </section>
            <section v-else>
              <nuxt-img
                src="/icon/chevron-down-lang-white.svg"
                alt="ProductsIcon"
                class="user-icon chev"
                style="transition-duration: 0.3s"
                height="8"
                @click="toggleMenu"
                :class="{ chevron: modal }"
              />
            </section>
          </section>
        </section>
      </header>
    </Fragment>
  </client-only>
</template>

<script>
import { Fragment } from "vue-fragment";
import Language from "./Language/index.vue";
import { getUid } from "@/utils/auth.js";
import axios from "axios";
import Wallet from "./Wallet";
import Products from "@/components/Home/Navbar/Products";
import ProductsMobile from "@/components/Home/Navbar/Products/Mobile";
import CommunityMobile from "@/components/Home/Navbar/Community/Mobile";

import Community from "@/components/Home/Navbar/Community";
import Triangle from "@/components/Svgs/Triangle/index.vue";

export default {
  components: {
    Fragment,
    Language,
    getUid,
    Wallet,
    Products,
    Community,
    Triangle,
    ProductsMobile,
    CommunityMobile,
  },
  data: () => ({
    showHead: true,
    lastScrollPosition: 0,
  }),
  computed: {
    chevronIcon() {
      if (this.modal) {
        return "/icon/chevron-up-white.svg";
      }
      return "/icon/chevron-down-lang-white.svg";
    },
    modal() {
      return this.$store.state.navbar.data.modalProfile;
    },
  },

  methods: {
    toContactUs() {
      window.location.href = `${process.env.KUNCI_COIN}/contact-us`;
    },
    toggleMenu() {
      if (this.modal) return this.$store.commit("navbar/closeModalProfile");
      this.$store.commit("navbar/openModalProfile");
    },
    open() {
      this.$store.commit("navbar/openModalProfile");
    },
    close() {
      this.$store.commit("navbar/closeModalProfile");
    },
    onClickUserIcon() {
      this.modal = !this.modal;
    },
    async onLogout() {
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
      this.$router.push({ path: "/" });
    },
    onScroll() {
      const currentScrollPosition =
        window.pageYOffset || document.documentElement.scrollTop;
      if (currentScrollPosition < 0) {
        return;
      }
      // Stop executing this function if the difference between
      // current scroll position and last scroll position is less than some offset
      if (Math.abs(currentScrollPosition - this.lastScrollPosition) < 200) {
        this.$store.commit("navbar/closeModalProducts");
        this.$store.commit("navbar/closeModalCommunity");
        return;
      }
      this.show.head = currentScrollPosition < this.lastScrollPosition;

      // if (Math.abs(currentScrollPosition - this.lastScrollPosition) < 200) {
      // }
      // this.show.head = currentScrollPosition < 200;
      this.lastScrollPosition = currentScrollPosition;

      // const currentScrollPosition =
      //   window.pageYOffset || document.documentElement.scrollTop;
      // if (currentScrollPosition < 0) {
      //   return;
      // }
      // // Stop executing this function if the difference between
      // // current scroll position and last scroll position is less than some offset
      // if (
      //   Math.abs(currentScrollPosition - this.lastScrollPosition) < 200 &&
      //   window.screen.availWidth > 768
      // ) {
      //   this.$store.commit("navbar/closeModalProducts");
      //   this.$store.commit("navbar/closeModalCommunity");
      //   return;
      // }
      // this.showHead = currentScrollPosition < this.lastScrollPosition;
      // this.modal = !(currentScrollPosition < this.lastScrollPosition);
      // this.lastScrollPosition = currentScrollPosition;
    },

    onClickAvatar() {
      window.location.href = `${process.env.KUNCI_ID_URL}/dashboard`;
    },
    profile() {
      window.location.href = `${process.env.KUNCI_ID_URL}/dashboard`;
    },
    toKunciCoin() {
      window.location.href = `${process.env.KUNCI_COIN}`;
    },
    login() {
      const encoded = encodeURIComponent(
        String(process.env.KUNCI_COMMNUNITY_URL)
      );
      window.location.href = `${
        process.env.KUNCI_ID_URL
      }/sync-account?domain=${encoded}&browser_id=${getUid()}`;
    },
  },
  beforeMount() {},
  mounted() {
    window.addEventListener("scroll", this.onScroll);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll);
  },
};
</script>

<style scoped>
.menu-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}
.chevron {
  transition-duration: 0.3s;
  rotate: 180deg;
}
.brand {
  width: 160px;
  cursor: pointer;
}
.triangle {
  position: absolute;

  top: -16px;
  right: 8px;
}

.avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  object-fit: cover;
}
.avatar-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: row;
  gap: 10px;
}

.menu-list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* gap: 10px; */
  padding: 8px 15px;
  background: #27303f;
  border-radius: 60px;
  height: 48px;
  gap: 10px;
  cursor: pointer;
}

.profile {
  position: relative;
  display: flex;
  gap: 30px;
  align-items: center;
}
.profile a,
.profile p {
  font-weight: 500;
  line-height: 150%;
  font-size: 14px;
  padding: 0;
}

.unlogin-desktop .button {
  background: #ffffff;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 140%;
  padding: 10px 16px;
  letter-spacing: 0.02em;
  transition: all 300ms;
}

.profile-menu-float {
  position: absolute;
  right: 0;
  top: 80px;
  width: 300px;
  background: #323d4d;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 15px;
}
.avatar-mobile {
  display: none;
}
.profile-menu-bg {
  position: absolute;
  left: 105px;
  top: 70px;
  width: 240px;
  height: 120px;
  z-index: 90;
  border-radius: 20px;
}

.profile-bg {
  position: absolute;
  width: 100vw;
  height: 100vh;

  z-index: 96;
  position: fixed;
}

.header .user-icon,
.dropdown {
  display: none;
}

.unlogin-desktop {
  display: flex;
  gap: 30px;
  align-items: center;
}
.unlogin-desktop p,
.unlogin-desktop a {
  font-weight: 500;
  font-size: 14px;
  line-height: 140%;
}
.unlogin-desktop a:first-child,
.unlogin-desktop a:nth-child(2),
.unlogin-desktop a:nth-child(3),
.profile a:first-child,
.profile a:nth-child(2),
.profile a:nth-child(3),
.profile a:nth-child(4),
.profile a:nth-child(5) {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #fff;
}
.unlogin-desktop a:first-child,
.profile a:first-child,
.profile a:nth-child(2),
.unlogin-desktop a:nth-child(2),
.unlogin-desktop a:nth-child(3),
.unlogin-desktop a:nth-child(4),
.unlogin-desktop a:nth-child(5) {
  color: #ffffff;
  text-decoration: none;
}
.unlogin-desktop p:last-child,
.unlogin-desktop a:last-child {
  text-decoration-line: none;
  color: #703893;
}
.menu-items-group {
  display: flex;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;
  padding-bottom: 10px;
  align-items: center;
  font-size: 14px;
  line-height: 150%;
}
.menu-items-group .menu-items-group-section {
  display: flex;
  gap: 10px;
  align-items: center;
}
.menu-items-group-section > p {
  font-weight: 400;
  font-size: 14px;
}

.header {
  width: 100vw;
  height: 84px;
  top: 0;
  /* margin-top: 90px; */
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  );
  backdrop-filter: blur(150px);
  position: fixed;
  z-index: 9999;

  transform: translate3d(0, 0, 0);
  transition: 500ms all ease-out;
}

.header-hidden {
  box-shadow: none;
  transform: translate3d(0, -300%, 0);
  transition: 500ms all ease-out;
}

.header > section {
  width: 1180px;
  height: 100%;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header > section > h1 > a {
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
  display: flex;
  align-items: flex-end;
  cursor: pointer;
  font-weight: 700;
  text-decoration: none;
}

.header > section > h1 > a > p {
  font-size: 12px;
  line-height: 22px;
  color: #ffffff;
}
/*
  .header a {
    font-weight: 500;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.02em;
    text-decoration-line: underline;
    color: #a692ed;
    transition: 300ms;
  } */

.header a:hover {
  opacity: 0.7;
}

.menu-float-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
  cursor: pointer;
  z-index: 100;
}

.menu-float-item img {
  height: 16px;
  width: 16px;
}

.menu-float-item a p {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #fff;
  text-decoration: none;
}

.hamburger-menu {
  display: none;
}

.dropdown-avatar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.dropdown-avatar .avatar {
  height: 3rem;
  width: 3rem;
  border-radius: 9999px;
}

.dropdown-avatar .username {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  font-weight: 550;
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity));
}
.username {
  display: flex;
  align-items: center;
  gap: 5px;
}
.dropdown-item {
  cursor: pointer;
}

@media only screen and (max-width: 640px) {
  .chev {
    height: 12px !important;
  }
  .menu-list {
    width: 100%;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.1) -1.52%,
      rgba(255, 255, 255, 0.024) 104.35%
    );
    backdrop-filter: blur(75px);
    /* Note: backdrop-filter has minimal browser support */

    border-radius: 12px;
    font-weight: 600;
    height: 60px;
  }
  .brand {
    width: 122px;
    height: 16px;
  }
  .unlogin-desktop {
    display: none;
  }
  .avatar-mobile {
    display: block;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    object-fit: cover;
  }
  .hamburger-menu {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .header .user-icon {
    display: flex;
    width: 24px;
  }

  .user-icon {
    transition-duration: 0.3s;
    width: 24px;
    height: 24px;
  }

  .header {
    width: 100vw;
    height: 60px;
    padding: 0 25px;
    /* margin-top: 50px; */

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .header h1 {
    margin-top: 0;
    font-size: 16px;
    line-height: 24px;
    color: #ffffff;
    display: flex;
    align-items: flex-end;
  }

  .header p {
    font-size: 12px;
    line-height: 22px;
    color: #ffffff;
  }

  .profile,
  .profile-bg,
  .unlogin-desktop {
    display: none;
  }

  .dropdown {
    position: fixed;
    top: 60px;
    left: 0;
    z-index: 9999999;
    height: auto;
    width: 100vw;
    justify-content: space-evenly;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(150px);
    gap: 20px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 25px 20px;
  }

  .dropdown > .dropdown-item {
    font-weight: 600;
    font-size: 16px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #f2f2f2;
    text-decoration: none;
    border-bottom: 0.5px solid rgba(250, 250, 250, 0.5);
    padding-bottom: 12px;
    width: 100%;
  }

  .dropdown-item-login {
    width: 100%;
    background: #ffffff;
    color: #703893;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    padding: 10px 16px 9px;
    text-align: center;
    font-size: 14px;
    line-height: 150%;
    font-weight: 600;
  }

  .dropdown > .dropdown-item span {
    padding: 2px 5px;
    border-radius: 5px;
    background-color: #3f40d9;
    margin-left: 10px;
    font-style: normal;
    font-weight: 600;
    font-size: 10px;
    line-height: 150%;
    align-items: center;
    text-align: center;
    letter-spacing: 0.003em;
    color: #ffffff;
  }
}
</style>
