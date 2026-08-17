<i18n>
{
  "en": {
    "Jumlah KUNCI": "Staking Amount",
    "Minimum staking 50% total saldo": "Minimum staking 50% total balance",
    "Jumlah melebihi batas maksimal": "The amount exceeds the active balance",
    "Simpan": "Save"
  },
  "id": {
    "Jumlah KUNCI": "Jumlah KUNCI",
    "Minimum staking 50% total saldo": "Minimum staking 50% total saldo",
    "Jumlah melebihi batas maksimal": "Jumlah melebihi batas maksimal",
    "Simpan": "Simpan"
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <div class="header-wrapper">
        <div class="header">
          <img
            src="/icon/m-arrow-left.svg"
            alt="Back"
            @click="$router.go(-1)"
          />
          <h1>{{ $t("Jumlah KUNCI") }}</h1>
          <!-- <nuxt-link to="/staking-education">
            <img
              src="/icon/dashboard/question.svg"
              alt="education staking"
              class="m-icon"
            />
          </nuxt-link> -->
        </div>
        <div class="body">
          <div class="display-amount">
            <p v-if="amount == ''"><u>0</u> KUNCI</p>
            <p v-else>
              <u>
                {{
                  amount.toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}</u
              >
              KUNCI
            </p>
            <div class="p-warning">
              <!-- <p v-show="amount < this.kunci * 0.5">
                <span v-show="amount != 0 && amount >= 100">
                  {{ $t("Minimum staking 50% total saldo") }}
                </span>
              </p> -->
              <p v-show="amount > this.kunci * 0.98">
                {{ $t("Jumlah melebihi batas maksimal") }}
              </p>

              <p v-show="amount < 100">
                <span v-show="amount != 0"> Minimum staking 100 KUNCI </span>
              </p>
            </div>
          </div>
          <div class="m-bottom">
            <div class="asset">
              <div class="total-kunci">
                <p>Total Balance</p>
                <p>
                  {{
                    $auth.user.addresses
                      .filter((item) => item.wallet_type === "KUNCI")[0]
                      .balance.toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                  }}
                  KUNCI
                </p>
              </div>
              <div class="m-divider" />
              <div class="help-input" v-if="this.kunci > 200">
                <p @click="keyboard('limaPuluh')">50%</p>
                <p @click="keyboard('tujuhPuluhLima')">75%</p>
                <p @click="keyboard('sembilanPuluhDelapan')">98%</p>
              </div>
            </div>
            <div class="keyboard">
              <div class="box 1" @click="keyboard((amount += '1'))">1</div>
              <div class="box 2" @click="keyboard((amount += '2'))">2</div>
              <div class="box 3" @click="keyboard((amount += '3'))">3</div>
              <div class="box 4" @click="keyboard((amount += '4'))">4</div>
              <div class="box 5" @click="keyboard((amount += '5'))">5</div>
              <div class="box 6" @click="keyboard((amount += '6'))">6</div>
              <div class="box 7" @click="keyboard((amount += '7'))">7</div>
              <div class="box 8" @click="keyboard((amount += '8'))">8</div>
              <div class="box 9" @click="keyboard((amount += '9'))">9</div>
              <div class="box coma" @click="keyboard((amount += '.'))">,</div>
              <div class="box 0" @click="keyboard((amount += '0'))">0</div>
              <div class="box del" @click="deleteValue()">
                <img src="/icon/Backspace.svg" alt="delete" class="m-icon" />
              </div>
            </div>
            <button
              class="btn-simpan"
              @click="save()"
              :disabled="amount > this.kunci * 0.98 || amount < 100"
            >
              <p>{{ $t("Simpan") }}</p>
            </button>
          </div>
        </div>
      </div>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";
import { getAddressByWalletType } from "@/utils/wallet";

export default {
  middleware: "auth",
  head() {
    return {
      title: "Staking Input | Community",
    };
  },
  components: {
    SpinnerWallet,
    getAddressByWalletType,
  },
  methods: {},
  data: () => ({
    amount: "",
    kunci: 0,
    isShow: {
      infoPeriode: false,
    },
    // history: false,
    send: {
      kunci: 0,
      time: 0,
    },
    wallet: {
      id: 1,
      saldo: 2000,
    },
    periode: [
      {
        id: 1,
        time: 30,
        apy: 3,
      },
      {
        id: 2,
        time: 60,
        apy: 5,
      },
      {
        id: 3,
        time: 90,
        apy: 7,
      },
      {
        id: 4,
        time: 180,
        apy: 10,
      },
      {
        id: 5,
        time: 365,
        apy: 15,
      },
    ],
    deleteValue() {
      this.amount = this.amount.toString().slice(0, -1);
      // console.log(this.amount);
    },
    keyboard(event) {
      let data = parseFloat(event);
      if (event == "limaPuluh") {
        this.amount = this.kunci * 0.5;
      } else if (event == "tujuhPuluhLima") {
        this.amount = this.kunci * 0.75;
      } else if (event == "sembilanPuluhDelapan") {
        this.amount = this.kunci * 0.98;
      } else {
        this.amount = data;
        // console.log("data", data);
      }
    },
    save() {
      this.$auth.$storage.setLocalStorage("amount_kunci", this.amount);
      this.$router.push(
        this.localePath({
          path: "/dashboard/staking-kunci/staking-new",
        })
      );
    },
  }),
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  async beforeMount() {
    // if (this.$auth.loggedIn) {
    //   this.$router.push(this.localePath({ path: "/dashboard" }));
    // } else {
    //   this.$router.push(this.localePath({ path: "/login" }));
    // }
    try {
      this.$store.commit("set", true);
      const response = await this.$axios.get("/wallet/network");
      const networks = [];

      for (const key in response.data) {
        if (response.data.hasOwnProperty(key)) {
          networks.push({
            name: key,
            fee: response.data[key],
            address: getAddressByWalletType(this.$auth.user.addresses, key),
          });
        }
      }

      this.kunci = this.$auth.user.addresses.filter(
        (item) => item.wallet_type === "KUNCI"
      )[0].balance;

      this.$store.commit("set", false);
    } catch (error) {
      this.$store.commit("set", false);
      // console.log("error", error);
      this.$router.push(
        this.localePath({
          path:
            "/error?path=" +
            Buffer.from(window.location.href).toString("base64"),
        })
      );
    }
  },
};
</script>

<style scoped>
.layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}

.container {
  position: relative;
  width: 480px;
  min-height: 100vh;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.header-wrapper {
  width: 480px;
  position: fixed;
  top: 0;

  background: #27303f;
}

.header {
  height: 60px;
  /* width: 100%; */

  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 0.5px solid #5b6068;
  position: fixed;
  width: 480px;
  padding: 0 20px;
}

.header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  margin-left: auto;
  margin-right: auto;
}

.header img {
  cursor: pointer;
}

.header img:hover {
  opacity: 0.7;
}

.body {
  height: 100vh;
  background: #1a202c;
  gap: 25px;
  display: flex;
  flex-direction: column;
  margin-top: 60px;
}

.m-bottom {
  background: #323a49;
  height: 488px;
  width: 480px;
  padding: 20px 25px;
  position: fixed;
  bottom: 0;
}
.m-bottom > .btn-simpan {
  position: absolute;
  bottom: 20px;
  width: 89%;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  border: none;
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  color: #ffffff;
}

.m-bottom > .btn-simpan:hover {
  opacity: 0.7;
  cursor: pointer !important;
}

.m-bottom > .btn-simpan:disabled {
  opacity: 0.5;
}

.keyboard {
  display: grid;
  grid-template-columns: 31% 31% 31%;
  grid-gap: 11px;
  color: #444;
  justify-items: center;
  align-items: center;
}

.box {
  color: #fff;
  border-radius: 5px;
  padding: 20px;
  font-size: 150%;
  height: 57px;
  align-items: center;
  display: flex;
  cursor: pointer;
}

.box:active {
  opacity: 0.7;
}

.m-bottom .asset {
  margin-bottom: 25px;
}

.total-kunci {
  display: flex;
  justify-content: space-between;
}

.m-divider {
  display: block;
  width: 100%;
  margin: 0 auto;
  margin-top: 20px;
  margin-bottom: 20px;
}

.m-bottom .asset .help-input {
  display: flex;
  justify-content: space-evenly;
}

.m-bottom .asset .help-input p {
  background: #27303f;
  border: 1px solid #cecece;
  box-sizing: border-box;
  border-radius: 20px;
  padding: 7px 20px;
  cursor: pointer;
}

.m-bottom .asset .help-input p:hover {
  opacity: 0.7;
}

.body .display-amount {
  text-align: center;
  flex-grow: 1;
  margin-bottom: 549px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.body .display-amount .p-warning p {
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 150%;
  /* identical to box height, or 18px */

  letter-spacing: 0.003em;

  /* Danger/Border */

  color: #e5adaa;
  margin-top: 10px;
}

.body .display-amount p {
  font-style: normal;
  font-weight: 600;
  font-size: 28px;
  line-height: 150%;
  /* identical to box height, or 42px */

  letter-spacing: 0.003em;

  color: #9a7dff;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper,
  .header,
  .m-bottom {
    width: 100%;
  }

  .keyboard .box {
    height: 36px;
  }

  .m-bottom {
    height: 405px;
  }

  .display-amount {
    margin-bottom: 465px !important;
  }

  /* .keyboard {
    grid-template-columns: 31% 31% 31%;
  } */
}
</style>
