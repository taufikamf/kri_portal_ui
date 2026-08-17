<template>
  <section class="container">
    <section
      class="products"
      @mouseenter="open"
      style="cursor: pointer; position: relative"
    >
      <section class="item-menu">Products</section>
      <nuxt-img
        src="/icon/chevron-down-lang-white.svg"
        alt="ProductsIcon"
        height="6px"
        style="transition-duration: 0.3s"
        :class="{ chevron: modal }"
      />
    </section>
    <section
      class="product-container"
      :class="[{ hidden: !modal }, { dashboard: isDashboard }]"
      @mouseleave="close"
    >
      <Triangle class="triangle" />
      <section class="product-items" @click="redirect(1)">
        <nuxt-img src="/icon/products/KunciPlay.png" alt="KunciPlay" />
        <section>
          <h2>KunciPlay</h2>
          <p>Crypto-based entertainment inside your pocket.</p>
        </section>
      </section>
      <section class="product-items" @click="redirect(2)">
        <nuxt-img src="/icon/products/KunciStore.png" alt="KunciStore" />

        <section>
          <h2>KunciStore</h2>
          <p>Discover the wide variety, early rising, and top-notch apps!</p>
        </section>
      </section>

      <section class="product-items" @click="redirect(3)">
        <nuxt-img src="/icon/products/KunciStoreDev.png" alt="KunciStoreDev" />

        <section>
          <h2>KunciStore Dev</h2>
          <p>Build your projects with the latest blockchain technology.</p>
        </section>
      </section>
      <section class="product-items" @click="redirect(4)">
        <nuxt-img src="/icon/products/KunciNFT.png" alt="KunciNFT" />
        <section>
          <h2>KunciNFT</h2>
          <p>A self-sustained, transparent, and exclusive NFT marketplace.</p>
        </section>
      </section>
    </section>
  </section>
</template>

<script>
import Triangle from "@/components/Svgs/Triangle/index.vue";
export default {
  components: {
    Triangle,
  },
  computed: {
    isDashboard() {
      return this?.$route?.name?.substring(0, 10) === "dashboard_";
    },
    modal() {
      return this.$store.state.navbar.data.modalProducts;
    },
    chevronIcon() {
      if (this.$store.state.navbar.data.modalProducts) {
        return "/icon/chevron-up-white.svg";
      }
      return "/icon/chevron-down-lang-white.svg";
    },
  },
  methods: {
    open() {
      this.$store.commit("navbar/openModalProducts");
    },
    close() {
      this.$store.commit("navbar/closeModalProducts");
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
/* .chevron:hover {
  --tw-rotate: 180deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y))
    rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
    scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
} */

.container {
  position: relative;
}
.products {
  display: flex;
  align-items: center;
  gap: 10px;
}
.product-items > img {
  width: 60px;
  border-radius: 12px;
}
.hidden {
  display: none !important;
}
.triangle {
  position: absolute;
  top: -14px;
  left: 32px;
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
.product-items {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 25px;
  cursor: pointer;
  transition-duration: 0.3s;
}

.product-items:hover {
  transform: scale(1.1);
}
h2 {
  font-size: 16px;
  font-weight: 500;
  line-height: 150%;
}

p {
  font-size: 12px;
  line-height: 150%;
  color: #cecece;
}
.dashboard {
  top: 100px !important;
}

.product-container {
  width: 690px;
  position: absolute;
  top: 75px;
  border-radius: 8px;
  padding: 40px;
  background: #323d4d;
  display: grid;
  grid-template-columns: 2fr 2fr;
  gap: 20px;
  left: 0;
  z-index: 99;
}
</style>
