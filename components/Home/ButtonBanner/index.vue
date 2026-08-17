<i18n>
{
  "en": {
    "Gabung Sekarang": "Join Now",
    "Dapatkan KUNCI coin": "Get KUNCI coin"
  },
  "id": {
    "Gabung Sekarang": "Gabung Sekarang",
    "Dapatkan KUNCI coin": "Dapatkan KUNCI coin"
  }
}
</i18n>

<template>
  <section class="button-banner">
    <!-- <a href="#card"><button class="button-pelajari">Pelajari</button></a> -->
    <div class="dropdown-kunci">
      <nuxt-link :to="localePath('/register')"
        ><button class="button-kunci">
          {{ $t("Gabung Sekarang") }}
        </button></nuxt-link
      >
      <button
        class="button-pelajari"
        @click="isShow.dropdown = !isShow.dropdown"
      >
        {{ $t("Dapatkan KUNCI coin") }}
      </button>
    </div>
  </section>
</template>

<script>
import exchangesData from "@/constants/exchanges";
import { Fragment } from "vue-fragment";

export default {
  name: "ButtonBanner",
  props: ["isShow"],
  components: {
    Fragment,
  },
  data: () => ({
    exchanges: [],
  }),
  created() {
    this.exchanges = exchangesData;
  },
};
</script>

<style scoped>
.button-banner {
  display: flex;
  align-items: flex-end;
  flex-direction: row;
  margin-top: 40px;
  margin-bottom: 30px;
}

.button-pelajari {
  font-family: "Poppins", sans-serif;
  cursor: pointer;
  height: 48px;
  width: 201px;
  left: 0px;
  top: 0px;
  border-radius: 8px;
  padding: 12px, 20px, 12px, 20px;
  background: transparent;
  border: 0.5px solid #ffffff;
  margin-left: 20px;
  color: #fff;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
}

.button-pelajari:hover {
  opacity: 0.7;
}

.button-kunci {
  font-family: "Poppins", sans-serif;
  cursor: pointer;
  height: 48px;
  width: 182px;
  left: 200px;
  top: 0px;
  border-radius: 8px;
  padding: 12px, 15px, 12px, 15px;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  color: #703893;
  border: none;
  transition: 300ms;
  display: flex;
  align-items: center;
  justify-content: center;
}

.button-kunci > img {
  transition: 300ms;
}

.button-kunci:hover {
  opacity: 0.7;
}

.dropdown-kunci {
  display: flex;
  align-items: center;
}

.dropdown-kunci a {
  text-decoration: none;
}

.dropdown-kunci > div {
  width: 100%;
  background-color: #fff;
  position: absolute;
  top: calc(48px + 17px);
  right: 0;
  border-radius: 8px;

  padding: 15px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
}

.dropdown-kunci > div img {
  cursor: pointer;
  height: 24px;
}

.triangle-dropdown {
  position: absolute;
  width: 12px;
  height: 12px;

  right: 20px;
  top: -14px;
}

@media only screen and (max-width: 640px) {
  .button-banner {
    margin-bottom: 0px;
  }

  .button-banner > * {
    width: 100%;
  }

  .button-kunci {
    width: 100%;
    margin-top: 30px;
  }

  .button-pelajari {
    width: 100%;
    margin-top: 20px;
    margin-left: 0;
  }

  .dropdown-kunci a {
    width: 100%;
  }

  .dropdown-kunci {
    flex-direction: column;
  }

  .dropdown-kunci > div {
    top: calc(48px + 40px);
  }
}
</style>
