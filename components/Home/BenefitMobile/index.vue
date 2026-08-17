<i18n>
{
  "en": {
    "Raih keuntungan dengan Staking KUNCI. Ikutan sekarang!":"Earn profits with Staking KUNCI. Join now!"
  },
  "id": {
    "Raih keuntungan dengan Staking KUNCI. Ikutan sekarang!":"Raih keuntungan dengan Staking KUNCI. Ikutan sekarang!"
  }
}
</i18n>

<template>
  <div
    class="body-benefit"
    @click="
      $router.push(
        localeLocation({
          path: '/staking-education',
        })
      )
    "
  >
    <img src="/icon/staking-growth.svg" alt="benefit" class="m-icon" />
    <div class="wording-benefit">
      <h1>Staking KUNCI</h1>
      <p>
        {{ $t("Raih keuntungan dengan Staking KUNCI. Ikutan sekarang!") }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.body-benefit {
  display: none !important;
}

@media only screen and (max-width: 640px) {
  .body-benefit {
    margin: 0 25px 0 25px;
    display: flex !important;
    background: rgba(148, 124, 233, 0.15);
    border: 1px solid #947ce9;
    box-sizing: border-box;
    border-radius: 12px;
    padding: 12px 20px 15px 20px;
    height: 85px;
    gap: 12px;
    justify-content: space-evenly;
    /* align-items: center; */
    cursor: pointer;
  }

  .body-benefit .wording-benefit {
    display: grid;
    gap: 5px;
  }
  .body-benefit img {
    width: 60px;
    height: 60px;
  }

  .body-benefit h1 {
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #ffffff;
  }

  .body-benefit p {
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #cecece;
  }
}
</style>
