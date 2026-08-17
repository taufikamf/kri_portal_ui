<template>
  <div class="body">
    <h1>Top-up Form</h1>
    <div class="section">
      <div class="form-header">
        <h3>Hammersonic 2023</h3>
      </div>
      <div class="form-body">
        <label>Personal Info</label>
        <hr class="list" />
        <!-- <div class="input">
              <label>Fullname</label>
              <input type="text" class="input" />
            </div> -->
        <div class="input">
          <label>Email</label>
          <input
            type="text"
            :value="email"
            @input="changeEmail"
            :class="errors.email ? 'input-error' : 'input'"
            placeholder="Enter your email"
          />
          <small
            ><b>Caution:</b> Please ensure the email you entered is correct to
            receive Top-up transaction notifications and receipts.</small
          >
        </div>
        <div class="input">
          <label>Mobile Number</label>
          <input
            type="text"
            :value="phone_number"
            @input="changePhoneNumber"
            class="input"
            placeholder="Enter your phone number"
          />
        </div>
        <div class="form-terms">
          <input type="checkbox" name="terms" id="terms" v-model="tnc" />
          <p>
            By ticking, you agree to our
            <b
              ><nuxt-link
                :to="localePath('/topup/terms-n-condition')"
                target="_blank"
                >Terms & Conditions</nuxt-link
              ></b
            >
            and
            <b
              ><nuxt-link
                :to="localePath('/topup/privacy-policy')"
                target="_blank"
                >Privacy Policy</nuxt-link
              ></b
            >.
          </p>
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
            class="button-secondary"
            @click.prevent.stop="() => $emit('back')"
          >
            Back
          </button>
          <button
            class="button"
            @click="next"
            :disabled="!(email && phone_number && tnc)"
          >
            Top-up
          </button>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import { convertToRupiah } from "@/utils/numberFormat.js";

export default {
  name: "TopupForm",
  data() {
    return {
      email: this.$store.state.topup.personal?.email || "",
      phone_number: this.$store.state.topup.personal?.phone_number || "",
      tnc: false,
      amount_idr: this.$store.state.topup.estimation?.amount_idr || 0,
      main: this.$store.state.topup.estimation?.main || 0,
      reward: this.$store.state.topup.estimation?.reward || 0,
      errors: {},
    };
  },
  methods: {
    convertToRupiah,
    changeEmail(e) {
      this.email = e.target.value;
    },
    changePhoneNumber(e) {
      let val = e.target.value;
      // It can only be positive integer or empty, and the rule can be modified according to the requirement.
      if (/^[0-9]\d*$|^$/.test(val) && val.length <= 15) {
        this.phone_number = val;
      } else {
        e.target.value = this.phone_number;
      }
    },
    validate() {
      let flag = true;
      let error = {};
      if (
        !this.email
          .toLowerCase()
          .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          )
      ) {
        flag = false;
        error.email = true;
        this.$toasted
          .show("Email is invalid format", {
            className: "toast-error",
          })
          .goAway(5000);
      }
      this.errors = error;
      return flag;
    },
    next() {
      if (!this.validate()) return;
      let data = {
        email: this.email,
        phone_number: this.phone_number,
      };
      this.$store.commit("topup/setPersonal", data);
      this.$emit("next");
    },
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
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 10px;
  align-items: center;
  margin-top: 10px;
}

.form-button .left p {
  color: #9dabc3;
}

.form-button .right {
  margin-left: auto;
}

.form-terms {
  display: flex;
}

.form-terms p {
  margin-left: 10px;
}

.form-terms a {
  color: #a692ed;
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

.amount-border .active {
  color: #fff;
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
  color: #fff;
  border: 1px solid #506281;
  box-sizing: border-box;
  border-radius: 8px;

  padding: 15px 16px;
  outline: none;

  margin-top: 8px;
  font-family: "Poppins", sans-serif;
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

.input small {
  color: #7186a7;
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

.button-secondary {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: 100%;
  height: 44px;
  color: #a692ed;
  text-align: center;
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid #a692ed;
  background: transparent;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;
  margin-right: 10px;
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