<i18n>
{
  "en": {
    "Dapatkan KUNCI Coin": "Get KUNCI Coin"
  },
  "id": {
    "Dapatkan KUNCI Coin": "Dapatkan KUNCI Coin"
  }
}
</i18n>

<template>
  <section class="modal-mitra" v-if="isShow.dropdown">
    <section
      class="modal-mitra-bg"
      v-show="isShow.dropdown"
      @click="isShow.dropdown = false"
    />

    <div class="card-mitra">
      <div class="card-mitra-header">
        <h1>{{ $t("Dapatkan KUNCI Coin") }}</h1>
        <nuxt-img
          src="/icon/white-close.svg"
          alt="Close"
          @click="isShow.dropdown = false"
        />
      </div>

      <div class="card-mitra-body">
        <section
          v-for="exchange in exchanges"
          :key="exchange.code"
          @click="() => exchangeRedirect(exchange.url)"
        >
          <nuxt-img
            :src="`/icon/${exchange.code}-dropdown.svg`"
            :alt="exchange.code"
          />
        </section>
      </div>
    </div>
  </section>
</template>

<script>
import exchangesData from "@/constants/exchanges";

export default {
  props: ["isShow"],
  data: () => ({
    exchanges: [],
  }),
  methods: {
    exchangeRedirect(link) {
      window.open(link, "_blank");
    },
  },
  created() {
    this.exchanges = exchangesData;
  },
};
</script>

<style scoped>
.modal-mitra {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 99999;

  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-mitra-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100001;
}

.card-mitra {
  width: 1180px;
  background: #27303f;
  z-index: 100002;
  border-radius: 10px;
  overflow: hidden;
}

.card-mitra > .card-mitra-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  background: #303b4d;
  padding: 20px;
}

.card-mitra > .card-mitra-header > h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-mitra > .card-mitra-header > img {
  cursor: pointer;
  transition: 300ms;
}

.card-mitra > .card-mitra-header > img:hover {
  opacity: 0.7;
}

.card-mitra > .card-mitra-body {
  padding: 20px;
  background: #27303f;

  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.card-mitra > .card-mitra-body > section {
  padding: 20px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.card-mitra > .card-mitra-body > section:hover {
  background: #303b4d;
}

.card-mitra > .card-mitra-body > section > img {
  height: 25px;
}

@media only screen and (max-width: 640px) {
  .card-mitra {
    width: calc(100vw - 50px);
  }

  .card-mitra > .card-mitra-body {
    grid-template-columns: repeat(1, 1fr);
    overflow-y: auto;
    height: 65vh;
    padding: 0;

    gap: 0;
  }

  .card-mitra > .card-mitra-body > section {
    border-radius: 0;
    padding: 20px;
    border-bottom: 0.5px solid #343f52;
  }
}
</style>
