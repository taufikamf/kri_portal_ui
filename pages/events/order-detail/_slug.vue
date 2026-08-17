<i18n>
{
  "en": {
    "Data Pemesan": "Data Order",
    "telah diisi": "has been filled",
    "Ubah": "Change",
    "Info Pemesan": "Order Info",
    "Nama": "Name",
    "Masukan nama lengkap Anda": "Input your full name",
    "No Hp": "Phone Number",
    "Masukan no hp Anda": "Input your phone number",
    "Email": "Email",
    "Masukan alamat email Anda": "Input your email",
    "Simpan": "Save",
    "Dengan ini saya menyetujui bahwa data yang telah diisi akan digunakan untuk keperluan pemasaran. Saya juga menyetujui": "I hereby agree that the data that has been filled in will be used for marketing purposes. I also agree",
    "Syarat dan Ketentuan": "Terms and Condition",
    "yang berlaku.": "that is apply.",
    "Pesan Tiket": "Book Ticket",
    "Pilih varian tiket": "Choose ticket variant",
    "Varian Tiket": "Varian Tiket"
  },
  "id": {
    "Data Pemesan": "Data Pemesan",
    "telah diisi": "telah diisi",
    "Ubah": "Ubah",
    "Info Pemesan": "Info Pemesan",
    "Nama": "Nama",
    "Masukan nama lengkap Anda": "Masukan nama lengkap Anda",
    "No Hp": "No Hp",
    "Masukan no hp Anda": "Masukan no hp Anda",
    "Email": "Email",
    "Masukan alamat email Anda": "Masukan alamat email Anda",
    "Simpan": "Simpan",
    "Dengan ini saya menyetujui bahwa data yang telah diisi akan digunakan untuk keperluan pemasaran. Saya juga menyetujui": "Dengan ini saya menyetujui bahwa data yang telah diisi akan digunakan untuk keperluan pemasaran. Saya juga menyetujui",
    "Syarat dan Ketentuan": "Syarat dan Ketentuan",
    "yang berlaku.": "yang berlaku.",
    "Pesan Tiket": "Pesan Tiket",
    "Pilih varian tiket": "Pilih varian tiket",
    "Varian Tiket": "Variant Ticket"
  }
}
</i18n>

<template>
  <client-only>
    <div class="container flex" id="ga-checkout">
      <MobileHeader
        :title="$t('Data Pemesan')"
        :onBack="() => $router.go(-1)"
      />

      <nav class="nav">
        <div class="flex">
          <section class="flex">
            <img
              src="/icon/arrow-left.svg"
              alt="Back"
              @click="$router.go(-1)"
              class="hover"
            />

            <h1>{{ $t("Data Pemesan") }}</h1>
          </section>
        </div>
      </nav>

      <section class="card-container flex relative">
        <section class="flex details-container">
          <section class="flex w-full">
            <img
              src="/icon/m-arrow-left.svg"
              @click="$router.go(-1)"
              alt="Back"
              class="hover"
            />
            <p>{{ $t("Data Pemesan") }}</p>
            <section style="width: 24px; height: 24px" />
          </section>

          <section class="divider-2 w-full" />

          <section
            class="w-full"
            v-for="(customer, index) in customers"
            :key="customer.id"
          >
            <section class="order-filled" v-if="customer.isFilled">
              <img src="/icon/input/white-check.svg" />
              <p>{{ $t("Data Pemesan") }} {{ customer.id }}</p>
              <p class="change" @click="change(index)">
                {{ $t("Ubah") }}
              </p>
            </section>
            <section class="order-detail" v-else>
              <section class="flex">
                <p class="info-title">
                  {{ $t("Info Pemesan") }} {{ customer.id }}
                </p>
                <section class="badge flex">
                  <section
                    class="flex"
                    :style="`background-color: ${customer.variant_color}`"
                  >
                    <p style="text-transform: capitalize">
                      {{ (customer.variant || "").toLowerCase() }}
                    </p>
                  </section>
                </section>
              </section>
              <section class="variant" v-if="index === 0 && options.length > 1">
                <label> {{ $t("Varian Tiket") }}</label>
                <select
                  id="variant"
                  name="variant"
                  :value="variant"
                  @change="(event) => changeVariant(event)"
                >
                  <option
                    v-for="opt in options"
                    :key="opt.value"
                    :value="opt.value"
                  >
                    {{ opt.text }}
                  </option>
                </select>
              </section>
              <div class="input">
                <label :for="`name${index}`">{{ $t("Nama") }}</label>
                <input
                  type="text"
                  :placeholder="$t('Masukan nama lengkap Anda')"
                  :id="`name${index}`"
                  v-model="customer.name"
                  required
                />
              </div>
              <div class="input">
                <label :for="`phone_number${index}`">{{ $t("No Hp") }}</label>
                <input
                  type="text"
                  :placeholder="$t('Masukan no hp Anda')"
                  :for="`phone_number${index}`"
                  :value="customer.phone_number"
                  @input="(event) => onChangeNomorHp(event, index)"
                  required
                />
              </div>
              <div class="input">
                <label :for="`email${index}`">{{ $t("Email") }}</label>
                <input
                  class="email"
                  type="text"
                  :placeholder="$t('Masukan alamat email Anda')"
                  :id="`email${index}`"
                  v-model="customer.email"
                  :disabled="index === 0"
                  required
                />
              </div>
              <button
                class="btn-save"
                @click="save(index)"
                :disabled="checkValidateSave(customer, index)"
              >
                {{ $t("Simpan") }}
              </button>
            </section>
          </section>

          <section class="terms">
            <input type="checkbox" name="terms" id="terms" v-model="isTerms" />
            <p>
              {{
                $t(
                  "Dengan ini saya menyetujui bahwa data yang telah diisi akan digunakan untuk keperluan pemasaran. Saya juga menyetujui"
                )
              }}
              <b>
                <nuxt-link :to="localePath('/terms-n-condition')">
                  {{ $t("Syarat dan Ketentuan") }}</nuxt-link
                >
              </b>
              {{ $t("yang berlaku.") }}
            </p>
          </section>
          <button
            class="w-full hover btn-pesan"
            @click="checkout"
            :disabled="!isValidate || !isTerms"
            id="ga-choose-payment-desktop"
          >
            {{ $t("Pesan Tiket") }}
          </button>
        </section>

        <button
          class="absolute"
          @click="checkout"
          :disabled="!isValidate || !isTerms"
          id="ga-choose-payment-mobile"
        >
          {{ $t("Pesan Tiket") }}
        </button>
      </section>

      <!-- <Spinner v-if="isLoading" /> -->
    </div>
  </client-only>
</template>

<script>
import Spinner from "@/components/Spinner";
import { getDate, getFullYear, getMonthName } from "@/utils/dateUtils.js";

export default {
  middleware: "auth",
  components: {
    Spinner,
  },
  data: () => ({
    options: [],
    variant: "",
    full_name: "",
    phone_number: "",
    email: "",
    detail: {
      event_name: "",
      ticket_price: 0,
    },
    customers: [],
    isTerms: false,
    isValidate: false,
  }),
  methods: {
    getDate,
    getFullYear,
    getMonthName,
    changeVariant(event) {
      if (this.customers[0].variant != event.target.value) {
        var old_ticket = { ...this.customers[0] };
        var new_ticket = this.customers.find(
          (data) => data.variant === event.target.value
        );
        var new_index = [...this.customers]
          .map(function (e) {
            return e.product_id;
          })
          .indexOf(new_ticket.product_id);

        this.customers[0].product_id = new_ticket.product_id;
        this.customers[0].variant = new_ticket.variant;
        this.customers[0].variant_color = new_ticket.variant_color;
        this.customers[new_index].product_id = old_ticket.product_id;
        this.customers[new_index].variant = old_ticket.variant;
        this.customers[new_index].variant_color = old_ticket.variant_color;
      }
      this.variant = event.target.value;
    },
    change(index) {
      this.customers[index].isFilled = false;
      this.checkValidate();
    },
    save(index) {
      if (!this.customers[index].name) return;
      if (!this.customers[index].phone_number) return;
      if (!this.customers[index].email) return;
      this.customers[index].isFilled = true;
      this.checkValidate();
    },
    onChangeNomorHp(event, index) {
      let val = event.target.value;
      // It can only be positive integer or empty, and the rule can be modified according to the requirement.
      if (/^[0-9]\d*$|^$/.test(val) && val.length <= 13) {
        this.customers[index].phone_number = val;
      } else {
        event.target.value = this.customers[index].phone_number;
      }
    },
    checkValidateSave(data, index) {
      let flag = false;
      this.customers.forEach((cust, custIndex) => {
        if (custIndex < index && !cust.isFilled) flag = true;
      });
      if (!data.name || !data.email || !data.phone_number || flag) return true;
      else if (
        !data.email
          .toLowerCase()
          .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          ) 
      )
        return true;
      return false;
    },
    checkValidate() {
      let flag = true;
      this.customers.forEach((data) => {
        // if (!data.name) {
        //   flag = false;
        // }
        // if (!data.phone_number) {
        //   flag = false;
        // }
        // if (!data.email) {
        //   flag = false;
        // }
        if (!data.isFilled) {
          flag = false;
        }
      });
      this.isValidate = flag;
    },
    checkout() {
      const _detail = { ...this.detail };
      _detail.customers = this.customers;

      this.$auth.$storage.setLocalStorage("EVENT_PAYMENT_DETAIL", _detail);

      this.$router.push(this.localePath("/events/checkout/" + _detail.slug));
    },
  },
  async beforeMount() {
    this.$store.commit("set", true);
    try {
      const response = await this.$axios.get("/user/profile");
      this.full_name = response.data.last_name
        ? response.data.first_name + " " + response.data.last_name
        : response.data.first_name;
      this.phone_number = response.data.phone_number;
      this.email = response.data.email;
    } catch (error) {
      console.log(error);
      this.$sentry.captureException(new Error(error));
      this.$router.push({
        path:
          "/error?path=" + Buffer.from(window.location.href).toString("base64"),
      });
    }
    this.$store.commit("set", false);

    const _detail = this.$auth.$storage.getLocalStorage("EVENT_PAYMENT_DETAIL");

    if (_detail) {
      this.detail = _detail;
      var number = 0;
      var options = [];
      _detail.ticket_event.map((data, index) => {
        options.push({
          text: data.ticket_variant.variant_name,
          value: data.ticket_variant.variant_name,
        });
        for (var i = 0; i < data.qty; i++) {
          number++;
          if (number === 1) {
            this.variant = data.ticket_variant.variant_name;
            this.customers.push({
              id: number,
              product_id: data.product,
              variant: data.ticket_variant.variant_name,
              variant_color: data.ticket_variant.color,
              name: this.full_name,
              phone_number: this.phone_number,
              email: this.email,
              isFilled: false,
            });
          } else {
            this.customers.push({
              id: number,
              product_id: data.product,
              variant: data.ticket_variant.variant_name,
              variant_color: data.ticket_variant.color,
              name: "",
              phone_number: "",
              email: "",
              isFilled: false,
            });
          }
        }
      });
      this.options = options;
    } else {
      this.$router.push("/events");
    }
  },
};
</script>

<style scoped>
* {
  font-family: "Poppins", sans-serif;
}
.nav {
  background: rgba(255, 255, 255, 0.102);
}

.nav > div {
  height: 84px;
  color: var(--grayscale-10);
  font-family: "Poppins", sans-serif;
  max-width: 1180px;
  margin: 0 auto;
  justify-content: space-between;
}

.nav > div > section {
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

.container {
  background: var(--bg-artboard);
  min-height: 100vh;
  color: var(--grayscale-10);
  font-family: "Poppins", sans-serif;
  flex-direction: column;
}

.card-container {
  justify-content: center;
  align-items: flex-start;
  flex-grow: 1;
  padding: 40px;
}

.card-container > section {
  width: 600px;
  background: var(--bg-container);
  backdrop-filter: blur(20.3526px);
  padding: 0 60px;
  padding-top: 20px;
  padding-bottom: 40px;
  border-radius: 20px;
  flex-direction: column;
  align-items: center;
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

.card-container > section > button {
  margin-top: 20px;
}

.card-container .order-detail {
  margin-top: 20px;
  border-radius: 12px;
  padding: 15px;
  background: transparent;
  border: 1px solid #455066;
}

.card-container .order-detail h3 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.card-container .order-detail small {
  margin-top: 5px;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

.card-container .order-detail p {
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.card-container > button {
  display: none;
  bottom: 20px;
  width: calc(100% - 50px);
}

.mt-4 {
  margin-top: 20px;
}

.bg-purple {
  color: #d47f2f !important;
}

.info-title {
  margin-bottom: 20px;
}

.input {
  position: relative;
}

.input input {
  width: 100%;
  height: 36px;
  background: #323d4d;
  border: 1px solid #858585;
  color: #fff;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 15px 16px;
  outline: none;
  margin-top: 8px;
  margin-bottom: 10px;
  font-family: "Poppins", sans-serif;
}

.input label {
  font-weight: 350;
  font-size: 14px;
}

.input input:focus {
  border: 1px solid #fff;
}

.btn-save {
  padding: 20px;
  margin-left: auto;
}

.order-filled {
  padding: 10px 20px;
  display: flex;
  background: linear-gradient(90.41deg, #17ce7a 0.26%, #68eeb0 101.39%);
  border-radius: 10px;
  margin-top: 20px;
}

.order-filled img {
  margin-right: 10px;
}

.order-filled .change {
  color: #7656e3;
  text-decoration: underline;
  margin-left: auto;
}

.terms {
  display: flex;
  align-items: flex-start;
  margin-top: 20px;
}

.terms input {
  margin-right: 10px;
  margin-top: 6px;
  accent-color: #703893;
}

.terms a {
  color: #a692ed;
}

.btn-save:disabled {
  opacity: 0.5;
}

.btn-pesan:disabled {
  opacity: 0.5;
}

input.email:disabled {
  opacity: 0.5;
}

.badge {
  height: 19px;
  margin-left: 10px;
}

.badge > section {
  justify-content: center;
  align-items: center;
  padding: 2px 8px;
  border-radius: 10px;
}

.badge > section > p {
  font-weight: 500;
  font-size: 12px !important;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.variant select {
  width: 100%;
  height: 36px;
  border: 1px solid #858585;
  color: #fff;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 0 15px;
  outline: none;
  margin-top: 8px;
  margin-bottom: 10px;
  font-family: "Poppins", sans-serif;
  background: #323d4d;
}

.variant label {
  font-size: 14px;
}

.error-email {
  color: #dd453c;
  font-size: 12px !important;
}
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .nav,
  .card-container > section > button,
  .card-container > section > section:first-child,
  .card-container > section > section:nth-child(2) {
    display: none;
  }

  .details-container {
    margin-bottom: 80px;
  }
  .card-container > section {
    padding: 15px;
  }

  .card-container .order-detail {
    background: none;
    margin: 0;
    padding: 20px;
    margin-bottom: 20px;
  }

  .card-container {
    padding: 20px 25px;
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

  .terms input {
    height: 80px;
    width: 80px;
    margin-top: -26px;
  }
}
</style>
