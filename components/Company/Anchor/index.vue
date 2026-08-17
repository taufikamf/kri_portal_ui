<i18n>
{
  "en": {
    "Balik ke atas": "Back to top"
  },
  "id": {
    "Balik ke atas": "Balik ke atas"
  }
}
</i18n>

<template>
  <section class="anchor">
    <a @click="scrollToTop" class="desktop">
      <nuxt-img src="/icon/anchor-up.png" alt="Balik ke atas" />
    </a>
    <a @click="scrollToTop" class="mobile">
      <nuxt-img src="/icon/anchor-up.png" alt="Balik ke atas" />
    </a>
  </section>
</template>
<script>
export default {
  methods: {
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
  },
};
</script>

<style scoped>
.anchor {
  height: 100px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  text-decoration: none;
  position: fixed;
  bottom: 18%;
  z-index: 1000;
  right: 5%;
}

.desktop {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 10px;
  transition: 300ms;
  cursor: pointer;
  text-decoration: none;
}

.desktop:hover {
  opacity: 0.7;
}

.anchor img {
  height: 44px;
  width: 44px;
}

.anchor p {
  color: #fff;
}

.mobile {
  display: none;
}

@media only screen and (max-width: 640px) {
  .mobile {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;
    position: fixed;
    bottom: 10%;
    z-index: 1000;
    right: 10px;
  }

  .desktop {
    display: none;
  }

  .anchor p {
    margin-top: 10px;
    font-size: 14px;
  }
}
</style>
