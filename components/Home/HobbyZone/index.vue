<i18n>
{
  "en": {
    "Main Game": "Play Game",
    "Baca Manga": "Read Manga"
  },
  "id": {
    "Main Game": "Main Game",
    "Baca Manga": "Baca Manga"
  }
}
</i18n>

<template>
  <section class="container">
    <section class="hobby-list">
      <article class="card">
        <section
          :style="{
            background:
              'url(/icon/bg-hobby-games.png),linear-gradient(264.31deg, #27303F 0%, rgba(39, 48, 63, 0) 100%)',
          }"
          class="background"
        />
        <h1>{{ $t("Main Game") }}</h1>
        <h3>Coming Real Soon</h3>
        <img src="/icon/hobby-games.svg" alt="Main Games" />
      </article>
      <article class="card">
        <section
          class="background-2"
          :style="{
            background:
              'url(/icon/bg-hobby-comic.png),linear-gradient(264.31deg, #27303F 0%, rgba(39, 48, 63, 0) 100%)',
          }"
        />
        <h1>{{ $t("Baca Manga") }}</h1>
        <h3>Coming Real Soon</h3>
        <img src="/icon/hobby-comic.svg" alt="Baca Comic" />
      </article>
    </section>
  </section>
</template>

<style scoped>
.container {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  z-index: 99;
  margin: 80px auto 60px auto;
}

.container .title {
  font-weight: 600;
  font-size: 30px;
  line-height: 45px;
  letter-spacing: 0.03em;
  color: #ffffff;
  margin-bottom: 20px;
}

.hobby-list {
  display: flex;
  gap: 20px;
}

.card {
  display: flex;
  flex-direction: column;
  width: 580px;
  padding: 50px 40px 50px 40px;
  background: rgba(62, 63, 63, 0.5);
  /* box-shadow: 23.61px 48.8461px 73.2692px 40px rgba(23, 18, 43, 0.55); */
  backdrop-filter: blur(20.3526px);
  /* Note: backdrop-filter has minimal browser support */
  border-radius: 20px;
  position: relative;
}

.background {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  z-index: -1;
  border-radius: 20px;
  background-position: bottom !important;
  background-repeat: no-repeat !important;
}

.background-2 {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  z-index: -1;
  border-radius: 20px;
  background-position: bottom !important;
  background-repeat: no-repeat !important;
}

.card:hover {
  opacity: 0.7;
}

.card h1 {
  width: 350px;
  height: 60px;
  font-weight: 500;
  font-size: 30px;
  line-height: 150%;
  margin-bottom: -15px;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.card h3 {
  width: 350px;
  height: 24px;
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #04b200;
}

.card img {
  position: absolute;
  width: 240px;
  height: 240px;
  right: 0;
  top: -80px;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 100vw;
    padding: 0 25px;
    margin: 0 0 10px 0;
  }

  .container .title {
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #fafafa;
  }

  .background {
    background: url("/icon/bg-hobby-games-m.png"),
      linear-gradient(264.31deg, #27303f 0%, rgba(39, 48, 63, 0) 100%) !important;
  }

  .background-2 {
    background: url("/icon/bg-hobby-comic-m.png"),
      linear-gradient(264.31deg, #27303f 0%, rgba(39, 48, 63, 0) 100%) !important;
  }

  .hobby-list {
    flex-direction: column;
    gap: 40px;
  }

  .card {
    width: 100%;
    padding: 15px;
    border-radius: 12px;
  }

  .card img {
    width: 100px;
    height: 100px;
    right: 20px;
    top: -30px;
  }

  .card h1 {
    font-weight: 500;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.5px;
    height: auto;
    margin-bottom: 5px;
  }

  .card h3 {
    font-size: 10px;
    line-height: 135%;
    letter-spacing: 0.3px;
    color: #04b200;
    height: auto;
  }
}
</style>
