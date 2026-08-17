<i18n>
{
  "en": {
    "Akun Saya": "My Account",
    "Daftar": "Register"
  },
  "id": {
    "Akun Saya":"Akun Saya",
    "Daftar": "Daftar"
  }
}
</i18n>

<template>
  <Fragment>
    <section
      class="profile-bg fixed m-hidden"
      @click="isShowMenu = false"
      :style="{
        display: isShowMenu && showHead ? 'block' : 'none',
      }"
    />

    <section
      class="dropdown fixed d-hidden"
      v-if="$auth.loggedIn"
      v-show="isShowMenu && showHead"
    >
      <nuxt-link to="/dashboard" class="dropdown-item">Akun saya</nuxt-link>
      <nuxt-link to="/staking-education" class="dropdown-item"
        >Staking KUNCI <span> Baru</span>
      </nuxt-link>
      <div @click="onLogout" class="dropdown-item">Logout</div>
    </section>
    <section class="dropdown fixed" v-else v-show="isShowMenu && showHead">
      <nuxt-link to="/login" class="dropdown-item">Login</nuxt-link>
      <nuxt-link to="/staking-education" class="dropdown-item"
        >Staking KUNCI <span>Baru</span></nuxt-link
      >
      <nuxt-link to="/register" class="dropdown-item">Register</nuxt-link>
    </section>

    <header class="header fixed" :class="{ 'header-hidden': !showHead }">
      <section>
        <h1 @click="toHomePage">
          DoyanRebahan
          <p>.com</p>
        </h1>

        <section class="profile flex relative" v-if="$auth.loggedIn">
          <nuxt-link to="/staking-education"
            >Staking Kunci <img src="/icon/baru.svg" alt="Staking Kunci"
          /></nuxt-link>
          <img
            :src="$auth.user.avatar || '/img/avatar-default.png'"
            draggable="false"
            alt="avatar"
            class="avatar"
            @click="isShowMenu = !isShowMenu"
          />
          <section
            class="profile-menu-bg absolute"
            :style="{ display: isShowMenu && showHead ? 'flex' : 'none' }"
          />
          <section
            class="profile-menu-float absolute flex justify-between"
            :style="{ display: isShowMenu && showHead ? 'flex' : 'none' }"
          >
            <img
              src="/icon/profile-menu/triangle.svg"
              alt="Menu"
              class="triangle absolute"
            />
            <section
              class="menu-float-item"
              @click="$router.push({ path: '/dashboard/info-akun' })"
            >
              <img src="/icon/profile-menu/user.svg" alt="Akun Saya" />
              <p>{{ $t("Akun Saya") }}</p>
            </section>

            <section class="menu-float-item" @click="onLogout">
              <img src="/icon/profile-menu/key.svg" alt="Keluar" />
              <p>Keluar</p>
            </section>
          </section>
        </section>

        <section class="unlogin-desktop m-hidden" v-else>
          <nuxt-link to="/staking-education"
            >Staking Kunci <img src="/icon/baru.svg" alt="Staking Kunci"
          /></nuxt-link>
          <nuxt-link to="/login">Login</nuxt-link>
          <nuxt-link to="/register">{{ $t("Daftar") }}</nuxt-link>
        </section>

        <img
          :src="`/icon/${isShowMenu ? 'close' : 'burger'}.svg`"
          alt="menu"
          class="user-icon d-hidden"
          @click="onClickUserIcon"
        />
      </section>
    </header>
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import axios from "axios";

export default {
  components: {
    Fragment,
  },
  data: () => ({
    isShowMenu: false,
    showHead: true,
    lastScrollPosition: 0,
  }),
  methods: {
    onClickUserIcon() {
      this.isShowMenu = !this.isShowMenu;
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
    toHomePage() {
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
        return;
      }
      this.showHead = currentScrollPosition < this.lastScrollPosition;
      this.isShowMenu = !(currentScrollPosition < this.lastScrollPosition);
      this.lastScrollPosition = currentScrollPosition;
    },
  },
  mounted() {
    window.addEventListener("scroll", this.onScroll);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll);
  },
};
</script>

<style scoped>
.triangle {
  top: -30px;
  right: 40px;
}

.avatar {
  cursor: pointer;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.profile {
  gap: 30px;
}

.profile-menu-float {
  left: 31px;
  top: 70px;
  width: 240px;
  height: 120px;

  background: var(--grayscale-10);
  border-radius: 20px;
  z-index: 99;
  color: black;
  padding: 30px 24px;
  flex-direction: column;
}

.profile-menu-bg {
  left: 31px;
  top: 70px;
  width: 240px;
  height: 120px;
  z-index: 90;
  border-radius: 20px;
}

.profile-bg {
  width: 100vw;
  height: 100vh;
  z-index: 96;
}

.unlogin-desktop {
  display: flex;
  gap: 40px;
}
.unlogin-desktop p {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
}
.profile a:first-child,
.unlogin-desktop a:first-child {
  display: flex;
  align-items: center;
  gap: 10px;
}
.profile a:first-child,
.unlogin-desktop a:first-child,
.unlogin-desktop a:nth-child(2) {
  color: var(--grayscale-10);
  text-decoration: none;
}
.unlogin-desktop a:last-child {
  text-decoration-line: underline;
  color: var(--text-link);
}

.header {
  top: 0;
  width: 100vw;
  height: 84px;
  background: linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.15)
  );
  backdrop-filter: blur(150px);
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

.header > section > h1 {
  font-size: 16px;
  line-height: 24px;
  color: var(--grayscale-10);
  display: flex;
  align-items: flex-end;
  cursor: pointer;
}

.header > section > h1 > p {
  font-size: 12px;
  line-height: 22px;
  color: var(--grayscale-10);
}

.header a {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.02em;
  text-decoration-line: underline;
  color: var(--text-link);
  transition: 300ms;
}

.header a:hover {
  opacity: 0.7;
}

.menu-float-item {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #333333;
  z-index: 100;
}

.menu-float-item img {
  height: 16px;
  width: 16px;
}

.menu-float-item p {
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
}

.menu-float-item:hover {
  color: black;
}
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .profile {
    display: none;
  }

  .unlogin-desktop {
    display: none;
  }

  .header .user-icon {
    display: flex;
    width: 25px;
  }

  .header {
    width: 100vw;
    height: 60px;
    padding: 0 25px;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .header h1 {
    margin-top: 0;
    font-size: 16px;
    line-height: 24px;
    color: var(--grayscale-10);
    display: flex;
    align-items: flex-end;
  }

  .header p {
    font-size: 12px;
    line-height: 22px;
    color: var(--grayscale-10);
  }

  .dropdown {
    left: 0;
    z-index: 9999999;
    height: 126px;
    width: 100vw;
    justify-content: space-evenly;
    background: linear-gradient(
      0deg,
      rgba(255, 255, 255, 0.15),
      rgba(255, 255, 255, 0.15)
    );
    backdrop-filter: blur(150px);
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .dropdown > .dropdown-item {
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #f2f2f2;
    text-decoration: none;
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
    color: var(--grayscale-10);
  }
}
</style>
