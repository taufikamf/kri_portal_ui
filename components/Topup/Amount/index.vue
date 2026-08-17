<template>
  <div class="body">
    <h1>Top-up Form</h1>
    <div class="section">
      <div class="form-header">
        <h3>{{ event_name }}</h3>
      </div>
      <div class="form-body">
        <label>Nominal Top-up</label>
        <hr class="list" />
        <div class="currency-row">
          <div class="currency">
            <img src="/icon/radio-purple-fill.svg" />
            <label>IDR</label>
          </div>
          <div class="currency">
            <img src="/icon/radio-disabled.svg" />
            <label class="disabled">USD</label>
          </div>
        </div>
        <div class="input">
          <label>Choose an amount</label>
          <div class="amount-row">
            <div
              :class="
                amount === 100000 ? 'amount-border-active' : 'amount-border'
              "
              @click="() => changeAmount('100000')"
            >
              <label>IDR 100.000</label>
            </div>
            <div
              :class="
                amount === 500000 ? 'amount-border-active' : 'amount-border'
              "
              @click="() => changeAmount('500000')"
            >
              <label>IDR 500.000</label>
            </div>
            <div
              :class="
                amount === 1000000 ? 'amount-border-active' : 'amount-border'
              "
              @click="() => changeAmount('1000000')"
            >
              <label>IDR 1.000.000</label>
            </div>
          </div>
        </div>
        <div class="input">
          <label :class="errors.amount ? 'label-error' : ''"
            >Other Amount</label
          >
          <div class="other-amount">
            <input
              type="text"
              :class="errors.amount ? 'input-error' : 'input'"
              :value="formatted_amount"
              @input="
                (e) =>
                  e.target.value ? changeAmount(e.target.value) : (amount = '')
              "
            />
            <button
              class="button"
              @click="convert"
              :disabled="!amount || !currency_type"
            >
              Convert
            </button>
          </div>
          <!-- <small class="nominal-notes"
                >This event is included Split BNB Fixed Price IDR 5.000</small
              > -->
        </div>
        <div class="input">
          <label>Payment method</label>
          <!-- <model-select
                :options="options"
                v-model="method"
                placeholder="select item2"
              >
              </model-select> -->
          <select class="input" v-on:change="changePaymentMethod">
            <option value="" disabled>Select payment method</option>
            <option v-for="opt in options" :key="opt.value" :value="opt.value">
              {{ opt.text }}
            </option>
          </select>
        </div>
      </div>
      <div class="form-footer">
        <div class="row">
          <label>Amount (IDR)</label>
          <h3>{{ convertToRupiah(amount_idr) }}</h3>
        </div>
        <hr class="list" />
        <div class="row">
          <label>KUNCI Estimation</label>
          <h5>
            {{
              main.toLocaleString("id-ID", {
                maximumFractionDigits: 8,
              })
            }}
            KUNCI
          </h5>
        </div>
        <div class="row">
          <label>Reward Estimation</label>
          <h5>
            {{
              reward.toLocaleString("id-ID", {
                maximumFractionDigits: 8,
              })
            }}
            SOL
          </h5>
        </div>
        <div class="form-button">
          <button
            class="button"
            @click="next"
            :disabled="!(currency_type && amount && payment_method)"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import { convertToRupiah, convertToAngka } from "@/utils/numberFormat.js";

export default {
  name: "TopupForm",
  data() {
    return {
      options: [
        { value: "QRIS", text: "QRIS" },
        { value: "EDC", text: "EDC" },
        { value: "CASH", text: "Cash" },
      ],
      event_id: "",
      event_name: "",
      minimum_idr: "",
      maximum_idr: "",
      currency_type: this.$store.state.topup.topup?.currency_type || "IDR",
      amount: this.$store.state.topup.topup?.amount || "",
      formatted_amount: this.$store.state.topup.topup?.formatted_amount || "",
      payment_method: this.$store.state.topup.topup?.payment_method || "QRIS",
      amount_idr: this.$store.state.topup.estimation?.amount_idr || 0,
      main: this.$store.state.topup.estimation?.main || 0,
      reward: this.$store.state.topup.estimation?.reward || 0,
      isLoading: true,
      errors: {},
    };
  },
  methods: {
    convertToRupiah,
    convertToAngka,
    async getEvent() {
      console.log(this.$route);
      try {
        this.isLoading = true;
        let response = await this.$axios.get(
          "/backoffice/request/retrieve-event",
          {
            params: {
              slug: this.$route.query.event,
            },
          }
        );
        const today = new Date().setHours(0, 0, 0, 0);
        const start = new Date(response.data.event_date_start).setHours(
          0,
          0,
          0,
          0
        );
        const end = new Date(response.data.event_date_end).setHours(0, 0, 0, 0);
        if (!response.data.is_active) {
          this.$router.push({ path: this.localePath("/not-found") });
        } else if (today < start || today > end) {
          this.$router.push({ path: this.localePath("/not-found") });
        }
        this.event_id = response.data.id;
        this.event_name = response.data.event_name;
        this.minimum_idr = parseInt(
          response.data.minimum_topup.find(
            (data) => data.currency_type === "IDR"
          ).minimal_amount
        );
        this.maximum_idr = parseInt(
          response.data.minimum_topup.find(
            (data) => data.currency_type === "IDR"
          ).maximal_amount
        );
        this.isLoading = false;
      } catch (error) {
        if (error.response.status == 404) {
          this.$router.push({ path: this.localePath("/not-found") });
        }
        this.isLoading = false;
      }
    },
    changeAmount(value) {
      function convertNumber(num, locale) {
        const { format } = new Intl.NumberFormat(locale);
        const [, decimalSign] = /^0(.)1$/.exec(format(0.1));
        return +num
          .replace(new RegExp(`[^${decimalSign}\\d]`, "g"), "")
          .replace(decimalSign, ".");
      }
      const allows = [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "0",
        ",",
        ".",
      ];
      const arrVal = value.split("");
      let isAllow = true;
      arrVal.forEach((item) => {
        if (!allows.includes(item)) {
          isAllow = false;
        }
      });
      if (isAllow && arrVal[arrVal.length - 1] === ".") {
        isAllow = false;
      }
      if (isAllow) {
        if (convertToAngka(value) >= 0) {
          this.amount = convertNumber(value, "id-ID");
          this.formatted_amount = convertNumber(value, "id-ID").toLocaleString(
            "id-ID",
            {
              maximumFractionDigits: 6,
            }
          );
        } else {
          this.amount = 0;
          this.formatted_amount = "0";
        }
      } else {
        arrVal.pop();
        value = arrVal.join("");
      }
    },
    changePaymentMethod(e) {
      this.payment_method = e.target.value;
    },
    async convert() {
      const response = await this.$axios.$get("/backoffice/request/convert", {
        params: {
          fiat_amount: this.amount,
          fiat_type: this.currency_type,
        },
      });
      this.amount_idr = response.data.fiat_amount;
      this.main = response.data.token_amount;
      this.reward = response.data.reward_solana;
    },
    validate() {
      let flag = true;
      let error = {};
      if (!this.amount) {
        flag = false;
        error.amount = true;
        this.$toasted
          .show(`Please fill the amount.`, {
            className: "toast-error",
          })
          .goAway(5000);
      } else if (this.amount < this.minimum_idr) {
        flag = false;
        error.amount = true;
        this.$toasted
          .show(
            `The top amount is exceeding the minimum amount of ${convertToRupiah(
              this.minimum_idr
            )}. Please alternate the amount.`,
            {
              className: "toast-error",
            }
          )
          .goAway(5000);
      } else if (this.amount > this.maximum_idr) {
        flag = false;
        error.amount = true;
        this.$toasted
          .show(
            `The top amount is exceeding the maximum amount of ${convertToRupiah(
              this.maximum_idr
            )}. Please alternate the amount.`,
            {
              className: "toast-error",
            }
          )
          .goAway(5000);
      }
      this.errors = error;
      return flag;
    },
    async next() {
      if (!this.validate()) return;
      await this.convert();
      let topup = {
        event_id: this.event_id,
        event_name: this.event_name,
        currency_type: this.currency_type,
        amount: this.amount,
        formatted_amount: this.formatted_amount,
        payment_method: this.payment_method,
      };
      let estimation = {
        amount_idr: this.amount_idr,
        main: this.main,
        reward: this.reward,
      };
      this.$store.commit("topup/setTopup", topup);
      this.$store.commit("topup/setEstimation", estimation);
      this.$emit("next");
    },
  },
  created() {
    this.getEvent();
  },
};
</script>


<style scoped>
.body {
  width: 800px;
  margin: 0 auto;
  padding: 40px 0;
}

.section {
  margin-top: 20px;
  background: #27303f;
  border-radius: 12px;
}

.form-header {
  padding: 20px;
}

.form-body {
  padding: 20px;
  border-top: 1px solid #506281;
  border-bottom: 1px solid #506281;
}

.form-footer {
  padding: 20px;
}

.form-footer .row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-footer .row label {
  color: #9dabc3;
}

.form-button {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.list {
  border: 0.5px solid #506281;
  margin: 10px 0;
}

.currency-row {
  display: flex;
  margin: 20px 0;
}

.currency {
  display: flex;
}

.currency label {
  margin: 0 20px 0 5px;
}

.amount-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
  margin-top: 8px;
}

.amount-border {
  border: 1px solid #9dabc3;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
  color: #9dabc3;
}

.amount-border-active {
  border: 2px solid #fff;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
  color: #fff;
}

.other-amount {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 10px;
  align-items: center;
}

.other-amount .button {
  height: 48px;
}

label.disabled {
  color: #42526b;
}

.input {
  position: relative;
  margin-bottom: 10px;
}

.input input {
  width: 100%;
  height: 48px;

  background: transparent;
  border: 1px solid #506281;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;
  outline: none;

  margin-top: 8px;
  font-family: "Poppins", sans-serif;
  color: #fff;
}

.label-error {
  color: #dd453c;
}

.input-error {
  width: 100%;
  height: 48px;

  background: transparent;
  border: 1px solid #dd453c !important;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;
  outline: none;

  margin-top: 8px;
  font-family: "Poppins", sans-serif;
  color: #fff;
}

.input input:focus {
  box-shadow: 0px 10px 90px rgba(255, 255, 255, 0.1);
  border: 1px solid #fff;
}

.input select {
  width: 100%;
  height: 48px;

  background: transparent;
  border: 1px solid #506281;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;
  outline: none;

  margin-top: 8px;
  font-family: "Poppins", sans-serif;
  color: #fff;
}

.input select option {
  background: #27303f;
  color: #fff;
}

.input select:focus {
  box-shadow: 0px 10px 90px rgba(255, 255, 255, 0.1);
  border: 1px solid #fff;
}

.input select option {
  background: #27303f;
  color: #fff;
}

.nominal-notes {
  display: flex;
  justify-content: flex-end;
  color: #9dabc3;
}

.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: 100%;
  height: 44px;
  color: #fff;
  text-align: center;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;
}

.button:hover:not([disabled]) {
  opacity: 0.7;
}

.button:disabled {
  opacity: 0.5;
}

@media only screen and (max-width: 640px) {
  .body {
    width: 480px;
    padding: 20px;
  }
}
</style>