<i18n>
{
  "en": {
    "Home": "Home",
    "News": "News",
    "Artikel": "Article"
  },
  "id": {
    "Home": "Home",
    "News": "News",
    "Artikel": "Artikel"
  }
}
</i18n>

<template>
  <section class="breadcrumbs">
    <Fragment v-for="(menu, index) in menus" :key="menu.label">
      <nuxt-link
        :to="index === menus.length - 1 ? $route.path : menu.path"
        :style="index === menus.length - 1 && 'color:#cecece'"
        >{{ $t(menu.label) }}</nuxt-link
      >
      <img
        src="/icon/arrow-breadcrumb.svg"
        alt="Breadcrumbs"
        v-if="!(index === menus.length - 1)"
      />
    </Fragment>
  </section>
</template>

<script>
import { Fragment } from "vue-fragment";

export default {
  components: {
    Fragment,
  },
  props: ["menus"], // menus="[{label: 'Home', path: '/'}]",
};
</script>

<style scoped>
.breadcrumbs {
  display: flex;
  align-items: center;
}

.breadcrumbs a {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #a692ed;
  text-decoration: none;
}
@media only screen and (max-width: 640px) {
  .breadcrumbs a {
    font-size: 12px;
    line-height: 150%;
  }
}
</style>
