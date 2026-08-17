<i18n>
{
  "en": {
    "Metode Pembayaran": "Payment Method",
    "Pilih metode pembayaran": "Choose payment method",
    "Total Pembayaran": "Total payment",
    "Tiket": "Ticket",
    "Total bayar": "Total Payment",
    "Bayar": "Pay",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Mohon selesaikan pesanan Anda sebelumnya.": "Please complete your previous order."
  },
  "id": {
    "Metode Pembayaran": "Metode Pembayaran",
    "Pilih metode pembayaran": "Pilih metode pembayaran",
    "Total Pembayaran": "Total Pembayaran",
    "Tiket": "Tiket",
    "Total bayar": "Total bayar",
    "Bayar": "Bayar",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Mohon selesaikan pesanan Anda sebelumnya.": "Mohon selesaikan pesanan Anda sebelumnya."
  }
}
</i18n>

<template>
  <div class="container" id="ga-payment-checkout">
    <MobileHeader title="Metode Pembayaran" :onBack="() => $router.go(-1)" />

    <nav class="nav">
      <div class="nav-container">
        <section class="left">
          <img
            src="/icon/arrow-left.svg"
            class="back"
            alt="Back"
            @click="$router.go(-1)"
          />

          <h1 class="path-name">Checkout</h1>
        </section>
      </div>
    </nav>

    <section class="card-container">
      <section class="card">
        <section class="card-header">
          <section class="card-header-bg" />

          <section>
            <h1 class="card-title">{{ $t("Metode Pembayaran") }}</h1>
            <h3 class="card-subtitle">{{ $t("Pilih metode pembayaran") }}</h3>
          </section>
          <section style="divider-2" />

          <img
            src="/icon/white-close.svg"
            alt="Close"
            class="close"
            @click="$router.go(-1)"
          />
        </section>
        <span class="divider" />

        <!-- <form action="" class="form">
          <section
            class="card-list"
            v-for="paymentMethod in paymentMethods"
            :key="paymentMethod.id"
          >
            <h1>{{ paymentMethod.category }}</h1>

            <PaymentMethodCard
              v-for="channel in paymentMethod.channels"
              :key="channel.id"
              :method="channel"
              :selectedMethod.sync="selectedMethod"
              :setSelectedMethod="setSelectedMethod"
            />
          </section>
        </form> -->

        <form action="" class="form">
          <section
            class="card-list"
            v-for="paymentMethod in paymentMethods"
            :key="paymentMethod.id"
          >
            <h1
              @click="
                dropdown[paymentMethod.category] =
                  !dropdown[paymentMethod.category]
              "
            >
              {{ paymentMethod.category }}
              <nuxt-img
                :src="`/icon/${
                  dropdown[paymentMethod.category] ? 'Icon-up' : 'Icon-dropdown'
                }.svg`"
                alt="dropdown"
              />
            </h1>
            <PaymentMethodCard
              :style="`display:${
                dropdown[paymentMethod.category] ? 'flex' : 'none'
              }`"
              v-for="channel in paymentMethod.channels"
              :key="channel.id"
              :method="channel"
              :selectedMethod.sync="selectedMethod"
              :setSelectedMethod="setSelectedMethod"
            />
          </section>
        </form>

        <section class="spacer" />

        <section class="footer">
          <section class="footer-left">
            <small>{{ $t("Total bayar") }} </small>
            <p>{{ convertToRupiah(parseInt(total)) }}</p>
          </section>

          <button
            class="button"
            @click="onBayar"
            :disabled="!selectedMethod.id"
            id="ga-pay"
          >
            <img src="/icon/bayar.svg" alt="Bayar" />
            {{ $t("Bayar") }}
          </button>
        </section>
      </section>
    </section>
    <Spinner v-if="isLoading" />
  </div>
</template>
<script>
import PaymentMethodCard from "@/components/Payment/Checkout/PaymentMethodCard";
import RincianBayarModal from "@/components/RincianBayarModal";
import Spinner from "@/components/Spinner";
import { convertToRupiah } from "@/utils/numberFormat";
export default {
  name: "PaymentCheckoutPage",
  head() {
    return {
      title: "Checkout | DoyanRebahan",
    };
  },
  middleware: "auth",
  components: { PaymentMethodCard, RincianBayarModal, Spinner },
  data: () => ({
    isShowRincianBayar: false,
    selectedMethod: {},
    paymentMethods: [],
    total: "0",
    isLoading: true,
    dropdown: {
      "E-Wallet": false,
      "Transfer Bank": true,
    },
  }),
  async fetch() {
    try {
      this.isLoading = true;
      let response = await this.$axios.get("/payment/gateway/payment_channels");
      response.data = response.data.map((item) => {
        let _category = item.category;
        switch (item.category) {
          case "Bank Transfer":
            _category = "Transfer Bank";
            break;
        }
        let _img = "/icon/other.svg";
        let _code = item.code;
        switch (item.code) {
          case "GOPAY":
            _img = "/icon/gopay.svg";
            break;
          case "OVO":
            _img = "/icon/ovo.svg";
            break;
          case "VA_BCA":
            _img = "/icon/bca.svg";
            _code = "BCA Virtual Account";
            break;
          case "VA_PERMATA":
            _img = "/icon/permata.svg";
            _code = "Permata Virtual Account";
            break;
          case "VA_MANDIRI":
            _img = "/icon/mandiri.svg";
            _code = "Mandiri Virtual Account";
            break;
          case "VA_BNI":
            _img = "/icon/bni.svg";
            _code = "BNI Virtual Account";
            break;
          case "VA_BRI":
            _img = "/icon/bri.svg";
            _code = "BRI Virtual Account";
            break;
          case "VA_DANAMON":
            _img = "/icon/danamon.svg";
            _code = "Danamon Virtual Account";
            break;
          case "VA_CIMB":
            _img = "/icon/cimb.svg";
            _code = "CIMB Virtual Account";
            break;
          case "VA_HANA":
            _img = "/icon/hana.svg";
            _code = "HANA Virtual Account";
            break;
          default:
            _img = "/icon/other.svg";
            break;
        }
        return { ...item, img: _img, category: _category, code: _code };
      });
      const categories = [];
      response.data.forEach((item) => {
        if (!categories.includes(item.category)) {
          categories.push(item.category);
        }
      });
      this.paymentMethods = categories.map((item) => {
        const channels = response.data.filter(
          (item2) => item === item2.category
        );
        return { category: item, channels };
      });
      console.log(this.paymentMethods);
      if (this.paymentMethods[0].category === "E-Wallet") {
      }

      if (this.$auth.$storage.getLocalStorage("temp-checkout-kunciaccess")) {
        this.total = this.$auth.$storage.getLocalStorage(
          "temp-checkout-kunciaccess"
        ).subtotal;
      }

      this.isLoading = false;
    } catch (error) {
      this.$sentry.captureException(new Error(error));
      this.$toasted
        .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
          className: "toast-error",
        })
        .goAway(5000);
      this.isLoading = false;
    }
  },
  methods: {
    setSelectedMethod: function (method) {
      this.selectedMethod = method;
    },
    setIsShowRincianBayar: function (value) {
      this.isShowRincianBayar = value;
    },
    convertToRupiah,
    async onBayar() {
      try {
        this.isLoading = true;
        const responseCart = this.$auth.$storage.getLocalStorage(
          "temp-checkout-kunciaccess"
        );
        // console.log("cart", responseCart);
        const responseOrder = await this.$axios.post("/commerce/order", {
          cart: responseCart.id,
        });
        // console.log("order", responseOrder);
        // console.log("payment channel", this.selectedMethod.id);
        const responseBilling = await this.$axios.post("/payment/billing", {
          user_id: this.$auth.user.uuid,
          name: this.$auth.user.first_name + this.$auth.user.last_name,
          phone: this.$auth.user.phone_number,
          email: this.$auth.user.email,
          address: "FKS",
          city: "-",
          state: "Indonesia",
          country: "Indonesia",
          postal_code: "14350",
        });

        const responsePay = await this.$axios.post("/commerce/order/pay", {
          user_id: this.$auth.user.uuid,
          order_id: responseOrder.data.order_id,
          payment_channel: this.selectedMethod.id,
          billing: responseBilling.data.id,
        });
        window.location.href = responsePay.data.redirect_url;
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        if (
          error.response.status == 400 &&
          error.response.data.order?.length &&
          error.response.data.order[0] == "please complete your previous order."
        ) {
          this.$toasted
            .show(this.$t("Mohon selesaikan pesanan Anda sebelumnya."), {
              className: "toast-error",
            })
            .goAway(5000);
        } else {
          this.$router.push({
            path:
              "/error?path=" +
              Buffer.from(window.location.origin + "/events").toString(
                "base64"
              ),
          });
        }

        this.isLoading = false;
        return;
      }
    },
  },
  // beforeMount() {
  //   console.log(this.$auth.$storage.getLocalStorage("cart-payload"));
  // },
};
</script>

<style scoped>
.nav {
  background: #ffffff1a;
}

.nav-container {
  height: 84px;

  color: #ffffff;
  font-family: "Poppins", sans-serif;
  /* padding: 0 130px; */

  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}

.nav-container .left {
  display: flex;
  align-items: center;
  height: 100%;
  z-index: 99;

  gap: 20px;
}

.nav-container .left .back {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.nav-container .left .back:hover {
  opacity: 0.7;
}

.nav-container .left .m-back {
  width: 24px;
  height: 24px;
  cursor: pointer;
  display: none;
}

.nav-container .left h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;

  cursor: pointer;
}

.container {
  background: #1a202c;

  min-height: 100vh;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;

  display: flex;
  flex-direction: column;
}

.card-container {
  display: flex;
  justify-content: center;
  align-items: center;

  flex-grow: 1;

  padding: 40px;
}

.card {
  width: 480px;
  background: #1a202c;
  backdrop-filter: blur(20.3526px);
  padding: 40px;
  border: 1px solid #5f5f5f;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card-title {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;

  letter-spacing: 0.03em;

  margin-bottom: 10px;
}

.card-subtitle {
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-bottom: 20px;

  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}

.button-submit {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;

  color: #fff;
  text-align: center;

  width: 100%;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;

  /* Inside Auto Layout */

  flex: none;
  order: 3;
  flex-grow: 0;

  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
}

.button-submit:hover {
  opacity: 0.7;
}

.close {
  align-self: flex-end;
  cursor: pointer;
}

.close:hover {
  opacity: 0.7;
}

.card-header {
  width: 100%;
  display: flex;
  justify-content: space-between;

  position: relative;
}

.card-header-bg {
  width: 100%;
  height: 300px;
  position: absolute;
  background: url("../../../../static/illustration/payment-methods-bg.png");
  background-repeat: no-repeat;
  background-position: right top;

  top: -40px;
  right: -39px;

  border-top-right-radius: 20px;
  opacity: 0.1;
}

.card-header img {
  position: absolute;
  right: 0;
  top: 0;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  margin-top: 20px;
}

.form > section > h1 {
  display: flex;
  justify-content: space-between;
}

.card-list {
  width: 100%;
  display: flex;
  flex-direction: column;

  gap: 20px;
}

.card-list h1 {
  position: relative;
}

.footer {
  margin-top: 30px;
  position: relative;
  width: 100%;

  display: flex;
  justify-content: space-between;
}

.footer-left {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.footer-left section {
  cursor: pointer;
}

.footer-left section:hover {
  opacity: 0.7;
}

.footer-left small {
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.02em;
  color: #bbbbbb;
}

.footer-left p {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.3px;
  color: #f2f2f2;
}

.divider {
  display: block;
  width: 100%;
  border: 0.5px solid #ffffff;
  opacity: 0.5;

  margin: 0 auto;
}

.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;

  color: #fff;
  text-align: center;

  width: 100%;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;

  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  height: 40px;
  width: 130px;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

.button:disabled {
  opacity: 0.5;
}

.button img {
  display: none;
}

@media only screen and (max-width: 640px) {
  .divider {
    display: none;
  }

  .nav {
    display: none;
  }

  .nav-container .left .back {
    display: none;
  }

  .nav-container .left .m-back {
    display: block;
    position: absolute;
    left: 25px;
  }

  .nav-container .left h1 {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
    text-align: center;
    letter-spacing: 0.003em;

    cursor: pointer;
  }

  .container {
    background: #1a202c;
    min-height: 100vh;
  }

  .card-container {
    display: flex;
    align-items: unset;

    flex-grow: 1;
    padding: 0;
  }

  .card {
    width: 100%;
    background: unset;
    box-shadow: unset;
    backdrop-filter: unset;
    padding: 0;
    border: unset;
    border-radius: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .card-header-bg {
    display: none;
  }

  .card-title {
    display: none;
  }

  .card-subtitle {
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #ffffff;

    margin: 0;
    margin-top: 20px;
    padding-left: 25px;
  }

  .close {
    display: none;
  }

  .card-list {
    gap: 15px;
    padding: 0 25px;
  }

  .path-name {
    display: none;
  }

  .footer {
    margin: 0;
    padding: 15px 25px;
    border-top: 0.5px solid #666;
  }

  .spacer {
    flex-grow: 1;
  }

  .button img {
    margin-right: 4px;
    display: block;
  }
}
</style>
