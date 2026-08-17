<i18n>
{
  "en": {
    "Tetap terhubung dan dapatkan info terbaru KunciCoin": "Stay connected and keep updated about KunciCoin"
  },
  "id": {
    "Tetap terhubung dan dapatkan info terbaru KunciCoin": "Tetap terhubung dan dapatkan info terbaru KunciCoin"
  }
}
</i18n>

<template>
  <section class="container-telegram">
    <section>
      <h1>Official Telegram Kunci</h1>
      <p>{{ $t("Tetap terhubung dan dapatkan info terbaru KunciCoin") }}</p>

      <section class="cards">
        <Card title="Global 🌎" link="https://t.me/kunciglobalofficial" />
        <Card title="China 🇨🇳" link="https://t.me/kuncichinese" />
        <Card title="Indonesia 🇮🇩" link="https://t.me/kunciofficial" />
      </section>
    </section>
  </section>
</template>

<script>
import Card from "./Card";

export default {
  name: "Telegram",
  components: {
    Card,
  },
};
</script>

<style scoped>
.container-telegram {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  overflow-x: hidden;
  background: url("~/static/illustration/telegram-accent.svg"),
    linear-gradient(90.14deg, #2c1069 0.95%, #1a123f 99.96%);
  background-position: right top;
  background-repeat: no-repeat;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  display: flex;
  overflow: hidden;
  z-index: 99;
  margin-bottom: 100px;
  margin-top: 60px;
}

.container-telegram > section {
  width: 100%;

  padding-top: 50px;
  padding-bottom: 41px;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.container-telegram > section > h1 {
  font-size: 30px;
  line-height: 150%;
  text-align: center;
  font-weight: 500;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.container-telegram > section > p {
  margin-top: 10px;
  font-weight: 300;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}

.container-telegram .cards {
  display: flex;
  margin-top: 30px;
  gap: 20px;
}
@media only screen and (max-width: 640px) {
  .container-telegram {
    width: calc(100vw - 50px);
    overflow-x: hidden;

    margin: 0 25px;
    border-radius: 16px;
  }

  .container-telegram > section {
    padding: 25px;
  }

  .container-telegram > section > h1 {
    font-weight: 500;
    font-size: 18px;
  }

  .container-telegram > section > p {
    text-align: center;
    font-size: 14px;
  }

  .container-telegram .cards {
    flex-direction: column;
    width: 100%;
  }
}
</style>
