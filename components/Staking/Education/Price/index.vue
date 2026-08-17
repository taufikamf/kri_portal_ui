<template>
  <section class="price">
    <section>
      <h1>Harga KUNCI hari ini</h1>
      <section class="card">
        <img src="/icon/kunci-circle.svg" alt="KUNCI" />
        <section>
          <section>
            <p>KunciCoin</p>
            <p>Rp {{ price.toLocaleString("id-ID") }}</p>
          </section>
          <section>
            <p>KUNCI</p>
            <section>
              <img
                :src="`/icon/angle-double-${
                  percentage > 0 ? 'up' : 'down'
                }.svg`"
                alt="KUNCI"
              />
              <p :style="`color: ${percentage > 0 ? '#04B200' : 'red'}`">
                {{ percentage.toLocaleString("id-ID") }}%
              </p>
            </section>
          </section>
        </section>
      </section>
    </section>
  </section>
</template>

<script>
export default {
  data: () => ({
    price: 6199,
    percentage: 0.07, // Negative or Positive
  }),
};
</script>

<style scoped>
.price {
  margin-top: 50px;
  width: 480px;
  padding: 0 25px;
}

.price > section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.price > section > h1 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.price > section > .card {
  background: url("~/static/illustration/bg-rewards-2.png"),
    url("~/static/illustration/bg-rewards-1.png"), #27303f;
  background-repeat: no-repeat, no-repeat, no-repeat;
  background-position: right top, left bottom;
  background-size: 100px 100px, 70px 20px;
  width: 100%;
  height: 77px;
  border-radius: 12px;
  display: flex;
  gap: 10px;
  padding: 0 15px;
  display: flex;
  align-items: center;
}

.price > section > .card > section {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.price > section > .card > section > section {
  display: flex;
  justify-content: space-between;
  flex-grow: 1;
}

.price > section > .card > section > section:first-child > p {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.price > section > .card > section > section:last-child > p {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.price > section > .card > section > section:last-child > section {
  display: flex;
  align-items: center;
}

.price > section > .card > section > section:last-child > section > img {
  height: 10px;
  width: 10px;
}

.price > section > .card > section > section:last-child > section > p {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
}

@media only screen and (max-width: 640px) {
  .price {
    width: 100vw;
  }
}
</style>
