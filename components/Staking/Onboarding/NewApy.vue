<template>
  <Fragment v-show="isShow" class="m-container">
    <section class="container-modal">
      <section class="root" v-show="isShow">
        <section class="content">
          <div class="step" v-show="step === 0">
            <p>
              Introducing the updated and new APR for improving your experience.
            </p>
            <button @click="onNext">NEXT</button>
          </div>
          <div class="step" v-show="step === 1">
            <p>
              With the new APR, now you can claim your staking rewards without
              waiting for the staking period to end.
            </p>
            <button @click="onHide">LET'S START</button>
          </div>
        </section>
      </section>
    </section>
    <section class="bg" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";

export default {
  name: "ModalFilterStaking",
  components: { Fragment },
  props: {
    isShow: Boolean,
    onHide: Function,
  },
  data: () => ({
    step: 0,
  }),
  methods: {
    onNext() {
      this.step++;
    },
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
  width: 480px;
  height: 100vh;
  opacity: 0.6;
  background-color: #000000;
  z-index: 99;
  position: fixed;
  top: 0;
}

.root {
  position: absolute;
  top: 167px;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 400px;
  height: 153px;
  z-index: 999;
  position: fixed;

  background: #42526b;
  border-radius: 20px;
}

.content {
  padding: 20px;
  position: relative;
  display: flex;
  gap: 20px;
  width: 100%;
  height: 100%;
}

.content .step {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
}

.content p {
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  flex-grow: 1;
}

.content button {
  border: none;
  background: none;
  cursor: pointer;
  display: flex;
  align-self: flex-end;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

@media only screen and (max-width: 768px) {
  .root {
    display: block;
    width: 325px;
    justify-content: center;
    padding: 0 10px 10px 10px;
  }
}
</style>
