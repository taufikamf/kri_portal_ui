<template>
  <section class="benefits">
    <h1>Keuntungan Staking</h1>

    <section>
      <section>
        <img src="/illustration/staking-2.svg" alt="Keuntungan Staking 1" />
        <h3>Waktu staking bervariatif</h3>
        <p>
          Pilihan jangka waktu staking bervariatif mulai dari 30 hari hingga 365
          hari
        </p>
      </section>
      <section>
        <img src="/illustration/staking-3.svg" alt="Keuntungan Staking 2" />
        <h3>Presentasi hasil kompetitif</h3>
        <p>
          Penawaran Annual Percentage Rate (APR) yang kompetitif, mulai dari 3%
          hingga 15%
        </p>
      </section>
      <section>
        <img src="/illustration/staking-4.svg" alt="Keuntungan Staking 3" />
        <h3>Proses mudah</h3>
        <p>Proses pengajuan staking yang sederhana dan cepat</p>
      </section>
    </section>
  </section>
</template>

<style scoped>
.benefits {
  display: flex;
  flex-direction: column;
  margin-top: 44px;
  gap: 40px;
}

.benefits > h1 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.benefits > section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.benefits > section > section {
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  align-items: center;

  margin-bottom: 50px;
}

.benefits > section > section > h3 {
  margin-top: 15px;

  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  text-align: center;
}

.benefits > section > section > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
  text-align: center;
}
</style>
