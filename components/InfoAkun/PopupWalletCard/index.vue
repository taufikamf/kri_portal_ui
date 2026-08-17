<template>
  <Fragment v-show="isShowPopupWalletCard">
    <section class="root" v-show="isShowPopupWalletCard">
      <section class="body">
        <section>
          <section style="height: 14px; width: 14px" />
          <h1>Keterangan</h1>
          <nuxt-img
            src="/icon/white-close.svg"
            alt="Close"
            class="close"
            @click="onHide"
          />
        </section>

        <section class="divider" />
        <section>
          <section>
            <p>Presale Balance</p>
            <p>
              Perolehan KUNCI dari transaksi Presale dan rewards community event
              KRI, yang belum didistribusikan ke wallet.
            </p>
          </section>
          <section>
            <p>KRI Wallet</p>
            <ul>
              <li>
                Jumlah KUNCI yang telah didistribusikan ke wallet dan dapat
                digunakan untuk transaksi antar wallet.
              </li>
              <li>
                Distribusi KUNCI dilakukan bertahap 5% per hari dari total
                Presale Balance dan akan masuk ke saldo KRI Wallet.
              </li>
            </ul>
          </section>
        </section>

        <button @click="onHide">Oke</button>
      </section>
    </section>
    <section class="bg" @click="onHide" v-show="isShowPopupWalletCard" />
  </Fragment>
</template>
up
<script>
import { Fragment } from "vue-fragment";
import Button from "@/components/Button";

export default {
  components: { Fragment, Button },
  computed: {
    isShowPopupWalletCard() {
      return this.$store.state.isShowPopupWalletCard;
    },
  },
  mounted() {
    this.$store.commit("setPopUp", false);
  },
  methods: {
    onHide() {
      this.$store.commit("setPopUp", false);
    },
  },
};
</script>

<style scoped>
.bg {
  position: fixed;
  top: 0;
  width: 100vw;
  height: 100vh;

  opacity: 0.6;
  background-color: #000000;

  z-index: 99;
  position: fixed;
}

.root {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  z-index: 999;
  position: fixed;

  background: #27303f;
  border-radius: 12px;
}

.body {
  position: relative;
  padding: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 20px;
  width: 335px;
}

.body > section:first-child {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 15px;
}

.body > section:first-child > h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body > section:first-child > img {
  cursor: pointer;
  transition: 300ms;
}

.body > section:first-child > img:hover {
  opacity: 0.7;
}

.divider {
  border-bottom: 0.5px solid #fff;
  width: 100%;
}

.body > section:nth-child(3) {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 20px;
}

.body > section:nth-child(3) > section > p,
.body > section:nth-child(3) > section:last-child > ul li {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body > section:nth-child(3) > section > p:first-child {
  font-weight: 600;
}

.body > section:nth-child(3) > section > p:last-child {
  font-weight: 400;
}

.body > section:nth-child(3) > section:last-child ul {
  padding-left: 20px;
}

.body > button {
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;
  height: 40px;
  width: 100%;
  cursor: pointer;
  transition: 300ms;

  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body > button:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .body {
    width: calc(100vw - 50px);
  }
}
</style>
