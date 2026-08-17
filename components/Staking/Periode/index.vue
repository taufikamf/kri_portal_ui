<i18n>
{
  "en": {
    "Info Periode":"Period of time",
    "Pilihan periode waktu Staking, berpengaruh pada keuntungan yang akan Anda dapatkan.": "The choice of Staking time period affects the KunciSOL rewards you will get."
  },
  "id": {
    "Info Periode": "Info Periode",
    "Pilihan periode waktu Staking, berpengaruh pada keuntungan yang akan Anda dapatkan.": "Pilihan periode waktu Staking, berpengaruh pada keuntungan yang akan Anda dapatkan."
  }
}
</i18n>

<template>
  <div
    class="modal-wrapper"
    :style="`display: ${isShowProp.infoPeriode ? 'flex' : 'none'}`"
  >
    <div class="modal-bg" @click="isShowProp.infoPeriode = false" />
    <div class="select-modal">
      <div class="select-header">
        <section style="height: 24px; width: 24px" />
        <h1>{{ $t("Info Periode") }}</h1>
        <img
          src="/icon/wallet/close.svg"
          alt="info periode"
          @click="isShowProp.infoPeriode = false"
        />
      </div>

      <section class="m-divider" style="width: 100%; margin-top: 20px" />

      <div class="wording">
        <p>
          {{
            $t(
              "Pilihan periode waktu Staking, berpengaruh pada keuntungan yang akan Anda dapatkan."
            )
          }}
        </p>
        <p class="calculation">
          Rewards calculation:  
          <ul>
            <li>
              3 Years 10% APR
            </li>
            <li>
              2 Years 8% APR
            </li>
            <li>
              1 Year 6% APR
            </li>
          </ul>
        </p>
        <p>
          *Annual Percentage Rate (APR) is based on a compounding period of one
          year.
        </p>
        <p></p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["isShowProp"],
};
</script>

<style scoped>
.modal-bg {
  position: absolute;
  height: 100%;
  width: 100%;

  z-index: 999;
}

.modal-wrapper {
  width: 480px;
  height: 100vh;

  top: 0;

  position: fixed;

  flex-direction: column;
  justify-content: flex-end;

  background: rgb(0, 0, 0, 0.6);
}

.select-modal {
  width: 480px;

  border-top-left-radius: 20px;
  border-top-right-radius: 20px;

  padding: 20px 25px;

  animation: fadeInBottom 0.3s;

  background: #27303f;
  position: relative;
  z-index: 99999;
}

@keyframes fadeInBottom {
  from {
    opacity: 0;
    transform: translateY(100%);
  }
  to {
    opacity: 1;
  }
}

.select-header {
  display: flex;
  justify-content: space-between;
}

.select-header h1 {
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.select-header img {
  cursor: pointer;
  transition: 300ms;
}

.select-header img:hover {
  opacity: 0.7;
}

.wording {
  margin-top: 20px;

  display: flex;
  flex-direction: column;
  gap: 20px;
}

.wording p {
  font-family: "Poppins", sans-serif;
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 140%;
  /* or 20px */

  letter-spacing: 0.003em;

  /* Grayscale/1O */

  color: #ffffff;
}

.select-modal > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.m-divider {
  border-bottom: 0.5px solid #5b6068;
}

.calculation ul {
  padding-left: 30px;
}

@media only screen and (max-width: 640px) {
  .select-modal,
  .modal-wrapper {
    width: 100%;
  }
}
</style>
