<template>
  <Fragment>
    <section class="root" v-show="isShow">
      <MobileHeader title="Login" :onBack="() => $router.go(-1)" />

      <section class="card">
        <section id="captcha"></section>

        <div class="spinner-captcha" id="loading">
          <div class="dot-captcha" />
        </div>
      </section>

      <MobileFooter />
    </section>

    <section class="bg" @click="onHide" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import Button from "@/components/Button";

export default {
  name: "LoginModal",
  props: { isShow: Boolean, onHide: Function },
  components: { Fragment, Button },
  methods: {},
};
</script>

<style scoped>
.bg {
  width: 100vw;
  height: 100%;

  opacity: 0.6;
  background-color: #000000;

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
  height: 240px;

  z-index: 999;
  position: fixed;

  background: #1a202c;

  border-radius: 20px;
}

.card {
  width: 480px;
  height: 240px;

  background: #1a202c;

  /* padding: 40px; */

  border: 1px solid #5f5f5f;
  border-radius: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.image {
  width: 180px;

  margin-top: 20px;
  margin-bottom: 30px;
}

.card-title {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;

  text-align: center;
  letter-spacing: 0.03em;

  margin-bottom: 10px;
}

.card-subtitle {
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-bottom: 40px;

  text-align: center;
}

@media only screen and (max-width: 640px) {
  .button {
    position: fixed;
    bottom: 25px;
    width: calc(100vw - 50px);
  }

  .bg {
    display: none;
  }

  .root {
    position: fixed;
    left: 0;
    top: 0;

    transform: unset;

    width: 100%;
    height: 100%;
    z-index: 999;

    background: #1a202c;
    box-shadow: unset;
    backdrop-filter: unset;

    border-radius: unset;

    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .card {
    display: flex;
    flex-direction: column;
    flex-grow: 1;

    width: 100vw;
    padding: 25px;

    background: unset;
    box-shadow: unset;
    backdrop-filter: unset;

    border: unset;
    border-radius: 0;
  }

  .card-subtitle {
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #a0aec0;
  }

  .body {
    padding: 0;
    flex-grow: 1;
  }

  .button {
    padding: 0;
    height: 40px;
  }

  .image {
    width: 180px;

    margin-top: 70px;
    margin-bottom: 30px;
  }
}
</style>

<style scoped>
.spinner-captcha {
  height: 100%;
  width: 100%;

  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;

  z-index: 9999;
  position: fixed;
}

.dot-captcha {
  display: flex;
  position: relative;
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #3f40d9;
  color: #3f40d9;
  animation: dotFlashing 1s infinite linear alternate;
  animation-delay: 0.5s;
}

.dot-captcha::before,
.dot-captcha::after {
  content: "";
  display: inline-block;
  position: absolute;
  top: 0;
}

.dot-captcha::before {
  left: -15px;
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #3f40d9;
  color: #3f40d9;
  animation: dotFlashing 1s infinite alternate;
  animation-delay: 0s;
}

.dot-captcha::after {
  left: 15px;
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #3f40d9;
  color: #3f40d9;
  animation: dotFlashing 1s infinite alternate;
  animation-delay: 1s;
}

@keyframes dotFlashing {
  0% {
    background-color: #3f40d9;
  }
  50%,
  100% {
    background-color: #ebe6ff;
  }
}

@media only screen and (max-width: 640px) {
  .spinner-captcha {
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

    background: #1a202c;
  }
}
</style>
