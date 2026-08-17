<template>
  <section class="hero">
    <section class="illus-1">
      <img src="/illustration/staking-1.png" alt="Staking KUNCI" />
    </section>

    <h1>Mulai Staking dan Nikmati Beragam Benefitnya</h1>

    <section class="button">
      <button>Pelajari</button>
    </section>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.hero h1 {
  font-weight: 600;
  font-size: 28px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
  padding: 0 25px;
}

.hero .button {
  width: 100%;
  padding: 0 25px;
}

.hero .button button {
  width: 100%;
  height: 48px;
  background: #ffffff;
  border-radius: 8px;
  border: none;

  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #703893;
}

.hero .illus-1 {
  width: 480px;
  height: calc(480px - 50px);
  padding: 0 25px;

  display: flex;
  justify-content: center;
  align-items: center;
}

.hero .illus-1 img {
  width: 100%;
}

@media only screen and (max-width: 640px) {
  .hero .illus-1 {
    width: 100vw;
    height: calc(100vw - 50px);
    padding: 0 25px;
  }
}
</style>
