<template>
  <section class="language">
    <section class="desktop">
      <section style="cursor: pointer">
        <section
          class="language-list"
          @mouseenter="open"
          :style="
            modal
              ? 'border-bottom-left-radius:0;border-bottom-right-radius:0;'
              : ''
          "
        >
          <img :src="`/icon/${$i18n.locale}.svg`" :alt="$i18n.locale" />
          <p class="">{{ ($i18n.locale || "").toUpperCase() }}</p>
          <img
            src="/icon/chevron-down-lang-white.svg"
            alt="CommunityChevron"
            height="6px"
            style="transition-duration: 0.3s"
            :class="{ chevron: modal }"
          />
        </section>
      </section>
    </section>
    <section class="language-list-container" v-show="modal" @mouseleave="close">
      <Triangle class="triangle" />
      <nuxt-link
        :to="switchLocalePath(item.code)"
        v-for="item in [...$i18n.locales]"
        :key="item.code"
      >
        <section
          class="language-list-item"
          style="border-radius: 0"
          :style="{
            'border-bottom': item.code === 'en' ? '0.5px solid #27303F' : '',
          }"
        >
          <img :src="`/icon/${item.code}.svg`" />
          <p
            style="font-size: 14px; line-height: 140%; font-weight: 500px"
            class="dropdown-text"
          >
            {{ item.code.toUpperCase() }}
          </p>
        </section>
      </nuxt-link>
    </section>

    <nuxt-link
      :to="switchLocalePath(item.code)"
      v-for="item in $i18n.locales"
      :key="item.code"
      class="mobile"
    >
      <img :src="`/icon/${item.code}.svg`" />
      <p>{{ item.code.toUpperCase() }}</p>
    </nuxt-link>
  </section>
</template>

<script>
import Triangle from "@/components/Svgs/Triangle/index.vue";

export default {
  components: {
    Triangle,
  },
  computed: {
    modal() {
      return this.$store.state.navbar.data.modalLanguage;
    },
    chevronIcon() {
      if (this.modal) {
        return "/icon/chevron-up-white.svg";
      }
      return "/icon/chevron-down-lang-white.svg";
    },
  },
  methods: {
    toggle() {
      if (this.modal) return this.$store.commit("navbar/closeModalLanguage");
      this.$store.commit("navbar/openModalLanguage");
    },
    open() {
      this.$store.commit("navbar/openModalLanguage");
    },
    close() {
      this.$store.commit("navbar/closeModalLanguage");
    },
  },
};
</script>

<style scoped>
.chevron {
  transition-duration: 0.3s;
  rotate: 180deg;
}
.dropdown-text {
  color: #fff;
}
.dropdown-text:hover {
  color: #cecece;
}
.triangle {
  position: absolute;
  top: -14px;
  right: 8px;
}
.language {
  display: flex;
  flex-direction: column;
  height: 40px;
  position: relative;
  gap: 35px;
}

.language-list {
  width: 80px;
  height: 36px;
  display: flex;
  gap: 10px;
  background: transparent;
  color: #fff;
  padding: 8px 10px;
  border-radius: 8px;
  transition: 300ms;
  align-items: center;
}

.language-list-container {
  border-radius: 8px;
  width: 75px;
  background: #323d4d;
  z-index: 99;
  position: absolute;
  top: 75px;
}
.language-list-item {
  border-radius: 0px;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  padding: 10px;
  color: #fff;
}

.language-list:not(:first-child) {
  position: absolute;
}

.language-list:hover {
  opacity: 0.7;
}

.language a,
.language p {
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  line-height: 140%;
}

.language .desktop > a:last-child > .language-list {
  border-bottom-left-radius: 8px !important;
  border-bottom-right-radius: 8px !important;
}

.mobile {
  display: none;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 70px;
}

.mobile:not(:last-child) {
  border-right: 1px solid #fff;
}

.mobile p {
  color: #ffffff;
}

.mobile > img {
  width: 16px;
  height: 16px;
  object-fit: cover;
  object-position: center;
}

@media only screen and (max-width: 640px) {
  .desktop {
    display: none;
  }

  .language {
    display: flex;
    flex-direction: row;
    height: 20px;
    gap: 0px;
  }

  .mobile {
    display: flex;
  }
}
</style>
