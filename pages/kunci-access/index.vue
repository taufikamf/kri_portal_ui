<template>
  <div class="container-home">
    <HeaderHot />
    <Navbar />

    <div class="content">
      <div class="first card">
        <h1>The Ultimate Key</h1>
        <h1>to Access the Unlimited</h1>
        <p>
          Unlock our Urban Nightlife experience <br />
          and exclusive lounge.
        </p>
        <nuxt-img src="/img/lp-kunci-access.png" alt="KunciAccess" />
      </div>

      <div class="second card">
        <div class="description">
          <h2>Description</h2>
        </div>

        <div class="body">
          <div class="section">
            <h3>Benefit only for KunciAccess holder</h3>
            <div v-html="product.benefit" />
          </div>

          <div class="section">
            <h3>How to Use</h3>
            <div v-html="product.how_to_use" />
          </div>

          <div class="section">
            <h3>Terms to Use</h3>
            <div v-html="product.term_and_condition" />
          </div>

          <!-- TODO: Integrate location -->
          <div class="section location">
            <h3>Location</h3>
            <div class="key">
              <nuxt-img src="/img/maps-lp.png" alt="KunciAccess" />
              <div>
                <h3>The Key</h3>
                <p class="address">
                  Jl. Kemang Sel. XII No.1, Cilandak Tim., Kec. Ps. Minggu, Kota
                  Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12730
                </p>
                <a
                  class="address-link"
                  href="https://maps.app.goo.gl/Wrd838rXu7mfVsXT6?g_st=ic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Map
                </a>
              </div>
            </div>

            <div class="price">
              <h3>Price</h3>
              <div>
                <strong>{{ numberToRupiah(product.price) }} </strong>
                <!-- <strike>Rp.500.000</strike> -->
              </div>
            </div>
          </div>
          <nuxt-link
            :to="`/dashboard/kunci-access/checkout?product_id=${product.product_id}`"
            v-if="product.product_id"
          >
            <button class="buy">Get KunciAccess</button>
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "@/components/Home/Navbar";
import HeaderHot from "@/components/Home/HeaderHot";
import { numberToRupiah } from "@/utils/price";

export default {
  components: {
    Navbar,
    HeaderHot,
  },
  data() {
    return {
      products: [],
      product: {},
    };
  },
  async beforeMount() {
    // if (this.$auth.loggedIn) {
    //   this.$router.push({ path: "/dashboard" });
    // } else {
    //   this.$router.push({ path: "/" });
    // }

    const { data } = await this.$axios.get(
      `${process.env.API_KUNCI_ID_URL}/user/kunci-access/levelings`
    );

    this.products = data;
    this.product = data[0];
  },
  methods: {
    numberToRupiah,
  },
};
</script>

<style scoped>
.buy {
  width: 100%;
  height: 48px;
  background: #532bdc;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: 0.003em;
  color: #ffffff;
  font-family: "Poppins";
  margin-top: 15px;
  cursor: pointer;
  transition: 300ms;
}

.buy:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .buy {
    font-size: 14px;
    height: 40px;
  }
}
</style>

<style scoped>
.price {
  padding: 15px;
  gap: 10px;
  background: #323d4d;
  border-radius: 12px;
  margin-top: 15px;
}

.price strong {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #f48c3b;
}

.price strike {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  text-decoration-line: line-through;
  color: #cecece;
  margin-left: 15px;
}

@media only screen and (max-width: 640px) {
  .price strong,
  .price strike {
    font-size: 16px;
  }
}
</style>

<style scoped>
.key {
  margin-top: 15px;
  display: flex;
  gap: 20px;
}

.address {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.address-link {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
  text-decoration: none;
}

@media only screen and (max-width: 640px) {
  .key {
    flex-direction: column;
    gap: 15px;
  }
  .address,
  .address-link {
    font-size: 12px;
  }
}
</style>

<style scoped>
.card {
  max-width: 600px;
  margin: 0 auto;
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(25px);
  border-radius: 12px;
  background: #27303f;
}
</style>

<style scoped>
.second.card {
  padding: 15px 0;
  display: flex;
  flex-direction: column;
  margin-top: 25px;
}

.second.card h3 {
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.description {
  padding-top: 0;
  padding-left: 15px;
  padding-right: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #323d4d;
}

.description h2 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.body {
  padding: 0 15px;
}

.section {
  padding: 20px 0;
  border-bottom: 1px solid #323d4d;
}

.section > div {
  margin-top: 15px;
}

.section ol {
  list-style-position: inside;
}

.section {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.section.location {
  padding: 0;
  padding-top: 15px;
  border: none;
}

.section.location img {
  height: 120px;
  width: 160px;
  border-radius: 12px;
  object-fit: cover;
  object-position: center;
}

@media only screen and (max-width: 640px) {
  .second.card h3,
  .description h2,
  .section {
    font-size: 12px;
  }
}
</style>

<style scoped>
.first.card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.first.card h1 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
  max-width: 400px;
}

.first.card p {
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
  margin-top: 15px;
  max-width: 400px;
}

.first.card img {
  width: 234px;
  height: 297px;
  aspect-ratio: 1/1;
}

@media only screen and (max-width: 640px) {
  .first.card img {
    width: 157.58px;
    height: 200px;
  }
  .first.card p {
    font-size: 12px;
    margin-top: 5px;
  }
}
</style>

<style scoped>
.content {
  padding: 130px 0;
}

@media only screen and (max-width: 640px) {
  .content {
    padding: 78px 15px;
  }
}
</style>

<style scoped>
.container-home {
  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  grid-gap: 60px;
  gap: 60px;
  position: relative;
  overflow: hidden;
  background: #1a202c;
  background-repeat: no-repeat;
  background-position: left bottom;
  background-size: 641px 1407px;
}

@media only screen and (max-width: 640px) {
  .container-home {
    background: #1a202c;
  }
}

@media (min-width: 680px) and (max-width: 1024px) {
  .container-home {
    overflow: scroll;
  }
}
</style>
