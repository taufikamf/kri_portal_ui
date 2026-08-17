<template>
  <Fragment v-show="isShow" class="m-container">
    <section class="container-modal">
      <section class="root" v-show="isShow">
        <section class="body">
          <img src="/illustration/claim-rewards.png" class="illustrations" />
          <section class="modal-text">
            <p class="title-text">You've Earned a Reward!!!</p>
            <p class="detail-text">
              Yeay.. A reward has been sent to Your Wallet
            </p>
          </section>

          <nuxt-link :to="'/dashboard/claim-rewards'" style="width: 100%">
            <button class="btn-claim-rewards" @click="onHide">Okay</button>
          </nuxt-link>
        </section>
        <section class="m-body">
          <section class="header-body">
            <p class="title-text">You've Earned a Reward!!!</p>
            <!-- <img src="/icon/close.svg" /> -->
          </section>

          <section class="modal-text">
            <img src="/illustration/claim-rewards.png" class="illustrations" />
            <p class="detail-text">
              Yeay.. A Reward has been sent to Your Wallet
            </p>
            <nuxt-link :to="'/dashboard/claim-rewards'" style="width: 100%">
              <button class="btn-claim-rewards" @click="onHide">Okay</button>
            </nuxt-link>
          </section>
        </section>
      </section>
    </section>

    <section class="bg" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";

export default {
  name: "ModalClaimRewards",
  components: { Fragment },
  props: {
    isShow: Boolean,
    onHide: Function,
  },
};
</script>

<style scoped>
* {
  font-family: "Poppins";
  font-style: normal;
}
.bg {
  position: absolute;
  width: 100vw;
  height: 100vh;
  opacity: 0.6;
  background-color: #000000;
  z-index: 99;
  position: fixed;
  top: 0;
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
  border-radius: 20px;
}
.illustrations {
  height: 236px;
  width: 236px;
}

.body {
  padding: 40px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.modal-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.title-text {
  color: #fff;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
}
.detail-text {
  color: #cececc;
  font-size: 16px;
  font-weight: 400;
  line-height: 150%;
}

.btn-claim-rewards {
  width: 100%;
  background: linear-gradient(90.83deg, #542cdd -1.26%, #7656e3 99.04%);
  /* Shadow/Modal&PopUp */
  color: #fff;
  /* box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1); */
  border-radius: 8px;
  padding: 10px 16px;
  height: 40px;

  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  border: none;
  cursor: pointer;
}
.m-body {
  display: none;
}

@media only screen and (max-width: 768px) {
  .body {
    display: none;
  }
  .root {
    display: block;
    height: 350px;
    width: 325px;
    justify-content: center;
    padding: 0 25px 25px 25px;
  }
  .bg {
    display: flex;
  }
  .m-body {
    padding: 0px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 100%;
  }
  .title-text {
    font-size: 16px;
  }

  .header-body {
    display: flex;
    flex-direction: row;
    padding: 15px 0;
    width: 100%;
    text-align: center;
    justify-content: center;
    gap: 50px;
    border-bottom: 0.5px solid #27303f;
  }
  .illustrations {
    height: 188px;
    width: 188px;
  }
  .detail-text {
    text-align: center;
    font-size: 14px;
    line-height: 140%;
    font-weight: 400;
  }
  .modal-text {
    margin-top: -30px;
  }
}
</style>
