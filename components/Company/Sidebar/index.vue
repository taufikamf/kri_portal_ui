<template>
  <section class="sidebar">
    <section>
      <NuxtLink
        v-for="menu in menus"
        :key="menu.name"
        :to="localePath('/' + menu.name)"
        :style="
          $route.name.substring(0, $route.name.length - 5) === menu.name
            ? 'color:#A692ED; font-weight:600;'
            : 'color:#fff'
        "
      >
        {{ menu.label }}
      </NuxtLink>
    </section>
  </section>
</template>
<script>
export default {
  data: () => ({
    menus: [
      {
        name: "about-us",
        label: "About Us",
      },
      {
        name: "privacy-policy",
        label: "Privacy Policy",
      },
      {
        name: "terms-n-condition",
        label: "Terms & Condition",
      },
      {
        name: "legal-statement",
        label: "Legal Statement",
      },
    ],
  }),
};
</script>

<style scoped>
.sidebar > section {
  padding: 20px;
  background: #27303f;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 230px;
}

.sidebar a {
  color: #fff;
  text-decoration: none;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  transition: 300ms;
}

.sidebar a:hover {
  opacity: 0.7;
}

.nuxt-link-active {
  color: #a692ed !important;
  font-weight: 600;
}

@media only screen and (max-width: 640px) {
  .sidebar {
    display: flex;
  }

  .sidebar > section {
    min-width: auto;
    width: 100%;
  }

  .sidebar a {
    font-size: 14px;
  }
}
</style>
