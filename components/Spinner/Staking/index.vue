<template>
    <div class="layout-spinner">
        <div class="spinner-container">
          <section class="lottie bg-[#27303F] w-[80px] h-[80px] p-[15px] rounded-[20px]">
            <lottie
              class="loader"
              :options="lottieOptions"
              v-on:animCreated="handleAnimation($event, 'firstAnim')"
            />
          </section>
          <h1 class="text-sub">Unlocking your rewards, hold tight!</h1>
        </div>
    </div>
  </template>
  
  <script>
  import lottie from 'vue-lottie/src/lottie.vue';
  import loader from '~/static/json/claim-staking.json';
  export default {
    name: "Spinner",
    components: { lottie },
    data() {
      return {
        anim: {
          firstAnim: null
        },
        lottieOptions: {
          animationData: loader,
          loop: true,
          autoplay: true
        }
      };
    },
    methods: {
      handleAnimation(anim) {
        this.anim = anim;
      }
    },
  };
  </script>
  
  <style scoped>
  .text-sub{
    font-family: 'Poppins';
    font-style: normal;
    margin-top: 25px;
    font-weight: 400;
    font-size: 12px;
    line-height: 150%;
    text-align: center;
    letter-spacing: 0.003em;
    color: #CECECE;
  }
  .lottie{
      background-color: #27303F;
      width: 110px;
      height: 110px;
      padding: 15px;
      border-radius: 20px;
  }

  .loader{
      width: 70px;
      height: 70px;
  }
  .layout-spinner {
  position: fixed;
  width: 100%;
  min-height: 100vh;
  top: 0;
  display: flex;
  justify-content: center;
  background: #1a202c;
  z-index: 99999;
}
.spinner-container {
  width: 480px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  z-index: 9999;
}
  
  .dot-flashing {
    animation: dotFlashing 1s infinite linear alternate;
    animation-delay: 0.5s;
    @apply flex relative w-[10px] h-[10px] rounded-[5px] bg-[#3F40D9] text-[#3F40D9];
  }
  
  .dot-flashing::before,
  .dot-flashing::after {
    content: "";
    @apply inline-block absolute top-0;
  }
  
  .dot-flashing::before {
    animation: dotFlashing 1s infinite alternate;
    animation-delay: 0s;
    @apply -left-[15px] w-[10px] h-[10px] rounded-[5px] bg-[#3F40D9] text-[#3F40D9];
  }
  
  .dot-flashing::after {
    animation: dotFlashing 1s infinite alternate;
    animation-delay: 1s;
    @apply left-[15px] w-[10px] h-[10px] rounded-[5px] bg-[#3F40D9] text-[#3F40D9];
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
    .spinner-container {
      @apply w-screen h-screen flex justify-center items-center bg-base-artboard;
    }
  }
  </style>
  