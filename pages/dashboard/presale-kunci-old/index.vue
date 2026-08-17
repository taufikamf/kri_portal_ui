<template>
  <div class="container">
    <!-- <MobileHeader
      title="Presale Kunci Token"
      :onBack="() => $router.push({ path: '/dashboard' })"
    />
    <nav class="nav">
      <div class="nav-container">
        <section class="left">
          <img
            src="/icon/arrow-left.svg"
            alt="Back"
            @click="$router.push({ path: '/dashboard/info-akun' })"
          />
          <h1 class="brandName">Presale Kunci</h1>
        </section>
      </div>
    </nav>
    <section class="card-wrapper">
      <section class="card">
        <section class="body">
          <section class="card-header-bg" />
          <h1 class="card-title">Presale Kunci Token</h1>
          <h3 class="card-subtitle" v-if="isError">
            Telah terjadi kesalahan mohon
            <a
              href="javascript:window.location.href=window.location.href"
              style="color: #a692ed; text-decoration: none"
            >
              refresh
            </a>
            halaman
          </h3>

          <Fragment v-else>
            <h3 class="card-subtitle">Rate: 1 KUNCI = Rp{{ rateKNC }}</h3>
            <form action="" class="form">
              <div class="input-group">
                <label for="nominal">Nominal (Rp)</label>
                <br class="br" />
                <section>
                  <input
                    id="nominal"
                    type="text"
                    placeholder="nominal"
                    :value="formattedNominal"
                    @input="onChangeNominal"
                    class="input"
                    :style="{ borderColor: errorMin ? '#FF3225' : '' }"
                  />
                  <section class="buttons">
                    <button
                      class="button"
                      @click="onMinus"
                      :disabled="nominal <= minNominal"
                      type="button"
                    >
                      <img
                        :src="`/icon/input/${
                          nominal <= minNominal ? 'grey' : 'white'
                        }-minus.svg`"
                        alt="Minus"
                      />
                    </button>
                    <section class="button" @click="onPlus">
                      <img src="/icon/input/white-plus.svg" alt="Plus" />
                    </section>
                  </section>
                </section>
                <small
                  :style="{
                    color: errorMin ? '#FF3225' : '#04B200',
                  }"
                >
                  Min. pemesanan {{ numberFormat(minToken) }} Token atau&nbsp;
                  {{ convertToRupiah(minNominal) }}
                </small>
              </div>
              <div class="input-group">
                <label for="nominal">Token yang didapat</label>
                <input
                  id="token"
                  type="text"
                  :value="formattedToken"
                  readOnly
                  class="input"
                />
              </div>
            </form>
            <Button
              title="Konfirmasi"
              :isDisabled="errorMin"
              :onClick="() => setIsShowRincianBayar(true)"
            />
          </Fragment>
        </section>
      </section>
    </section>
    <RincianBayarModal
      :isShow="isShowRincianBayar"
      :setIsShow="setIsShowRincianBayar"
      :items="[
        { title: 'Nominal', value: convertToRupiah(nominal) },
        { title: 'Jumlah Token', value: formattedToken },
        { title: 'Sub total', value: convertToRupiah(nominal) },
      ]"
      :onBayar="() => onKonfirmasi()"
    />
    <Spinner v-if="isLoading" /> -->
  </div>
</template>

<script>
// import {
//   convertToAngka,
//   convertToRupiah,
//   numberFormat,
// } from "@/utils/numberFormat";
// import RincianBayarModal from "@/components/RincianBayarModal";
// import MobileHeader from "@/components/MobileHeader";
// import Button from "@/components/Button";
// import Spinner from "@/components/Spinner";
// import { Fragment } from "vue-fragment";

export default {
  // name: "DashboardPresaleKunciPage",
  // head() {
  //   return {
  //     title: "Presale Kunci | Community",
  //   };
  // },
  // watch: {
  //   rateKNC() {
  //     this.token = this.nominal / this.rateKNC;
  //     this.minToken = this.minNominal / this.rateKNC;
  //     this.formattedToken =
  //       this.token.toLocaleString("id-ID", {
  //         minimumFractionDigits: this.token % 1 === 0 ? 0 : 6,
  //       }) + " Token";
  //   },
  //   nominal() {
  //     this.formattedNominal = convertToRupiah(this.nominal);
  //     this.token = this.nominal / this.rateKNC;
  //     this.formattedToken =
  //       this.token.toLocaleString("id-ID", {
  //         minimumFractionDigits: this.token % 1 === 0 ? 0 : 6,
  //       }) + " Token";

  //     this.errorMin = this.nominal < this.minNominal;
  //   },
  // },
  // middleware: "auth",
  // components: {
  //   RincianBayarModal,
  //   MobileHeader,
  //   Button,
  //   Spinner,
  //   Fragment,
  // },

  // data: () => {
  //   let rateKNC = 0; // Harga tukar KNC
  //   const minNominal = 150000;
  //   const minToken = minNominal / rateKNC; // Minimal token yang bisa dipesan
  //   const nominal = minNominal;
  //   const token = nominal / rateKNC;
  //   const formattedToken =
  //     token.toLocaleString("id-ID", {
  //       minimumFractionDigits: token % 1 === 0 ? 0 : 6,
  //     }) + " Token";

  //   return {
  //     minToken,
  //     rateKNC,
  //     minNominal,
  //     errorMin: false,
  //     nominal,
  //     token,
  //     formattedToken,
  //     formattedNominal: convertToRupiah(nominal),
  //     isShowRincianBayar: false,
  //     isLoading: false,
  //     referralMaster: "",
  //     isError: false,
  //   };
  // },

  // methods: {
  //   convertToRupiah,
  //   numberFormat,
  //   onMinus: function () {
  //     if (this.nominal >= 250000) {
  //       this.nominal -= 100000;

  //       return;
  //     }
  //     this.nominal = this.minNominal;
  //   },
  //   onPlus: function () {
  //     this.nominal += 100000;

  //     return;
  //   },
  //   onChangeNominal: function (e) {
  //     if (convertToAngka(e.target.value) >= 0) {
  //       this.nominal = convertToAngka(e.target.value);
  //     }
  //   },
  //   setIsShowRincianBayar: function (value) {
  //     this.isShowRincianBayar = value;
  //   },
  //   async onKonfirmasi() {
  //     if (!this.$auth.user.status_kyc) {
  //       this.$router.push({ path: "/dashboard" });
  //     }
  //     try {
  //       this.isLoading = true;
  //       // await this.$axios.post("/commerce/cart", {
  //       //   product_type: "KUNCI",
  //       //   product_data: {
  //       //     idr_value: this.nominal,
  //       //     referral_code: this.$auth.user.referral_from || this.referralMaster,
  //       //   },
  //       // });

  //       this.$auth.$storage.setLocalStorage("cart-payload", {
  //         product_type: "KUNCI",
  //         product_data: {
  //           idr_value: this.nominal,
  //           referral_code: this.$auth.user.referral_from || this.referralMaster,
  //         },
  //       });
  //       // Reset
  //       this.nominal = this.minNominal;

  //       this.$router.push({ path: "/payment/checkout" });
  //       this.isShowRincianBayar = false;
  //     } catch (error) {
  //       this.$sentry.captureException(new Error(error));
  //       if (error.response.data.status == 500) {
  //         this.$toasted
  //           .show("Mohon maaf ada permasalahan di server kami", {
  //             className: "toast-error",
  //           })
  //           .goAway(5000);
  //       }
  //       this.isLoading = false;
  //     }
  //   },
  // },
  beforeMount() {
    if (this.$route.path == "/dashboard/presale-kunci") {
      this.$router.push({ path: "/dashboard/info-akun" });
    }
    //   if (!this.$auth.user.status_kyc) {
    //     this.$router.push({ path: "/dashboard/info-akun" });
    //   }
    //   this.$auth.$storage.removeLocalStorage("cart-payload");
    // },
    // fetch() {
    //   this.isLoading = true;

    //   this.$axios
    //     .get("/user/referral/master")
    //     .then((response) => {
    //       this.rateKNC = response.data.kunci_value;
    //       this.referralMaster = response.data.master;
    //     })
    //     .catch((err) => {
    //       this.$sentry.captureException(new Error(err));
    //       this.isError = true;
    //     });
    //   this.isLoading = false;
  },
};
</script>

<style scoped>
/* .nav {
  background: #ffffff1a;
}

.nav-container {
  height: 84px;

  color: #ffffff;
  font-family: "Poppins", sans-serif;

  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}

.left {
  display: flex;
  align-items: center;
  height: 100%;
  z-index: 99;

  gap: 20px;
}

.left img {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.left img:hover {
  opacity: 0.7;
}

.left h1 {
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;

  cursor: pointer;
}

.container {
  background: #1A202C;

  min-height: 100vh;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
}

.card-wrapper {
  flex-grow: 1;
  position: relative;
  overflow-y: hidden;
  min-height: 470px;
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  position: fixed;

  border: 1px solid #5f5f5f;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
}

.body {
  padding: 40px;
  position: relative;
}

.card-header-bg {
  width: 100%;
  height: 100%;
  position: absolute;
  background: url("@/static/illustration/payment-methods-bg.png");
  background-repeat: no-repeat;
  background-position: right top;

  top: 0px;
  right: 0px;

  border-top-right-radius: 20px;
  opacity: 0.1;
  z-index: -1;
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

.close {
  align-self: flex-start;
  cursor: pointer;
}

.close:hover {
  opacity: 0.7;
}

.form {
  margin-top: 20px;
  flex-grow: 1;
}

.input-group {
  position: relative;
  margin-bottom: 20px;
}

.input {
  width: 100%;
  height: 48px;

  background: #ffffff;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;
  outline: none;

  font-family: "Poppins", sans-serif;

  font-weight: 600;
  font-size: 16px;
  line-height: 32px;
  letter-spacing: 0.03em;
  color: #333333;
}

.input-group label {
  font-weight: 600;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.input:focus {
  box-shadow: "0px 10px 90px rgba(83, 43, 220, 0.9)";
  border: "1px solid #532BDC";
}

.buttons {
  position: absolute;
  top: 50%;
  transform: translate(0, -50%);
  right: 16px;

  cursor: pointer;

  display: flex;
  gap: 15px;
}

.buttons .button {
  width: 32px;
  height: 32px;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;

  border: none;
  color: #fff;

  font-size: 24px;
  font-weight: 700;

  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.buttons .button:disabled {
  background: #e7e7e7;
}

.input-group small {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}

@media only screen and (max-width: 640px) {
  .container {
    background: #1a202c;
    overflow: hidden;
  }

  .nav,
  .card-header-bg,
  .card-title {
    display: none;
  }

  .card-wrapper {
    flex-grow: 1;
    position: static;
    min-height: auto;

    display: flex;
    padding: 20px 25px 25px 25px;
  }

  .card {
    position: static;
    transform: unset;
    border: none;

    width: 100%;
    background: unset;
    box-shadow: unset;
    backdrop-filter: unset;
    border-radius: unset;

    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .body {
    padding: unset;
    position: unset;

    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .card-subtitle {
    margin: 0;
    font-weight: 500;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;

    color: #fff;
    padding: 8px 10px;
    background: #193371;

    border: 0.5px solid #3267e3;
    box-sizing: border-box;
    border-radius: 8px;
  }

  .form {
    margin-top: 15px;
  }

  .input-group {
    margin-bottom: 15px;
  }

  .input {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid #bbb;
    border-radius: 12px;

    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #ffffff;
    font-weight: 400;

    margin-top: 10px;
  }

  .input-group label {
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #cecece;
    font-weight: 400;
  }

  .input:focus {
    box-shadow: "0px 10px 90px rgba(83, 43, 220, 0.9)";
    border: "1px solid #532BDC";
  }

  .buttons {
    transform: translate(0, -36%);
  }

  .buttons .button:disabled {
    border: 1px solid #e8e9ec;
    background: transparent;
    border-radius: 8px;
  }

  .powered-by {
    margin-top: 10px;
  }
} */
</style>
