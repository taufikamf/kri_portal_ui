<i18n>
{
  "en": {
    "Mulai Staking dan": "Start Staking and",
    "Nikmati Beragam": "Earn the Benefit",
    "Keuntungan": " ",
    "Pelajari": "Learn More",
    "Harga KUNCI hari ini":"KUNCI price today",
    "Apa itu Staking?": "What is Staking?",
    "Staking adalah sebuah aktivitas yang mengunci crypto di dompet digital pada platform tertentu untuk durasi tertentu dan untuk mendapatkan keuntungan dengan crypto yang sama pada periode waktu tertentu.": "Staking is an activity that lock certain amount of cryptocurrency inside digital wallet on certain platform for certain of time while earning benefit in form of same cryptocurrency.",
    "Earn KunciCoin while you sleep":"Earn KunciSOL Coin while you sleep",
    "adalah ajakan kami kepada Crypto-enthusiast untuk raih keuntungan bersama dengan Staking KUNCI.": "is our way for every Crypto-enthusiast to earn every benefit by Staking KUNCI.",
    "Kenapa Staking KUNCI":"Why Staking KUNCI",
    "Waktu staking bervariatif":"Flexible Staking Duration",
    "Presentasi hasil kompetitif":"Immense result percentage",
    "Proses mudah":"Easy in, Easy out",
    "Proses pengajuan staking cukup mudah dan singkat, sambil rebahan pun bisa!":"Staking application process is convenient and simple, just a few clicks!",
    "Mulai Staking" : "Start Staking",
    "About Staking Mechanism": "About Staking Mechanism"
  },
  "id": {
    "Mulai Staking dan": "Mulai Staking dan",
    "Nikmati Beragam": "Nikmati Beragam",
    "Keuntungan" : "Keuntungan",
    "Pelajari": "Pelajari",
    "Harga KUNCI hari ini": "Harga KUNCI hari ini",
    "Apa itu Staking?": "Apa itu Staking?",
    "Staking adalah sebuah aktivitas yang mengunci crypto di dompet digital pada platform tertentu untuk durasi tertentu dan untuk mendapatkan keuntungan dengan crypto yang sama pada periode waktu tertentu.": "Staking adalah sebuah aktivitas yang mengunci crypto di dompet digital pada platform tertentu untuk durasi tertentu dan untuk mendapatkan keuntungan dengan crypto yang sama pada periode waktu tertentu.",
    "Earn KunciCoin while you sleep": "Earn KunciSOL Coin while you sleep",
    "adalah ajakan kami kepada Crypto-enthusiast untuk raih keuntungan bersama dengan Staking KUNCI.": "adalah ajakan kami kepada Crypto-enthusiast untuk raih keuntungan bersama dengan Staking KUNCI.",
    "Kenapa Staking KUNCI":"Kenapa Staking KUNCI",
    "Waktu staking bervariatif":"Waktu staking bervariatif",
    "Presentasi hasil kompetitif":"Presentasi hasil kompetitif",
    "Proses mudah":"Proses mudah",
    "Proses pengajuan staking cukup mudah dan singkat, sambil rebahan pun bisa!":"Proses pengajuan staking cukup mudah dan singkat, sambil rebahan pun bisa!",
    "Mulai Staking" : "Mulai Staking",
    "About Staking Mechanism": "Tentang mekanisme staking"
  }
}
</i18n>

<template>
  <div class="container">
    <HeaderHot />
    <Navbar />

    <section class="hero">
      <section>
        <h1>
          {{ $t("Mulai Staking dan") }} <br />
          {{ $t("Nikmati Beragam") }}
          <br />
          {{ $t("Keuntungan") }}
        </h1>
        <p>Stake now and earn total KunciSOL reward up to 30%.</p>
        <section class="btn-hero">
          <a href="#explore"
            ><button class="btn-pelajari">
              {{ $t("Pelajari") }}
            </button></a
          >
          <button
            class="btn-mulai-staking"
            @click="
              $router.push(localeLocation({ path: '/dashboard/staking-kunci' }))
            "
            v-if="$auth.loggedIn"
          >
            {{ $t("Mulai Staking") }}
          </button>
          <button
            class="btn-mulai-staking"
            @click="$router.push(localeLocation({ path: '/login' }))"
            v-else
          >
            {{ $t("Mulai Staking") }}
          </button>
        </section>
      </section>
      <section>
        <nuxt-img src="/illustration/staking-hero.png" alt="staking" />
      </section>
    </section>

    <section class="price">
      <section>
        <h1>
          {{ $t("Harga KUNCI hari ini") }}
        </h1>
        <section class="card">
          <nuxt-img format="webp" src="/icon/kunci-circle.svg" alt="KUNCI" />
          <section>
            <section>
              <p>KunciCoin</p>
              <p>
                Rp {{ parseFloat(priceKunci.last).toLocaleString("id-ID") }}
              </p>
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

    <section class="explore" id="explore">
      <section>
        <h1>
          {{ $t("Apa itu Staking?") }}
        </h1>
        <p>
          {{
            $t(
              "Staking adalah sebuah aktivitas yang mengunci crypto di dompet digital pada platform tertentu untuk durasi tertentu dan untuk mendapatkan keuntungan dengan crypto yang sama pada periode waktu tertentu."
            )
          }}
        </p>
        <p>
          <i>{{ $t("Earn KunciCoin while you sleep") }}</i>
          {{
            $t(
              "adalah ajakan kami kepada Crypto-enthusiast untuk raih keuntungan bersama dengan Staking KUNCI."
            )
          }}
        </p>
      </section>
    </section>

    <section class="our-value">
      <h1>
        {{ $t("Kenapa Staking KUNCI") }}
      </h1>

      <section>
        <section>
          <nuxt-img
            src="/illustration/staking-2.png"
            alt="Keuntungan Staking 1"
            class="our-value-img"
          />
          <section>
            <h2>
              {{ $t("Waktu staking bervariatif") }}
            </h2>
            <p>The variety of staking duration vary from 1 to 3 years.</p>
          </section>
        </section>

        <section>
          <nuxt-img
            src="/illustration/staking-3.png"
            alt="Keuntungan Staking 2"
            class="our-value-img"
          />
          <section>
            <h2>
              {{ $t("Presentasi hasil kompetitif") }}
            </h2>
            <p>Competitive Annual Percentage Rate (APR) up to 30%.</p>
          </section>
        </section>

        <section>
          <nuxt-img
            src="/illustration/staking-4.png"
            alt="Keuntungan Staking 3"
            class="our-value-img"
          />
          <section>
            <h2>
              {{ $t("Proses mudah") }}
            </h2>
            <p>
              {{
                $t(
                  "Proses pengajuan staking cukup mudah dan singkat, sambil rebahan pun bisa!"
                )
              }}
            </p>
          </section>
        </section>
      </section>
    </section>

    <section class="guidance">
      <h1>How to Stake KUNCI</h1>
      <!-- <nuxt-link :to="localePath('/dashboard/staking-kunci/terms-n-condition')">
        <p>
          {{ $t("About Staking Mechanism") }}
        </p>
        <nuxt-img src="/icon/box-arrow-up-right.svg" style="margin-left: 4px" />
      </nuxt-link> -->

      <section>
        <section class="guide-item">
          <nuxt-img src="/illustration/staking-5.png" alt="Panduan Staking 1" />
          <p>Got to staking webpage (Login is needed).</p>
        </section>
        <section class="guide-item">
          <nuxt-img src="/illustration/staking-6.png" alt="Panduan Staking 2" />
          <p>Put the desire staking amount.</p>
        </section>
        <section class="guide-item">
          <nuxt-img src="/illustration/staking-7.png" alt="Panduan Staking 3" />
          <p>Choose staking period.</p>
        </section>
        <section class="guide-item">
          <nuxt-img src="/illustration/staking-8.png" alt="Panduan Staking 4" />
          <p>Confirm & staking process is done.</p>
        </section>
      </section>

      <button
        @click="
          $router.push(localeLocation({ path: '/dashboard/staking-kunci' }))
        "
        v-if="$auth.loggedIn"
      >
        {{ $t("Mulai Staking") }}
      </button>
      <button @click="$router.push(localeLocation({ path: '/login' }))" v-else>
        {{ $t("Mulai Staking") }}
      </button>
    </section>

    <Footer />
  </div>
</template>
<script>
import Navbar from "@/components/Home/Navbar";
import HeaderHot from "@/components/Home/HeaderHot";
import Footer from "@/components/Footer";

export default {
  head() {
    return {
      title: "Staking Landing Page | KunciCoin",
    };
  },
  components: {
    HeaderHot,
    Navbar,
    Footer,
  },
  data: () => ({
    price: 0,
    last24Price: 0,
    percentage: 0, // Negative or Positive
    priceKunci: [],
  }),
  async beforeMount() {
    if (this.$auth.user != null) {
      if (this.$auth.user.is_lord) {
        this.$router.push({ path: "/dashboard/" });
      }
    }

    try {
      this.$store.commit("set", true);

      fetch("https://indodax.com/api/summaries/kunciidr")
        .then((response) => response.json())
        .then((data) => {
          this.priceKunci = data.tickers.kunci_idr;
          this.last24Price = data.prices_24h.kunciidr;
          console.log("harga", this.priceKunci);
          console.log("lastt24", this.last24Price);
          this.percentage =
            ((parseFloat(this.priceKunci.last) - parseFloat(this.last24Price)) /
              parseFloat(this.last24Price)) *
            100;
          console.log(this.percentage);
        });

      this.$store.commit("set", false);
    } catch (error) {
      // console.log(error);
      this.$store.commit("set", false);
      this.$router.push({
        path:
          "/error?path=" + Buffer.from(window.location.href).toString("base64"),
      });
    }
  },
};
</script>

<style scoped>
.guide-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.guide-item img {
  width: 250px;
  aspect-ratio: 1/1;
}

.price {
  display: none;
}
@media only screen and (max-width: 640px) {
  .price {
    padding: 0 25px;
    padding-top: 50px;
    width: 100vw;
    display: block;
  }

  .price > section {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .price > section > h1 {
    font-weight: 550;
    font-size: 16px;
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
    font-weight: 550;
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
    font-weight: 550;
    font-size: 10px;
    line-height: 150%;
  }
}
</style>

<style scoped>
.container {
  background: #1a202c;
  color: #ffffff;
  font-family: "Poppins", sans-serif;
  width: 100%;

  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.hero {
  width: 1180px;
  margin: 0 auto;
  margin-top: 110px;
  display: flex;
  position: relative;
  height: 383.39px;
}

.hero > section:last-child {
  position: absolute;
  top: 0;
  right: 0;
}

.hero h1 {
  margin-top: 90px;

  font-weight: 550;
  font-size: 50px;
  line-height: 130%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.hero p {
  margin: 0;
  padding: 20px 0;
  font-size: 16px;
  line-height: 130%;
  letter-spacing: 0.003em;
  color: #f1f1f1;
}

.hero a .btn-pelajari {
  margin-top: 30px;
  width: 240px;
  height: 48px;
  background: #ffffff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;
  transition: 300ms;
  cursor: pointer;
  font-style: normal;
  font-weight: 550;
  font-size: 16px;
  letter-spacing: 0.003em;
  color: #703893;
}

.hero .btn-hero {
  display: flex;
  justify-content: space-between;
  flex-direction: row-reverse;
}

.hero .btn-mulai-staking {
  margin-top: 30px;
  margin-right: 25px;
  width: 240px;
  height: 48px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;

  font-weight: 550;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  cursor: pointer;
  transition: 300ms;
}

.hero button a {
  font-weight: 550;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #703893;
  text-decoration: none;
}

.hero img {
  width: 530px;
  aspect-ratio: 4/3;
}

.our-value {
  margin: 0 auto;
  padding-top: 150px;
  width: 1180px;
}

.explore {
  margin: 0 auto;
  width: 1180px;
  margin-top: 100px;
}

.guidance {
  margin: 0 auto;
  width: 1180px;
}

.explore > section {
  background: url("~/static/illustration/staking-accent.svg"), #27303f;
  background-repeat: no-repeat;
  background-position: right top;
  border-radius: 16px;

  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 50px;
  width: 100%;
}

.explore h1 {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.explore p {
  font-weight: 300;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #f1f1f1;
}

.our-value {
  display: flex;
  flex-direction: column;
  gap: 50px;

  padding-bottom: 150px;
}

.our-value h1 {
  font-weight: 550;
  font-size: 28px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.our-value h2 {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.our-value p {
  font-weight: 300;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.our-value > section {
  display: flex;
  gap: 50px;
  flex-direction: column;
}

.our-value > section > section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 1100px;
  margin: auto;
}

.our-value > section > section:nth-child(even) {
  flex-direction: row-reverse;
}

.our-value > section > section:last-child {
  border-bottom: 0.5px solid #5b6068;
  padding-bottom: 50px;
}

.guidance {
  display: flex;
  flex-direction: column;
  gap: 60px;
  align-items: center;
  padding-bottom: 150px;
}

.guidance h1 {
  font-weight: 550;
  font-size: 28px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.guidance a {
  display: flex;
  text-decoration: none;
}

.guidance p {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.guidance > section {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.guidance > section > section {
  width: 260px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.guidance > section > section > p {
  font-weight: 300;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}

.guidance > section > section > p > u {
  font-weight: normal;
  text-decoration: none;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
}

.guidance button {
  width: 240px;
  height: 48px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 550;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  text-decoration: none;
  transition: 300ms;
}

.guidance button:hover,
.hero button:hover {
  opacity: 0.7;
}

.our-value-img {
  height: 400px;
  width: 400px;
}

@media only screen and (max-width: 640px) {
  .hero {
    width: 100vw;
    margin-top: 110px;
    flex-direction: column-reverse;
    align-items: center;
    height: auto;
  }

  .hero > section:last-child {
    position: static;
  }

  .hero h1 {
    margin: 0;
    font-size: 28px;
    line-height: 150%;
    text-align: center;
  }

  .hero p {
    margin: 0;
    padding: 20px 20px 0 20px;
    font-size: 16px;
    line-height: 130%;
    letter-spacing: 0.003em;
    text-align: center;
    color: #f1f1f1;
  }

  .hero img {
    width: 100vw;
  }

  .hero a .btn-pelajari {
    margin-top: 20px;
    width: 100%;
  }

  .hero a {
    width: 88%;
  }

  .hero .btn-hero {
    width: 100vw;
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
  }

  .hero .btn-mulai-staking {
    margin-top: 40px;
    margin-right: 0;
    width: 88%;
  }

  .explore {
    margin-top: 50px;
    margin-bottom: 50px;
  }

  .explore,
  .our-value,
  .guidance {
    width: 100vw;
    padding: 0 25px;
  }

  .our-value,
  .guidance {
    padding-bottom: 50px;
  }

  .our-value > section > section:last-child {
    border-bottom: 0.5px solid #5b6068;
    padding-bottom: 50px;
  }

  .explore h1 {
    font-size: 20px;
    text-align: center;
    letter-spacing: 0.003em;
  }

  .explore p {
    font-size: 14px;
    line-height: 160%;
    color: #cecece;
  }

  .our-value {
    gap: 50px;
  }

  .our-value h1 {
    font-size: 20px;
    line-height: 150%;
  }

  .our-value h2 {
    font-size: 16px;
    text-align: center;
  }

  .our-value p {
    font-weight: normal;
    font-size: 12px;
    font-weight: 300;
    line-height: 140%;
    text-align: center;
  }

  .our-value > section {
    gap: 40px;
  }

  .our-value img {
    width: 245px;
    height: 245px;
  }

  .our-value > section > section {
    gap: 15px;
    flex-direction: column;
  }

  .our-value > section > section > section {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .our-value > section > section:nth-child(even) {
    flex-direction: column;
  }

  .explore > section {
    padding: 15px;
  }

  .our-value > section > section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: auto;
    margin: auto;
  }

  .guidance {
    gap: 30px;
  }

  .guidance h1 {
    font-size: 20px;
  }

  .guidance > section {
    flex-direction: column;
    gap: 50px;
  }

  .guidance > section > section {
    width: 100%;
    gap: 15px;
  }

  .guidance > section > section > p {
    font-weight: 300;
    font-size: 14px;
    letter-spacing: 0.003em;
    color: #cecece;
  }

  .guidance > section > section > p > u {
    font-weight: normal;
    text-decoration: none;
    font-size: 14px;
    font-weight: 300;
  }

  .guidance button {
    width: calc(100vw - 50px);
  }

  .explore > section {
    background-repeat: no-repeat;
    background-position: right top;
    background-image: none;
    border-radius: 16px;

    display: flex;
    flex-direction: column;
    gap: 15px;
    padding: 15px;
    width: 100%;
  }
}
</style>
