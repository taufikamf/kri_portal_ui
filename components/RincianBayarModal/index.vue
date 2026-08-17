<template>
  <section>
    <section class="root" v-if="isShow">
      <MobileHeader
        title="Rincian Pembayaran"
        :onBack="() => setIsShow(false)"
      />
      <section class="card-body">
        <section class="card-header-bg" />
        <section class="header">
          <section class="back">
            <section class="back-button" @click="() => setIsShow(false)">
              <img src="/icon/arrow-left.svg" alt="Back" />
            </section>
          </section>

          <h2>Rincian Bayar</h2>
        </section>
        <span class="divider" />

        <section class="body">
          <Fragment v-for="(item, index) in items" :key="index">
            <Fragment v-if="index === items.length - 1">
              <span class="divider" />
              <span class="m-divider" />

              <section
                class="body-item"
                :style="{ marginTop: '15px', height: '50px' }"
              >
                <p>
                  <strong>{{ item.title }}</strong>
                </p>
                <p>
                  <strong class="subtotal-value">{{ item.value }}</strong>
                </p>
              </section>
            </Fragment>

            <section class="body-item" v-else>
              <p>{{ item.title }}</p>
              <p>{{ item.value }}</p>
            </section>
          </Fragment>
        </section>

        <Button title="Bayar" :onClick="onBayar" />
      </section>
    </section>
    <section class="bg" @click="() => setIsShow(false)" v-if="isShow" />
  </section>
</template>

<script>
import { Fragment } from "vue-fragment";

export default {
  name: "RincianBayarModal",
  props: {
    isShow: Boolean,
    items: Array,
    setIsShow: Function,
    onBayar: Function,
  },
  components: { Fragment },
};
</script>

<style scoped>
.bg {
  width: 100vw;
  height: 100%;

  background-color: rgba(0, 0, 0, 0.6);

  z-index: 99;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.root {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 480px;
  z-index: 999;
  position: fixed;

  background: #1a202c;

  border: 1px solid #5f5f5f;

  border-radius: 20px;
}

.card-body {
  padding: 20px 25px 25px 25px;
  position: relative;
}

.card-header-bg {
  width: 100%;
  height: 100%;
  position: absolute;

  background: url("../../static/illustration/payment-methods-bg.png");
  background-repeat: no-repeat;
  background-position: right top;

  top: 0px;
  right: 0px;

  border-top-right-radius: 20px;
  opacity: 0.1;
  z-index: -1;
}

.header {
  display: flex;
  gap: 30px;

  margin-bottom: 25px;
  align-items: center;
}

.back {
  cursor: pointer;
}

.back:hover {
  opacity: 0.7;
}

.back:hover {
  opacity: 0.7;
}

.body {
  padding-top: 20px;
}

.body-item {
  display: flex;
  justify-content: space-between;

  margin-bottom: 15px;
}

.divider {
  display: block;
  width: 100%;
  border: 0.5px solid #ffffff;
  opacity: 0.5;

  margin: 0 auto;
}

.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  width: 100%;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;

  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  padding: 16px;
}

@media only screen and (max-width: 640px) {
  .bg {
    display: none;
  }

  .root {
    position: absolute;
    left: 0;
    top: 0;

    transform: unset;

    width: 100vw;
    height: 100vh;
    z-index: 999;

    background: #1a202c;
    border: none;
    box-shadow: unset;
    backdrop-filter: unset;
    /* Note: backdrop-filter has minimal browser support */

    border-radius: unset;

    display: flex;
    flex-direction: column;
  }

  .card-body {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .card-header-bg {
    display: none;
  }

  .header {
    display: none;
  }

  .divider {
    display: none;
  }

  .m-divider {
    display: block;
    width: 100%;
    border: 0.5px solid #ffffff;
    opacity: 0.5;

    margin: 0 auto;
  }

  .body {
    padding: 0;
    flex-grow: 1;
  }

  .back {
    display: none;
  }

  .subtotal-value {
    color: var(--text-link);
  }
}
</style>
