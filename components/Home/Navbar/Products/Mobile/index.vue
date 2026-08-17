<template>
  <section class="container">
    <section
      class="item-menu"
      @click="toggleProducts"
      :class="{
        divider: !menu,
      }"
    >
      <p>Products</p>
      <nuxt-img
        src="/icon/chevron-down-lang-white.svg"
        alt="ProductsIcon"
        height="6px"
        style="transition-duration: 0.3s"
        :class="{ chevron: menu }"
      />
    </section>
    <section class="product-container dropdown" v-show="menu">
      <section class="product-items" @click="redirect(1)">
        <img src="/icon/products/KunciPlay.png" />
        <h2>KunciPlay</h2>
      </section>
      <section class="product-items" @click="redirect(2)">
        <img src="/icon/products/KunciStore.png" />
        <h2>KunciStore</h2>
      </section>

      <section class="product-items" @click="redirect(3)">
        <img src="/icon/products/KunciStore.png" />
        <h2>KunciStore Dev</h2>
      </section>
      <section class="product-items" @click="redirect(4)">
        <img src="/icon/products/KunciNFT.png" />
        <h2>KunciNFT</h2>
      </section>
    </section>
    <!-- <img :src="chevronIcon" alt="ProductsIcon" height="6px" /> -->
  </section>
</template>

<script>
export default {
  // data: () => {
  //   return {
  //     showProduct: false,
  //   };
  // },
  computed: {
    menu() {
      return this.$store.state.navbar.data.modalProductsMobile;
    },
  },
  methods: {
    toggleProducts() {
      if (this.menu) {
        return this.$store.commit("navbar/closeModalProductsMobile");
      }
      this.$store.commit("navbar/openModalProductsMobile");
    },
    redirect(number) {
      switch (number) {
        case 1:
          window.open(process.env.KUNCI_PLAY, "_blank").focus();
          break;
        case 2:
          window.open(process.env.KUNCI_STORE, "_blank").focus();
          break;
        case 3:
          window.open(process.env.KUNCI_STORE_DEV, "_blank").focus();
          break;
        case 4:
          window.open(process.env.KUNCI_NFT_URL, "_blank").focus();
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
  padding-bottom: 12px;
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

.product-items > img {
  width: 24px;
  height: 24px;
  border-radius: 5px;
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
  gap: 20px;
  margin-top: 10px;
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
