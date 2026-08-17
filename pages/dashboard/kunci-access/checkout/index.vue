<template>
  <div class="container-checkout-kunciaccess">
    <nav class="nav">
      <div>
        <section>
          <img
            src="/icon/arrow-left.svg"
            alt="Back"
            @click="$router.go(-1)"
            class="hover"
          />

          <h1>Checkout</h1>
        </section>
      </div>
    </nav>
    <MobileHeader title="Checkout" :onBack="() => $router.go(-1)" />

    <section class="card-container">
      <section>
        <section class="flex w-full">
          <img
            src="/icon/m-arrow-left.svg"
            @click="$router.go(-1)"
            alt="Back"
            class="hover"
          />
          <p>Order Summary</p>
          <section style="width: 24px; height: 24px" />
        </section>

        <section class="divider-2 w-full" />

        <section class="w-full">
          <h3>KunciAccess</h3>
          <section class="divider-2 w-full" style="margin: 10px 0" />
          <section class="flex justify-between mt-4">
            <p>KunciAccess</p>
            <p class="bg-purple">{{ numberToRupiah(dataProduct.price) }}</p>
          </section>
          <section class="flex justify-between mt-4">
            <p>Tax</p>
            <p class="bg-purple">
              {{ numberToRupiah(dataProduct.pph_value) }}
            </p>
          </section>
          <section class="divider-2 w-full" style="margin: 10px 0" />
          <section class="flex justify-between mt-4">
            <h3>Total Payment</h3>
            <p class="bg-purple">
              {{ numberToRupiah(dataProduct.price + dataProduct.pph_value) }}
            </p>
          </section>
        </section>

        <section class="flex terms">
          <input type="checkbox" name="terms" id="terms" v-model="isTerms" />
          <p>
            By continuing the transaction, you agree with our
            <b>
              <nuxt-link :to="localePath('/kunci-access/terms-n-condition')">
                Terms & Conditions
              </nuxt-link>
            </b>
            and
            <b>
              <nuxt-link :to="localePath('/kunci-access/privacy-policy')">
                Privacy Policy.
              </nuxt-link>
            </b>
          </p>
        </section>

        <button
          class="w-full hover"
          @click="checkout"
          id="ga-choose-payment-desktop"
          :disabled="!isTerms"
        >
          Payment Method
        </button>
      </section>

      <section class="terms">
        <input type="checkbox" name="terms" id="terms" v-model="isTerms" />
        <p>
          By continuing the transaction, you agree with our
          <b>
            <nuxt-link :to="localePath('/kunci-access/terms-n-condition')">
              Terms & Conditions
            </nuxt-link>
          </b>
          and
          <b>
            <nuxt-link :to="localePath('/kunci-access/privacy-policy')">
              Privacy Policy.
            </nuxt-link>
          </b>
        </p>
      </section>

      <button
        class="absolute"
        @click="checkout"
        id="ga-choose-payment-mobile"
        :disabled="!isTerms"
      >
        Payment Method
      </button>
    </section>
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import { numberToRupiah } from "@/utils/price";
export default {
  name: "CheckoutPage",
  middleware: "auth",
  component: {
    Navbar,
  },
  data: () => ({
    isTerms: false,
    dataProduct: [],
  }),
  methods: {
    async checkout() {
      try {
        const payload = {
          product_type: "KUNCI_ACCESS",
          product_id: this.dataProduct.product_id,
        };
        const response = await this.$axios.$post("/commerce/cart", payload);
        this.$auth.$storage.setLocalStorage(
          "temp-checkout-kunciaccess",
          response
        );
        this.$router.push(
          this.localePath("/dashboard/kunci-access/payment-methods")
        );
      } catch (error) {
        console.log(error);
      }
    },
    numberToRupiah,
  },
  async beforeMount() {
    // if (this.$auth.loggedIn) {
    //   return this.$router.push({ path: "/dashboard" });
    // } else {
    //   return this.$router.push({ path: "/" });
    // }
    if (!this.$route.query["product_id"]) {
      this.$router.push({ path: "/kunci-access" });
    } else {
      const getDataProduct = await this.$axios.get(
        `${process.env.API_KUNCI_ID_URL}/user/kunci-access/levelings`
      );
      let productId = this.$route.query["product_id"];
      const data = getDataProduct.data.map((item) => {
        const _data = getDataProduct.data.filter(
          (item2) => item2.product_id === parseInt(productId)
        );
        item = _data;
        return item[0];
      });
      this.dataProduct = data[0];
    }
  },
};
</script>

<style>
.container-checkout-kunciaccess {
  background: #1a202c;
  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow: hidden;
}

.nav {
  background: rgba(255, 255, 255, 0.102);
}

.nav > div {
  height: 84px;
  display: flex;
  color: var(--grayscale-10);
  font-family: "Poppins", sans-serif;
  max-width: 1180px;
  margin: 0 auto;
  justify-content: space-between;
}

.nav > div > section {
  display: flex;
  align-items: center;
  height: 100%;
  z-index: 99;
  gap: 20px;
}

.nav > div > section > img {
  width: 20px;
  height: 20px;
}

.nav > div > section h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
}

.card-container {
  display: flex;
  position: relative;
  justify-content: center;
  align-items: flex-start;
  flex-grow: 1;
  padding: 40px;
}

.card-container > section {
  display: flex;
  flex-direction: column;
  width: 480px;
  backdrop-filter: blur(20.3526px);
  padding: 0 60px;
  padding-top: 20px;
  padding-bottom: 40px;
  border-radius: 20px;
  align-items: center;
  background-color: var(--bg-container);
}

.card-container > section:first-child .terms {
  margin-bottom: 10px;
}

.card-container > section:nth-child(2) {
  display: none;
}

.card-container > section > section:first-child {
  height: 60px;
  justify-content: space-between;
  align-items: center;
}

.card-container > section > section:first-child p {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.card-container > section .terms:last-child {
  display: none;
}

.card-container button {
  background: var(--gd-btn);
  height: 40px;

  display: flex;
  justify-content: center;
  align-items: center;
  border: none;

  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
  border-radius: 8px;
}

.card-container button:disabled {
  opacity: 0.5;
}

.card-container > section > button {
  margin-top: 20px;
}

.card-container > section > section:nth-child(3) {
  margin-top: 20px;
  border-radius: 12px;
  padding: 15px;
  background: #313b4b;
}

.card-container > section > section:nth-child(3) h3 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.card-container > button {
  display: none;
  bottom: 20px;
  width: calc(100% - 50px);
}

.bg-purple {
  color: #d47f2f !important;
}

.terms {
  align-items: flex-start;
  margin-top: 20px;
}

.terms p {
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: 0.003em;
}

.terms input {
  margin-right: 10px;
  margin-top: 3px;
  accent-color: #703893;
}

.terms a {
  color: #a692ed;
}
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .container-checkout-kunciaccess {
    gap: 20px;
  }

  .nav,
  .card-container > section > button,
  .card-container > section > section:first-child,
  .card-container > section > section:nth-child(2) {
    display: none;
  }

  .card-container > section:first-child .terms {
    display: none;
  }

  .card-container > section:nth-child(2) {
    display: flex;
    background: transparent;
    flex-direction: row;
    margin-bottom: 36px;
    padding-left: 0;
    padding-right: 0;
  }

  .card-container > section:nth-child(2) input {
    width: 16px;
    height: 16px;
    margin-bottom: 18px;
  }

  .card-container > section {
    padding: 15px;
  }

  .card-container > section > section:nth-child(3) {
    background: none;
    margin: 0;
    padding: 0;
  }

  .card-container {
    padding: 0 25px 20px;
    flex-direction: column;
    justify-content: space-between;
  }

  .card-container > section {
    border-radius: 12px;
    width: 100%;
  }

  .card-container > button {
    display: flex;
  }
}
</style>
