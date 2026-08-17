<i18n>
{
  "en": {
    "Pilih Tiket": "Ticket Options",
    "Pesan Tiket": "Book Ticket"
  },
  "id": {
    "Pilih Tiket": "Pilih Tiket",
    "Pesan Tiket": "Pesan Tiket"
  }
}
</i18n>

<template>
  <client-only>
    <div class="container flex" id="ga-event-variant">
      <MobileHeader title="Pilih Tiket" :onBack="() => $router.go(-1)" />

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
              alt="Back"
              class="hover"
              @click="$router.go(-1)"
            />
            <p>{{ $t("Pilih Tiket") }}</p>
            <section style="width: 24px; height: 24px" />
          </section>

          <section class="divider-2 w-full" />

          <!-- Presale -->
          <p class="title-text">
            {{ detail.period.substring(0, 7).toLowerCase() }}
          </p>
          <section class="container-wrapper">
            <!-- <section
              @click="
                event.ticket_quota_number > 3 &&
                new Date(detail.event_date) >= new Date()
                  ? (selectedVariant = event)
                  : null
              "
              class="w-full"
              :class="
                event.ticket_quota_number <= 3 ||
                new Date(detail.event_date) <= new Date()
                  ? 'main-container-disabled'
                  : event.id === selectedVariant.id
                  ? 'main-container-active'
                  : 'main-container'
              "
              v-for="(event, index) in events"
              :key="event.id"
            > -->
            <section
              class="w-full"
              :class="
                event.ticket_quota_left <= 3 ||
                new Date(detail.event_date) <= new Date()
                  ? 'main-container-disabled'
                  : event.id === selectedVariant.id
                  ? 'main-container-active'
                  : 'main-container'
              "
              v-for="(event, index) in events"
              :key="event.id"
            >
              <section class="badge flex">
                <section
                  class="flex"
                  :style="`background-color: ${event.ticket_variant.color}`"
                >
                  <p style="text-transform: capitalize">
                    {{
                      (event.ticket_variant.variant_name || "").toLowerCase()
                    }}
                  </p>
                </section>
              </section>

              <img
                class="select-icon-active"
                src="/icon/Intersect.svg"
                alt="intersect"
                v-if="event.id === selectedVariant.id"
              />

              <h3>{{ event.ticket_variant.description }}</h3>
              <p class="date">
                {{ getFormattedDateStaking(new Date(detail.event_date)) }}
              </p>

              <section class="flex justify-between">
                <!-- Regular Price -->
                <section class="flex" style="gap: 10px">
                  <s
                    class="strike-price"
                    v-if="
                      detail.period.substring(0, 7) === 'PRESALE' &&
                      getRegularPriceByVariantName(
                        event.ticket_variant.variant_name
                      ) !== null
                    "
                  >
                    Rp
                    {{
                      getRegularPriceByVariantName(
                        event.ticket_variant.variant_name
                      ).toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                    }}
                  </s>

                  <!-- Presale Price -->
                  <p class="right-price">
                    Rp
                    {{
                      (+event.ticket_price).toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                    }}
                  </p>
                </section>
                <section class="flex qty">
                  <button
                    class="btn-minus"
                    :disabled="event.qty < 1"
                    @click="minus(event, index)"
                  >
                    <img
                      :src="`/icon/input/${
                        detail.total_qty > 0 ? 'white' : 'grey'
                      }-minus.svg`"
                    />
                  </button>
                  <p>{{ event.qty }}</p>
                  <button
                    class="btn-plus"
                    :disabled="
                      event.ticket_quota_left <= 3 ||
                      detail.total_qty >= detail.max_ticket_per_person ||
                      event.qty >= event.ticket_quota_left - 3
                    "
                    @click="plus(event, index)"
                  >
                    <img
                      :src="`/icon/input/${
                        detail.total_qty < detail.max_ticket_per_person ||
                        event.qty < event.ticket_quota_left
                          ? 'white'
                          : 'grey'
                      }-plus.svg`"
                    />
                  </button>
                </section>
              </section>
              <p
                class="sisa"
                v-if="
                  event.ticket_quota_left <= 10 && event.ticket_quota_left > 3
                "
              >
                Sisa <span>{{ event.ticket_quota_left - 3 }} Tiket 🔥</span>
              </p>
              <p class="soldout" v-if="event.ticket_quota_left <= 3">
                Sold Out!
              </p>
            </section>
          </section>
          <section class="divider-2 w-full" style="margin-top: 15px" />

          <section class="w-full flex justify-between price-detail">
            <section class="total-price">
              <p>Subtotal</p>
              <!-- <p>
                Rp
                {{
                  (+selectedVariant.ticket_price).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
              </p> -->
              <p>
                Rp
                {{
                  (+detail.total_price).toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  })
                }}
              </p>
            </section>
            <!-- <button
              class="hover btn-pesan"
              :disabled="selectedVariant.ticket_price === 0"
              @click="onOrder"
              id="ga-variant-buy-ticket"
              :style="`${$i18n.locale == 'en' ? 'width : 52%' : ''}`"
            > -->
            <button
              class="hover btn-pesan"
              :disabled="detail.total_qty <= 0"
              @click="onOrder"
              id="ga-variant-buy-ticket"
              :style="`${$i18n.locale == 'en' ? 'width : 52%' : ''}`"
            >
              {{ $t("Pesan Tiket") }}
            </button>
          </section>
        </section>
      </section>
    </div>
  </client-only>
</template>

<script>
import { getFormattedDateStaking } from "@/utils/dateUtils.js";

export default {
  middleware: "auth",
  data() {
    return {
      events: [],
      detail: {
        event_name: "",
        period: "",
      },
      selectedVariant: {
        id: 0,
        ticket_price: 0,
      },
    };
  },
  methods: {
    getFormattedDateStaking,
    minus(event, index) {
      this.events[index].qty = event.qty - 1;
      this.detail.total_qty = this.detail.total_qty - 1;
      this.detail.total_tax_money_value =
        +this.detail.total_tax_money_value - +event.tax_money_value;
      this.detail.total_fees_money_value =
        +this.detail.total_fees_money_value - +event.fees_money_value;
      this.detail.total_vat_money_value =
        +this.detail.total_vat_money_value - +event.vat_money_value;
      this.detail.total_price = +this.detail.total_price - +event.ticket_price;
      this.detail.total_price_after_tax =
        +this.detail.total_price_after_tax - +event.ticket_price_after_tax;
    },
    plus(event, index) {
      this.events[index].qty = event.qty + 1;
      this.detail.total_qty = this.detail.total_qty + 1;
      this.detail.total_tax_money_value =
        +this.detail.total_tax_money_value + +event.tax_money_value;
      this.detail.total_fees_money_value =
        +this.detail.total_fees_money_value + +event.fees_money_value;
      this.detail.total_vat_money_value =
        +this.detail.total_vat_money_value + +event.vat_money_value;
      this.detail.total_price = +this.detail.total_price + +event.ticket_price;
      this.detail.total_price_after_tax =
        +this.detail.total_price_after_tax + +event.ticket_price_after_tax;
    },
    onOrder() {
      // if (this.selectedVariant.ticket_price <= 0) {
      //   return;
      // }

      const _detail = { ...this.detail };

      // _detail.ticket_event = [this.selectedVariant];
      _detail.ticket_event = _detail.ticket_event.filter(
        (data) => data.qty > 0
      );
      this.$auth.$storage.setLocalStorage("EVENT_PAYMENT_DETAIL", _detail);

      if (
        _detail.ticket_event.length > 0 &&
        _detail.event_product_type === "TICKET_EVENT_COMEDY"
      ) {
        this.$router.push(
          this.localePath("/events/order-detail/" + _detail.slug)
        );
      } else if (_detail.event_product_type !== "TICKET_EVENT_COMEDY") {
        this.$router.push(this.localePath("/events/checkout/" + _detail.slug));
      }
    },
    getRegularPriceByVariantName(variantName) {
      const _detail = this.$auth.$storage.getLocalStorage(
        "EVENT_CHECKOUT_DETAIL"
      );

      const _ticket_events = _detail.ticket_event.filter(
        (item) =>
          item.ticket_variant.variant_name === variantName &&
          item.display_type === "REGULAR"
      );

      if (_ticket_events.length > 0) {
        return +_ticket_events[0].ticket_price;
      } else {
        return null;
      }
    },
  },
  async beforeMount() {
    let _slug = this.$route.params.slug;
    this.$store.commit("set", true);
    let max_ticket_per_person = 0;
    try {
      const detailBeforeMount = await this.$axios.get(
        `/commerce/event/${_slug}`
      );
      max_ticket_per_person = detailBeforeMount.data.max_ticket_per_person;
      if (detailBeforeMount.data.is_bought) {
        this.$router.push(this.localePath("/events/detail/" + _slug));
      }
    } catch (error) {
      console.log(error);
    }

    const detail = this.$auth.$storage.getLocalStorage("EVENT_CHECKOUT_DETAIL");

    [...detail.ticket_event].forEach((item) => {
      item.qty = 0;
      if (item.display_type === detail.period) {
        this.events.push(item);
      }
    });

    detail.total_qty = 0;
    detail.total_vat_money_value = 0;
    detail.total_fees_money_value = 0;
    detail.total_tax_money_value = 0;
    detail.total_price = 0;
    detail.total_price_after_tax = 0;
    detail.max_ticket_per_person = max_ticket_per_person;

    this.detail = { ...detail };

    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
* {
  font-family: "Poppins", sans-serif;
}
.container-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 24px;
}
</style>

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

.main-container-active {
  border-radius: 12px;
  padding: 15px;
  background: #313b4b;
  color: #ffffff;
  border: 1px solid #a692ed;
  position: relative;
}

.main-container {
  border-radius: 12px;
  padding: 15px;
  background: #313b4b;
  color: #ffffff;
  position: relative;
  cursor: pointer;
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

.title-text {
  margin-top: 20px;
  margin-bottom: 15px;
  align-self: flex-start;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.003em;
  text-transform: capitalize;
}

.main-container-disabled {
  border-radius: 12px;
  padding: 15px;
  background: #313b4b;
  color: #858585;
  opacity: 0.7;
  position: relative;
}

.main-container-disabled > p:nth-child(1) {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  margin-bottom: 5px;
}

.main-container-disabled > h3 {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  margin-bottom: 5px;
}

.main-container-disabled > p:nth-child(3) {
  font-weight: 300;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  margin-bottom: 15px;
}
.main-container-disabled > .date {
  font-weight: 300;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.main-container-active > h3,
.main-container > h3 {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  margin-bottom: 5px;
}

.main-container-active > .date,
.main-container > .date {
  font-weight: 300;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  margin-bottom: 15px;
  color: #cecece;
}
.right-price {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}
.strike-price {
  font-weight: 300;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.sisa {
  font-weight: 300;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #e5adaa;
  text-align: right;
  margin-top: 10px;
}

.sisa > span {
  font-weight: 500;
}

.soldout {
  font-weight: 300;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #dd453c;
  text-align: right;
  margin-top: 10px;
}

.select-icon-active {
  position: absolute;
  display: flex;
  right: -1px;
  top: 0px;
}
.select-icon-inactive {
  position: absolute;
  display: none;
  right: -1px;
  top: 0px;
}

.badge {
  gap: 10px;
  position: absolute;
  top: -10px;
  height: 19px;
}

.badge > section {
  justify-content: center;
  align-items: center;
  padding: 2px 8px;
  border-radius: 5px;
}

.badge > section > p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.price-detail {
  margin-top: 20px;
}

.total-price > p:nth-child(1) {
  font-weight: 300;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
  margin-bottom: 3px;
}

.total-price > p > img {
  margin-left: 9px;
}

.total-price > p:nth-child(2) {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
}
.btn-pesan {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 10px 16px;
  gap: 4px;
  width: 114px;
  height: 40px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.btn-pesan:disabled {
  opacity: 0.5;
}

.btn-minus {
  padding: 10px;
}

.btn-minus:disabled {
  background: transparent;
  border: 1px solid #a1a1a1;
}

.qty {
  justify-content: space-between;
  align-items: center;
}

.qty p {
  margin: 0 20px;
}

.btn-plus {
  padding: 10px;
}

.btn-plus:disabled {
  background: transparent;
  border: 1px solid #a1a1a1;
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

  .title-text {
    margin-top: 10px;
  }

  .sisa {
    text-align: left;
  }

  .soldout {
    text-align: left;
  }
}
</style>