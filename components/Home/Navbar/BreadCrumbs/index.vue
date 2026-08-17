<template>
  <section class="bread-crumb">
    <section class="breadcrumbs-item" :class="{ detail: slug }">
      <div @click="toggleActive(1)">
        <img
          :src="`/icon/navbar/home-navbar${active === 1 ? '-active' : ''}.svg`"
        />
        <!-- :src="`/icon/${exchange.code}-logo.svg`" -->

        <p :class="{ aktif: active == 1 }" class="items">Community</p>
      </div>
      <div @click="toggleActive(2)">
        <img
          :src="`/icon/navbar/news-navbar${active === 2 ? '-active' : ''}.svg`"
        />

        <p :class="{ aktif: active == 2 }" class="items">News</p>
      </div>
      <div @click="toggleActive(3)">
        <img
          :src="`/icon/navbar/event-navbar${active === 3 ? '-active' : ''}.svg`"
        />
        <p :class="{ aktif: active == 3 }" class="items">Event</p>
      </div>
    </section>
  </section>
</template>

<script>
export default {
  data: () => {
    return {
      active: null,
    };
  },
  props: ["slug"],
  created() {
    if (
      this.$route.name.substring(0, this.$route.name.length - 5) === "index"
    ) {
      this.active = 1;
    }
    if (
      this.$route.name.substring(0, this.$route.name.length - 5) === "news" ||
      this.$route.name.substring(0, this.$route.name.length - 5) ===
        "news-detail-slug"
    ) {
      this.active = 2;
    }
    if (
      this.$route.name.substring(0, this.$route.name.length - 5) === "events" ||
      this.$route.name.substring(0, this.$route.name.length - 5) ===
        "events-detail-slug"
    ) {
      this.active = 3;
    }

    // console.log(
    //   this.$route.name.substring(0, this.$route.name.length - 5),
    //   "routes name page"
    // );
    // console.log(this.$route, "name routes");
  },
  methods: {
    toggleActive(number) {
      this.active = number;
      switch (number) {
        case 1:
          this.$router.push(this.localePath("/"));
          break;
        case 2:
          this.$router.push(this.localePath("/news"));
          break;
        case 3:
          this.$router.push(this.localePath("/events"));
          break;
        default:
          break;
      }
    },
  },
};
</script>

<style scoped>
.detail {
  margin-top: 10px !important;
}
.bread-crumb {
  font-family: "Poppins", sans-serif;
  width: 100%;
  overflow-x: hidden;
  z-index: 99;
  background: transparent !important;
  border-bottom: 1px solid #3a3a3a;
}
.breadcrumbs-item {
  display: flex;
  flex-direction: row;
  gap: 25px;
  width: 1180px;
  margin: 0 auto;
  margin-top: 100px;
  padding-bottom: 10px;
}
.breadcrumbs-item > div {
  display: flex;
  flex-direction: row;
  gap: 10px;
  cursor: pointer;
}

.breadcrumbs-item > div > img {
  width: 20px;
  height: 20px;
}

.breadcrumbs-item > div > p {
  font-size: 14px;
}

.items {
  color: #777777;
}
.aktif {
  color: #fff;
}
@media only screen and (max-width: 640px) {
  .bread-crumb {
    display: none;
  }
}
</style>
