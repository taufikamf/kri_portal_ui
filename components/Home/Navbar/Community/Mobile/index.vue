<template>
  <section class="container">
    <section
      class="item-menu"
      @click="toggleProducts"
      :class="{
        divider: !menu,
      }"
    >
      <p>Community</p>
      <img
        src="/icon/chevron-down-lang-white.svg"
        alt="ProductsIcon"
        height="6px"
        style="transition-duration: 0.3s"
        :class="{ chevron: menu }"
      />
    </section>
    <section class="product-container dropdown" v-show="menu">
      <section
        class="product-items"
        @click="() => this.$router.push(localePath('/'))"
      >
        <img src="/icon/navbar/home-navbar-active.svg" />

        <h2>Community</h2>
      </section>
      <section
        class="product-items"
        @click="() => this.$router.push(localePath('/news'))"
      >
        <img src="/icon/navbar/news-navbar-active.svg" />

        <h2>News</h2>
      </section>

      <section
        class="product-items"
        @click="() => this.$router.push(localePath('/events'))"
      >
        <img src="/icon/navbar/event-navbar-active.svg" />

        <h2>Event</h2>
      </section>
    </section>
    <!-- <img :src="chevronIcon" alt="ProductsIcon" height="6px" /> -->
  </section>
</template>

<script>
export default {
  computed: {
    menu() {
      return this.$store.state.navbar.data.modalCommunityMobile;
    },
  },
  methods: {
    toggleProducts() {
      if (this.menu) {
        return this.$store.commit("navbar/closeModalCommunityMobile");
      }
      this.$store.commit("navbar/openModalCommunityMobile");
    },
  },
};
</script>

<style scoped>
.chevron {
  transition-duration: 0.3s;
  rotate: 180deg;
}
.item-menu > p {
  font-size: 16px;
}
.container {
  width: 100%;
}

.divider {
  padding-bottom: 12px;
  border-bottom: 0.5px solid rgba(250, 250, 250, 0.5);
}

.product-items:last-child {
  border-bottom: 0.5px solid rgba(250, 250, 250, 0.5);
  padding-bottom: 10px;
}
.item-menu {
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
}

.product-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}

.product-items > img {
  width: 16px;
  height: 16px;
  border-radius: 8px;
}
.product-items > h2 {
  font-size: 14px;
  font-weight: 400;
  color: #cecece;
}
.product-items {
  display: flex;
  flex-direction: row;
  gap: 10px;
  align-items: center;
}
.product-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dropdown {
  animation: growDown 300ms ease-in-out;
}

@keyframes growDown {
  0% {
    opacity: 0;
    transform: rotateX(-90deg);
  }
  50% {
    transform: rotateX(-20deg);
  }
  100% {
    opacity: 1;
    transform: rotateX(0deg);
  }
}
</style>
