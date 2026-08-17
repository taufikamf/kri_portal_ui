<template>
  <div class="layout-spinner">
    <div class="spinner-container">
      <div class="dot-flashing" />
    </div>
  </div>
</template>
<script>
export default {
  name: "SpinnerWallet",
};
</script>
<style scoped>
.layout-spinner {
  position: fixed;
  width: 100%;
  min-height: 100vh;
  top: 0;
  display: flex;
  justify-content: center;
}
.spinner-container {
  width: 480px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #1a202c;
  position: fixed;
  z-index: 9999;
}
.dot-flashing {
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
.dot-flashing::before,
.dot-flashing::after {
  content: "";
  display: inline-block;
  position: absolute;
  top: 0;
}
.dot-flashing::before {
  left: -15px;
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #3f40d9;
  color: #3f40d9;
  animation: dotFlashing 1s infinite alternate;
  animation-delay: 0s;
}
.dot-flashing::after {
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
  .spinner-container {
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #1a202c;
  }
}
</style>
