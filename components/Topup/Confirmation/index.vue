<template>
  <div class="body">
    <h1>Top-up Confirmation</h1>
    <div class="section">
      <div class="form-body">
        <div class="border">
          <div class="section-header">
            <p>Amount (IDR)</p>
            <h1>{{ convertToRupiah(amount_idr) }}</h1>
            <p>Est. {{ main }} KUNCI</p>
          </div>
          <div class="section-body">
            <div class="section-row">
              <label class="title">Event</label>
              <label>{{ event_name }}</label>
            </div>
            <hr class="list" />
            <div class="section-row">
              <label class="title">Email</label>
              <label>{{ email }}</label>
            </div>
            <hr class="list" />
            <div class="section-row">
              <label class="title">Mobile Number</label>
              <label>{{ phone_number }}</label>
            </div>
            <hr class="list" />
            <div class="section-row">
              <label class="title">Payment Method</label>
              <label>{{ payment_method }}</label>
            </div>
          </div>
        </div>
      </div>
      <div class="form-footer">
        <div class="form-button">
          <button
            class="button-secondary"
            @click.prevent.stop="() => $emit('back')"
          >
            Cancel
          </button>
          <button
            class="button"
            @click.prevent.stop="topup"
            :disabled="isSubmit"
          >
            Yes, Confirm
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
      amount_idr: this.$store.state.topup.estimation?.amount_idr || "",
      main: this.$store.state.topup.estimation?.main || "",
      event_id: this.$store.state.topup.topup?.event_id || "",
      event_name: this.$store.state.topup.topup?.event_name || "",
      email: this.$store.state.topup.personal?.email || "",
      phone_number: this.$store.state.topup.personal?.phone_number || "",
      payment_method: this.$store.state.topup.topup?.payment_method || "",
      currency_type: this.$store.state.topup.topup?.currency_type || "",
      isSubmit: false,
    };
  },
  methods: {
    convertToRupiah,
    async topup() {
      try {
        this.isSubmit = true;
        const response = await this.$axios.$post("/backoffice/request", {
          topup_event: this.event_id,
          fiat_type: this.currency_type,
          payment_type: this.payment_method,
          amount: this.amount_idr,
          email: this.email,
          phone_number: this.phone_number,
        });
        this.$router.replace({
          path: "/topup/submit",
          query: {
            transaction_id: response.transaction_id,
            email: response.email,
          },
        });
      } catch (error) {
        this.$router.push({
          path:
            "/error?path=" +
            Buffer.from(window.location.href).toString("base64"),
        });
        this.isSubmit = false;
      }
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

.form-body {
  padding: 20px;
  border-bottom: 1px solid #506281;
}

.border {
  border: 1px solid #506281;
  border-radius: 8px;
}

.form-footer {
  padding: 20px;
}

.form-button {
  display: flex;
  justify-content: flex-end;
}

.list {
  border: 0.5px solid #506281;
  margin: 10px 0;
}

.button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: 160px;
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

.button-secondary {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: 160px;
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

.button-secondary:hover:not([disabled]) {
  opacity: 0.7;
}

.button-secondary:disabled {
  opacity: 0.5;
}

.section-header {
  text-align: center;
  padding: 20px;
  border-bottom: 1px solid #506281;
}

.section-header p {
  color: #9dabc3;
}

.section-body {
  padding: 20px;
}

.section-row {
  display: flex;
  justify-content: space-between;
}

.section-row .title {
  color: #9dabc3;
}

@media only screen and (max-width: 640px) {
  .body {
    width: 480px;
    padding: 20px;
  }
}
</style>