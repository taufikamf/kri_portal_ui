<template>
  <section class="container" @mouseenter="open">
    <section class="products" @click="toggle" style="cursor: pointer">
      <p class="item-menu">Community</p>
      <img
        src="/icon/chevron-down-lang-white.svg"
        alt="CommunityChevron"
        height="6px"
        style="transition-duration: 0.3s"
        :class="{ chevron: modal }"
      />
    </section>
    <section
      class="community-container"
      :class="[{ hidden: !modal }, { dashboard: isDashboard }]"
      @mouseleave="close"
    >
      <Triangle class="triangle" />
      <section class="community-items">
        <section class="menus" @click="toggleMenu(1)">
          <div>
            <Home class="icon" />
            <span class="title">Community</span>
          </div>
        </section>
        <section class="menus" @click="toggleMenu(2)">
          <div>
            <News class="icon" />
            <span class="title">News</span>
          </div>
        </section>
        <section class="menus" @click="toggleMenu(3)">
          <div>
            <Event class="icon" />
            <span class="title">Event</span>
          </div>
        </section>
      </section>
    </section>
  </section>
</template>

<script>
import Triangle from "@/components/Svgs/Triangle/index.vue";
import Home from "@/components/Svgs/Home";
import News from "@/components/Svgs/News";
import Event from "@/components/Svgs/Event";

export default {
  components: {
    Triangle,
    Home,
    News,
    Event,
  },
  computed: {
    isDashboard() {
      return this?.$route?.name?.substring(0, 10) === "dashboard_";
    },
    modal() {
      return this.$store.state.navbar.data.modalCommunity;
    },
    chevronIcon() {
      if (this.$store.state.navbar.data.modalCommunity) {
        return "/icon/chevron-up-white.svg";
      }
      return "/icon/chevron-down-lang-white.svg";
    },
  },
  methods: {
    toggle() {
      if (this.modal) return this.$store.commit("navbar/closeModalCommunity");
      this.$store.commit("navbar/openModalCommunity");
    },

    open() {
      this.$store.commit("navbar/openModalCommunity");
    },
    close() {
      this.$store.commit("navbar/closeModalCommunity");
    },
    toggleMenu(number) {
      switch (number) {
        case 1:
          this.$router.push(this.localePath("/"));
          this.$store.commit("navbar/closeModalCommunity");
          break;
        case 2:
          this.$router.push(this.localePath("/news"));
          this.$store.commit("navbar/closeModalCommunity");

          break;
        case 3:
          this.$router.push(this.localePath("/events"));
          this.$store.commit("navbar/closeModalCommunity");
          break;

        default:
          break;
      }
    },
  },
};
</script>

<style scoped>
.chevron {
  transition-duration: 0.3s;
  rotate: 180deg;
}
.icon {
  width: 16px;
}
.title {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
}
.container {
  position: relative;
}
.products {
  display: flex;
  align-items: center;
  gap: 10px;
}
.community-items > img {
  width: 60px;
  border-radius: 12px;
}
.hidden {
  display: none !important;
}
.triangle {
  position: absolute;
  top: -14px;
  right: 8px;
}
.item-menu {
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
}

.item-menu:hover {
  color: #cecece;
}
.items-row {
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  gap: 40px;
}
.community-items {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 240px;
}

h2 {
  font-size: 16px;
  font-weight: 500;
  line-height: 150%;
}

p {
  font-size: 12px;
  line-height: 150%;
  color: #fff;
}

.community-container {
  width: 240px;
  position: absolute;
  top: 75px;
  right: 0;
  border-radius: 8px;
  padding: 20px;
  background: #323d4d;
  display: flex;
  flex-direction: column;
  z-index: 99;
}

.menus {
  display: flex;
  flex-direction: row;
  width: 100%;

  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.menus > * {
  color: #fff;
}
.menus > div {
  display: flex;
  gap: 10px;
  align-items: center;
}
.menus > *:hover {
  color: #cecece;
}
.menus-item {
  display: flex;
  gap: 10px;
  color: #000;
  justify-content: space-between;
  cursor: pointer;
}
.menus-item {
  display: flex;
  gap: 10px;
}

.dashboard {
  top: 100px !important;
}

.menus-item > img {
  width: 16px;
  height: 16px;
}
</style>
