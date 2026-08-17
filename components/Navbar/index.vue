<i18n>
{
  "en": {
    "Daftar": "Register",
    "Info Akun": "Account Info",
    "Keluar": "Logout",
    "Riwayat Pembayaran":"Payment History",
    "Sign In": "Sign In",
    "Setting": "My KunciID"

  },
  "id": {
    "Daftar":"Daftar",
    "Keluar": "Keluar",
    "Info Akun": "Info Akun",
    "Riwayat Pembayaran":"Riwayat Pembayaran",
    "Sign In": "Sign In",
    "Setting": "My KunciID"

  }
}
</i18n>

<template>
  <client-only>
    <div class="layout" id="navbar-component">
      <section
        class="profile-bg"
        v-on:click="modal = false"
        v-bind:style="{
          display: modal ? 'block' : 'none',
        }"
      />

      <div class="container">
        <section>
          <h1 class="brand-name">
            <section @click="toKunciCoin()">
              <img src="/icon/navbar/brand.png" class="brand" />
            </section>
          </h1>
        </section>

        <section>
          <section class="menu-list">
            <!-- <h1
            class="menu-item"
            v-for="menu in menus"
            :key="menu.label"
            @click="$router.push({ path: menu.href })"
          >
            {{ menu.label }}
          </h1> -->

            <!-- Kalo udah Login -->
            <!-- <Language /> -->

            <section class="profile" v-if="$auth.loggedIn">
              <Products />
              <Community />

              <nuxt-link :to="localePath('/staking-education')"
                >Staking Kunci
                <!-- <nuxt-img
                  :src="`/icon/${$i18n.locale == 'en' ? 'baru' : 'new'}.svg`"
                  alt="new"
                /> -->
                <!-- <nuxt-img src="/icon/baru.svg" /> -->
              </nuxt-link>

              <nuxt-link :to="localePath('/kunci-access')"
                >KunciAccess
                <nuxt-img
                  :src="`/icon/${$i18n.locale == 'en' ? 'baru' : 'new'}.svg`"
                  alt="new"
                />
              </nuxt-link>

              <a @click="toContactUs" class="dropdown-item">Contact Us</a>
              <!-- <Language /> -->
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
                v-bind:style="{ display: modal ? 'flex' : 'none' }"
              />
              <section
                class="profile-menu-float"
                v-bind:style="{ display: modal ? 'flex' : 'none' }"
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
                        :src="`/icon/profile-menu/users${
                          this.$route.path === '/dashboard' ? '-active' : ''
                        }.svg`"
                        alt="Info Akun"
                      />
                      <p
                        :style="{
                          color:
                            this.$route.path === '/dashboard' ? '#A692ED' : '',
                        }"
                      >
                        {{ $t("Info Akun") }}
                      </p>
                    </section>

                    <nuxt-img
                      :src="`/icon/chevron-right-${
                        this.$route.path =  == '/dashboard' ? 'active' : 'white'
                      }.svg`"
                      :style="{
                        height:
                          this.$route.path === '/dashboard' ? '20px' : '8px',
                      }"
                    />
                  </nuxt-link> -->

                  <nuxt-link
                    :to="localePath('/dashboard')"
                    class="menu-items-group"
                    style="display: none"
                  >
                    <section class="menu-items-group-section">
                      <nuxt-img
                        :src="`/icon/profile-menu/Folder${
                          this.$route.path === '/dashboard' ? '-active' : ''
                        }.svg`"
                        alt="Kamar Saya"
                      />
                      <!-- <p>{{ $t("Kamar Saya") }}</p> -->
                      <p>Kamar Saya</p>
                    </section>

                    <nuxt-img
                      :src="`/icon/chevron-right-white.svg`"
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
                  <Menu v-if="!$auth.user.is_lord" style="width: 100%" />
                  <Wallet v-if="!$auth.user.is_lord" class="mt-5" />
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
                        <nuxt-img src="/icon/kunci-id.svg" alt="MyKunciId" />
                        <!-- <MyKunci
            class="text-grayscale-10 w-4 h-4 hover:text-grayscale-50 duration-300" -->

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
            <!-- Kalo belum Login -->
            <Fragment v-else>
              <nuxt-link :to="localePath('/events')">Event</nuxt-link>
              <nuxt-link :to="localePath('/news')">News</nuxt-link>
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
                  alt="new"
                /> -->

                <!-- <nuxt-img src="/icon/baru.svg" /> -->
              </nuxt-link>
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
                  alt="new"
                />
              </nuxt-link>
              <nuxt-link :to="localePath('/dashboard')">Dashboard</nuxt-link>
              <!-- <Language /> -->
              <nuxt-link
                :to="localePath(isSignInLink)"
                class="button"
                style="color: #703893"
              >
                <p>{{ $t(isSignIn) }}</p>
              </nuxt-link>
            </Fragment>
          </section>

          <nuxt-img src="/icon/search.svg" alt="Search" class="m-icon" />
          <nuxt-img
            src="/icon/input/white-user.svg"
            alt="Profile"
            class="m-icon"
            @click="$router.push({ path: '/dashboard' })"
          />
        </section>
      </div>
    </div>
  </client-only>
</template>

<script>
import { Fragment } from "vue-fragment";
import Language from "../Home/Navbar/Language/index.vue";
import Wallet from "../Home/Navbar/Wallet/index.vue";
import axios from "axios";
import Products from "@/components/Home/Navbar/Products";
import Community from "@/components/Home/Navbar/Community";
import Menu from "@/components/KunciAccess/Menu";
import Triangle from "@/components/Svgs/Triangle/index.vue";
// import MyKunci from "@/Components/Svgs/MyKunciID.vue";

export default {
  name: "Navbar",
  components: {
    Fragment,
    Language,
    Wallet,
    Products,
    Community,
    Triangle,
    Menu,
    // MyKunci,
  },
  data: () => ({
    isShowMenu: false,
    menus: [],
  }),

  methods: {
    toContactUs() {
      window.location.href = `${process.env.KUNCI_COIN}/contact-us`;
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
      this.$router.push(this.localePath({ path: "/" }));
    },
    profile() {
      window.location.href = `${process.env.KUNCI_ID_URL}/dashboard`;
    },
    toKunciCoin() {
      window.location.href = `${process.env.KUNCI_COIN}`;
    },
    open() {
      this.$store.commit("navbar/openModalProfile");
    },
    close() {
      this.$store.commit("navbar/closeModalProfile");
    },

    toggleShowMenu() {
      if (this.modal) return this.$store.commit("navbar/closeModalProfile");
      this.$store.commit("navbar/openModalProfile");
    },
  },
  computed: {
    modal() {
      return this.$store.state.navbar.data.modalProfile;
    },
    isSignIn() {
      if (this?.$route?.name?.substring(0, 6) === "login_") {
        return "Daftar";
      }
      return "Sign In";
    },
    isSignInLink() {
      if (this?.$route?.name?.substring(0, 6) === "login_") {
        return "/register";
      }
      return "/login";
    },
  },
  // beforeMount() {
  //   // console.log(this.$route, "asdasd");
  //   console.log(this.$route.name.substring(0, 6), "asdasdasd");
  // },
};
</script>

<style scoped>
.kunci-id {
  color: #fff;
  width: 1rem;
  height: 1rem;
  /* <MyKunci
            class="text-grayscale-10 w-4 h-4 hover:text-grayscale-50 duration-300"  */
}
.brand {
  width: 160px;
  cursor: pointer;
}
.chevron {
  transition-duration: 0.3s;
  rotate: 180deg;
}
.username {
  display: flex;
  align-items: center;
  gap: 5px;
}
.menu-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}
.menu-container > .brand {
  width: 160px;
}
.triangle {
  position: absolute;
  top: -16px;
  right: 8px;
}
.layout {
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  );
  z-index: 9;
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
  text-decoration: none;
  color: #fff;
  font-size: 14px;
  line-height: 140%;
}

.container {
  height: 84px;
  color: #ffffff;
  font-family: "Poppins", sans-serif;
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}

.container > section:first-child {
  display: flex;
  align-items: center;
  height: 100%;
}

.container > section:first-child .brand-name a {
  display: flex;
  align-items: flex-end;
  cursor: pointer;
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
  text-decoration: none;
}

.container > section:first-child .brand-name a p {
  font-size: 12px;
  line-height: 22px;
  color: #ffffff;
}

.menu-list {
  height: 100%;
  display: flex;
  align-items: center;

  gap: 40px;
}
.menu-list a {
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  line-height: 140%;
  cursor: pointer;
}
.menu-list a:hover {
  color: #cecece;
}

.button a {
  color: black;
}

.profile .menu-list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* gap: 10px; */
  padding: 8px 10px;
  background: #27303f;
  border-radius: 60px;
  height: 48px;
  gap: 10px;
  cursor: pointer;
}
.avatar-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: row;
  gap: 10px;
}
.menu-item {
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  cursor: pointer;
}
.menu-float-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
  cursor: pointer;
  z-index: 100;
}
.menu-float-item a {
  text-decoration: none;
  display: flex;
  gap: 10px;
  text-align: center;
}

.menu-float-item a p {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #fff;
  text-decoration: none;
}
.menu-items-group-section > p {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
}

.button {
  display: flex;
  background: #ffffff;
  border-radius: 8px;
  /* width: 133px; */
  /* height: 48px; */
  border: none;
  color: #703893;
  cursor: pointer;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.02em;
  transition: all 300ms;
  align-items: center;
  padding: 10px 16px;
}
.button a {
}
.button:hover {
  opacity: 0.7;
}

.m-icon {
  display: none;
}

.dropdown-avatar {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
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
  text-overflow: ellipsis;
  overflow: hidden;
}

@media only screen and (max-width: 640px) {
  .brand {
    width: 122px;
  }
  .layout {
    display: none;
  }

  .menu-list {
    display: none;
  }

  .container > section:last-child {
    display: flex;
    gap: 10px;
  }

  .m-icon {
    display: block;
    width: 20px;
    height: 20px;

    align-self: center;
  }
}

/* Avatar */
.avatar {
  cursor: pointer;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  object-fit: cover;
}

.profile {
  position: relative;
  display: flex;
  gap: 30px;
  align-items: center;
}
.profile a {
  display: flex;
  align-items: center;
  gap: 10px;
}

.profile-menu-float {
  position: absolute;
  right: 0;
  top: 100px;
  width: 300px;
  /* height: 210px; */
  background: #323d4d;
  /* border: 0.5px solid #5b6068; */
  border-radius: 8px;
  z-index: 99;
  color: #ffffff;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 15px;
}

.profile-menu-bg {
  position: absolute;
  left: 350px;

  top: 75px;
  width: 260px;

  backdrop-filter: blur(20px);

  border-radius: 20px;
}

.menu-float-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
  cursor: pointer;
  z-index: 100;
}
.menu-items-group {
  display: flex;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
}
.menu-items-group-section {
  display: flex;
  gap: 10px;
  align-items: center;
}

.menu-float-item img {
  height: 16px;
  width: 16px;
}

.menu-float-item p {
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
}

.menu-float-item:hover {
  color: black;
}

.profile-bg {
  position: absolute;
  width: 100vw;
  height: 100vh;
  /* z-index: 96; */
  position: fixed;
}
</style>
