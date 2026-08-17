<i18n>
{
  "en": {
    "Ringkasan Pesanan": "Order summary",
    "Pilih Pembayaran": "Payment method",
    "Total Pembayaran": "Total payment",
    "Tiket": "Ticket",
    "VAT": "VAT",
    "Platform Fee": "Platform fee",
    "Govt Tax": "Govt Tax"
  },
  "id": {
    "Ringkasan Pesanan": "Ringkasan Pesanan",
    "Pilih Pembayaran": "Pilih Pembayaran",
    "Total Pembayaran": "Total Pembayaran",
    "Tiket": "Tiket",
    "VAT": "VAT",
    "Platform Fee": "Platform fee",
    "Govt Tax": "Govt Tax"
  }
}
</i18n>

<template>
  <client-only>
    <div class="container flex" id="ga-checkout">
      <MobileHeader title="Ringkasan Pesanan" :onBack="() => $router.go(-1)" />

      <nav class="nav">
        <div class="flex">
          <section class="flex">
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

      <section class="card-container flex relative">
        <section class="flex">
          <section class="flex w-full">
            <img
              src="/icon/m-arrow-left.svg"
              @click="$router.go(-1)"
              alt="Back"
              class="hover"
            />
            <p>{{ $t("Ringkasan Pesanan") }}</p>
            <section style="width: 24px; height: 24px" />
          </section>

          <section class="divider-2 w-full" />

          <section class="w-full">
            <h3>
              {{ detail.event_name }}
            </h3>
            <small>{{
              `${getDate(detail.event_date)} ${getMonthName(
                detail.event_date
              )} ${getFullYear(detail.event_date)}`
            }}</small>

            <section
              class="flex justify-between mt-4"
              v-for="event in detail.ticket_event"
              :key="event.id"
            >
              <p>
                {{ event.qty + "x" }} {{ event.ticket_variant.variant_name }}
              </p>
              <p class="bg-purple">
                Rp
                {{
                  (+event.ticket_price * event.qty).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
              </p>
            </section>
            <section
              class="divider-2 w-full"
              style="margin: 10px 0"
              v-if="
                detail.ticket_event[0].vat_percent > 0 ||
                detail.ticket_event[0].fees_percent > 0 ||
                detail.ticket_event[0].tax_percent > 0
              "
            />
            <section
              class="flex justify-between mt-4"
              v-if="detail.ticket_event[0].vat_percent > 0"
            >
              <p>
                {{ $t("VAT") }} ({{
                  parseInt(detail.ticket_event[0].vat_percent)
                }}%)
              </p>
              <p class="bg-purple">
                Rp
                {{
                  (+detail.total_vat_money_value).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
              </p>
            </section>
            <section
              class="flex justify-between mt-4"
              v-if="detail.ticket_event[0].fees_percent > 0"
            >
              <p>
                {{ $t("Platform Fee") }} ({{
                  parseInt(detail.ticket_event[0].fees_percent)
                }}%)
              </p>
              <p class="bg-purple">
                Rp
                {{
                  (+detail.total_fees_money_value).toLocaleString("id-ID", {
                    maximumFractionDigits: 2,
                  })
                }}
              </p>
            </section>
            <section
              class="flex justify-between mt-4"
              v-if="detail.ticket_event[0].tax_percent > 0"
            >
              <p>
                {{ $t("Govt Tax") }} ({{
                  parseInt(detail.ticket_event[0].tax_percent)
                }}
                %)
              </p>
              <p class="bg-purple">
                Rp
                {{
                  (+detail.total_tax_money_value).toLocaleString("id-ID", {
                    maximumFractionDigits: 2,
                  })
                }}
              </p>
            </section>
            <section class="divider-2 w-full" style="margin: 10px 0" />
            <section class="flex justify-between">
              <h3>{{ $t("Total Pembayaran") }}</h3>
              <h3 class="bg-purple">
                Rp
                {{
                  Math.ceil(+detail.total_price_after_tax).toLocaleString(
                    "id-ID",
                    {
                      maximumFractionDigits: 2,
                    }
                  )
                }}
              </h3>
            </section>
          </section>

          <button
            class="w-full hover"
            @click="checkout"
            id="ga-choose-payment-desktop"
          >
            {{ $t("Pilih Pembayaran") }}
          </button>
        </section>

        <button
          class="absolute"
          @click="checkout"
          id="ga-choose-payment-mobile"
        >
          {{ $t("Pilih Pembayaran") }}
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
    detail: {
      event_name: "",
      ticket_price: 0,
    },
  }),
  methods: {
    getDate,
    getFullYear,
    getMonthName,
    checkout() {
      let data = {};
      if (this.detail.event_product_type === "TICKET_EVENT_COMEDY") {
        const item = [];
        const detail = [];
        this.detail.ticket_event.forEach((data, index) => {
          item.push({
            product_id: data.product,
            quantity: data.qty,
          });
        });
        this.detail.customers.forEach((data, index) => {
          detail.push({
            product_id: data.product_id,
            name: data.name,
            phone: data.phone_number,
            email: data.email,
          });
        });

        data = {
          product_data: {
            idr_value: parseInt(Math.ceil(this.detail.total_price_after_tax)),
          },
          product_type: this.detail.event_product_type,
          product_item: item,
          product_detail: detail,
        };
      } else {
        data = {
          product_data: {
            idr_value: parseInt(Math.ceil(this.detail.total_price_after_tax)),
          },
          product_type: this.detail.event_product_type,
          product_id: this.detail.ticket_event[0].product,
        };
      }

      this.$auth.$storage.setLocalStorage("cart-payload", data);

      this.$router.push(this.localePath("/payment/checkout"));
    },
  },
  beforeMount() {
    const _detail = this.$auth.$storage.getLocalStorage("EVENT_PAYMENT_DETAIL");

    if (_detail) {
      this.detail = _detail;
    } else {
      this.$router.push("/events");
    }
  },
};
</script>

<style scoped>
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

.card-container > section > section:nth-child(3) small {
  margin-top: 5px;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

.card-container > section > section:nth-child(3) p {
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
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .nav,
  .card-container > section > button,
  .card-container > section > section:first-child,
  .card-container > section > section:nth-child(2) {
    display: none;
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
}
</style>
