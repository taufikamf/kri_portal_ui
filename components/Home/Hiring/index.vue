<i18n>
{
  "en": {
    "Bangun Kunci Coin bareng kami, yuk! #JuruKunci #Hiring":"Come join our Troops!  #JuruKunci #KunciTrooper #Hiring",
    "Lihat Posisi":"See Position"
  },
  "id": {
    "Bangun Kunci Coin bareng kami, yuk! #JuruKunci #Hiring":"Bangun Kunci Coin bareng kami, yuk! #JuruKunci #Hiring",
    "Lihat Posisi":"Lihat Posisi"
  }
}
</i18n>

<template>
  <div>
    <section class="hiring">
      <section class="container-hiring">
        <section class="left-hiring">
          <nuxt-img src="/icon/hiring.svg" alt="hiring" />
          <p>
            {{ $t("Bangun Kunci Coin bareng kami, yuk! #JuruKunci #Hiring") }}
          </p>
        </section>
        <a href="https://career.kuncicoin.com/" target="_blank">
          <button>{{ $t("Lihat Posisi") }}</button>
        </a>
      </section>
    </section>

    <section class="m-hiring">
      <p>
        {{ $t("Bangun Kunci Coin bareng kami, yuk! #JuruKunci #Hiring") }}
      </p>
      <a href="https://career.kuncicoin.com/" target="_blank">
        <nuxt-img src="/icon/btn-hiring.svg" alt="hiring" />
      </a>
    </section>
  </div>
</template>

<style scoped>
.hiring {
  margin: 0 !important;
  width: auto !important;
  height: 70px;
  background: linear-gradient(91.46deg, #532bdc 5.08%, #7859e4 100.51%);
  position: relative;
}

.hiring .container-hiring {
  display: flex;
  align-items: center;
  height: 70px;
  width: 1180px;
  justify-content: space-evenly;
  margin-top: 0 !important;
  margin-left: auto;
  margin-right: auto;
}

.hiring .container-hiring > section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.hiring .container-hiring .left-hiring {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.hiring .container-hiring .left-hiring p {
  margin-left: 10px;
  font-family: "Poppins", sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.hiring .container-hiring button {
  font-family: "Poppins", sans-serif;
  width: 200px;
  height: 32px;
  left: 1000px;
  top: 1373px;
  background: #ffffff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  color: #532bdc;
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  border: transparent;
  transition: 300ms;
}

.hiring .container-hiring button:hover {
  opacity: 0.7;
  cursor: pointer;
}

.m-hiring {
  display: none;
}

@media only screen and (max-width: 640px) {
  .hiring {
    display: none;
  }

  .m-hiring {
    position: relative;
    width: 100vw !important;
    background: linear-gradient(91.46deg, #532bdc 5.08%, #7859e4 100.51%);
    display: flex;
    flex-direction: row !important;
    justify-content: space-around;
    height: 56px;
    padding: 0;
    align-items: center;
    z-index: 99;
  }

  .m-hiring p {
    font-style: normal;
    font-weight: 500;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #ffffff;
    text-align: left;
    max-width: 250px;
  }
}
</style>
