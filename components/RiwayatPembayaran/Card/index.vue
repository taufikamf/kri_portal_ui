<i18n>
{
  "en": {
    "Lihat Detail": "View Details",
    "Lanjut Bayar": "Payment Guide",
    "Berhasil": "Success",
    "Dibatalkan": "Cancelled",
    "Menunggu Pembayaran": "Payment Due",
    "Harga": "Price"
  },
  "id": {
    "Lihat Detail": "Lihat Detail",
    "Lanjut Bayar": "Lanjut Bayar",
    "Berhasil": "Berhasil",
    "Dibatalkan": "Dibatalkan",
    "Menunggu Pembayaran": "Menunggu Pembayaran",
    "Harga": "Harga"
  }
}
</i18n>

<template>
  <section>
    <section class="top">
      <p>#{{ item.order_id }}</p>
      <img src="/icon/white-dot.svg" />
      <p>{{ getFormattedDateEvents(item.cart.created_at) }}</p>
    </section>
    <section class="card flex justify-between">
      <section class="flex">
        <section>
          <img
            :src="
              item.cart.cart_items[0].item.product_type === 'TICKET_EVENT' ||
              item.cart.cart_items[0].item.product_type ===
                'TICKET_EVENT_COMEDY'
                ? item.cart.cart_items[0].item.product_data.event
                    .thumbnail_image_path
                : item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'
                ? `/img/kunci-card.png`
                : '/img/kunci-access.png'
            "
            :alt="item.title"
          />
        </section>

        <section class="flex">
          <p
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"
            class="category"
          >
            {{
              item.cart.cart_items[0].item.product_type === "TICKET_EVENT" ||
              item.cart.cart_items[0].item.product_type ===
                "TICKET_EVENT_COMEDY"
                ? "Event"
                : item.cart.cart_items[0].item.product_type === "KUNCI_ACCESS"
                ? "KunciAccess"
                : "Presale"
            }}
          </p>
          <a
            @click="
              toDetailEvent(
                item.cart.cart_items[0].item.product_data.event.slug
              )
            "
          >
            {{
              item.cart.cart_items[0].item.product_type === "TICKET_EVENT" &&
              item.cart.cart_items[0].item.product_data.ticket_variant
                ? "[" +
                  item.cart.cart_items[0].item.product_data.ticket_variant
                    .variant_name +
                  "]"
                : ""
            }}

            {{
              item.cart.cart_items[0].item.product_type === "TICKET_EVENT" ||
              item.cart.cart_items[0].item.product_type ===
                "TICKET_EVENT_COMEDY"
                ? item.cart.cart_items[0].item.product_data.event.event_name
                : item.cart.cart_items[0].item.product_type === "KUNCI_ACCESS"
                ? "KunciAccess"
                : "Presale Kunci Token"
            }}
          </a>
          <p class="price">
            {{ convertToRupiah(parseInt(Math.floor(item.total))) }}
          </p>
        </section>
      </section>
      <section class="flex">
        <p :style="statusStyle">{{ $t(label) }}</p>
      </section>
      <section class="flex">
        <p @click="actionOnClick" class="hover">{{ action }}</p>
      </section>
    </section>
    <span
      v-if="this.indexData !== lengthData - 1 && this.indexData < 10"
      class="divider-2 block w-full m-none"
    />

    <section class="m-card">
      <section class="m-card-header justify-between">
        <p class="m-transaction-id">
          {{ item.order_id }} •
          {{ getFormattedDateEvents(item.cart.created_at) }}
        </p>
        <section :style="statusStyle" class="m-badge">
          <p>{{ $t(label) }}</p>
        </section>
      </section>

      <section class="m-card-body">
        <img
          :src="
            item.cart.cart_items[0].item.product_type === 'TICKET_EVENT' ||
            item.cart.cart_items[0].item.product_type === 'TICKET_EVENT_COMEDY'
              ? item.cart.cart_items[0].item.product_data.event
                  .thumbnail_image_path
              : item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'
              ? `/img/kunci-card.png`
              : '/img/kunci-access.png'
          "
          :alt="item.title"
        />
        <section class="m-card-body-detail">
          <p class="m-card-title">
            {{
              item.cart.cart_items[0].item.product_type === "TICKET_EVENT" &&
              item.cart.cart_items[0].item.product_data.ticket_variant
                ? "[" +
                  item.cart.cart_items[0].item.product_data.ticket_variant
                    .variant_name +
                  "]"
                : ""
            }}
            {{
              item.cart.cart_items[0].item.product_type === "TICKET_EVENT" ||
              item.cart.cart_items[0].item.product_type ===
                "TICKET_EVENT_COMEDY"
                ? item.cart.cart_items[0].item.product_data.event.event_name
                : item.cart.cart_items[0].item.product_type !== "KUNCI_ACCESS"
                ? "Presale Kunci Token"
                : "KunciAccess"
            }}
          </p>
          <p
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"
            class="m-card-category"
          >
            {{
              item.cart.cart_items[0].item.product_type === "TICKET_EVENT" ||
              item.cart.cart_items[0].item.product_type ===
                "TICKET_EVENT_COMEDY"
                ? "Event"
                : item.cart.cart_items[0].item.product_type !== "KUNCI_ACCESS"
                ? "Presale"
                : ""
            }}
          </p>
        </section>
      </section>

      <section class="m-card-footer justify-between">
        <section class="m-card-footer-left justify-between">
          <p class="m-card-price-title">{{ $t("Harga") }}</p>

          <p class="m-card-price-value">
            {{ convertToRupiah(parseInt(item.total)) }}
          </p>
        </section>

        <button class="m-card-button" @click="actionOnClick" v-if="action">
          <img
            :src="`/icon/${
              action === 'Cara Bayar' ? 'info' : 'detail'
            }-button.svg`"
            alt="Info"
          />
          {{ action }}
        </button>
      </section>
    </section>
  </section>
</template>

<script>
import { convertToRupiah } from "@/utils/numberFormat.js";
import { getFormattedDateEvents } from "@/utils/dateUtils";

export default {
  name: "RiwayatPembayaranCard",
  middleware: "auth",
  props: {
    item: Object,
    setSelectedItem: Function,
    setModalShow: Function,
    lengthData: Number,
    indexData: Number,
  },
  watch: {
    item() {
      switch (this.item.status) {
        case "EXPIRED":
        case "FAILED":
          this.statusStyle.color = "#FE0000";
          this.statusStyle.background = "#FBEBEF";
          this.action = "";
          this.label = "Dibatalkan";

          this.actionOnClick = () => {};
          break;
        case "PAID":
        case "PENDING":
        case "SUCCESS":
          this.statusStyle.color = "#4DA934";
          this.statusStyle.background = "#DEFEE0";
          this.action = this.$t("Lihat Detail");
          this.label = "Berhasil";

          this.actionOnClick = () => {
            let total_vat = 0;
            let total_fees = 0;
            let total_tax = 0;
            this.item.cart.cart_items.map((data) => {
              total_vat =
                data.quantity * data.item.product_data.vat_money_value;
              total_fees =
                data.quantity * data.item.product_data.fees_money_value;
              total_tax =
                data.quantity * data.item.product_data.tax_money_value;
            });
            this.item.total_vat = total_vat;
            this.item.total_fees = total_fees;
            this.item.total_tax = total_tax;
            this.setSelectedItem(this.item);
            console.log(this.item, "items");
            // this.setModalShow(true);
          };
          break;
        case "WAITING_FOR_PAYMENT":
          this.statusStyle.color = "#D47F2F";
          this.statusStyle.background = "#F5E5D5";
          this.label = "Menunggu Pembayaran";
          if (
            this.item.url_redirect.detail != "Not Found" &&
            this.item.url_redirect.detail !== "Not found." &&
            this.item.url_redirect != null
          ) {
            this.actionOnClick = () => {
              this.openInNewTab(this.item.url_redirect.detail);
            };
            this.action = this.$t("Lanjut Bayar");
          } else {
            this.actionOnClick = () => {
              this.$store.commit("set", false);
              this.openInNewTab(
                `/payment/checkout?order_id=${this.item.order_id}`
              );
            };
            this.action = this.$t("Lanjut Bayar");
          }
          break;
        default:
          this.statusStyle.color = "#fca402";
          this.statusStyle.background = "#fdf5ce";
          this.action = "-";
          break;
      }
    },
  },
  data: function () {
    const statusStyle = {
      color: "",
      background: "",
    };

    let actionOnClick = () => {};
    let action = "";
    let label = "";

    switch (this.item.status) {
      case "EXPIRED":
      case "FAILED":
        statusStyle.color = "#FE0000";
        statusStyle.background = "#FBEBEF";
        action = "";
        label = "Dibatalkan";

        actionOnClick = () => {};
        break;
      case "PAID":
      case "PENDING":
      case "SUCCESS":
        statusStyle.color = "#4DA934";
        statusStyle.background = "#DEFEE0";
        action = this.$t("Lihat Detail");
        label = "Berhasil";

        actionOnClick = () => {
          let total_vat = 0;
          let total_fees = 0;
          let total_tax = 0;
          this.item.cart.cart_items.map((data) => {
            total_vat = data.quantity * data.item.product_data.vat_money_value;
            total_fees =
              data.quantity * data.item.product_data.fees_money_value;
            total_tax = data.quantity * data.item.product_data.tax_money_value;
          });
          this.item.total_vat = total_vat;
          this.item.total_fees = total_fees;
          this.item.total_tax = total_tax;
          this.setSelectedItem(this.item);
          this.setModalShow(true);
        };
        break;
      case "WAITING_FOR_PAYMENT":
        statusStyle.color = "#D47F2F";
        statusStyle.background = "#F5E5D5";
        label = "Menunggu Pembayaran";
        if (
          this.item.url_redirect.detail != "Not Found" &&
          this.item.url_redirect.detail !== "Not found." &&
          this.item.url_redirect != null
        ) {
          actionOnClick = () => {
            this.openInNewTab(this.item.url_redirect.detail);
          };
          action = this.$t("Lanjut Bayar");
        } else {
          this.actionOnClick = () => {
            this.$store.commit("set", false);
            this.$router.push(
              `/payment/checkout?order_id=${this.item.order_id}`
            );
          };
          action = this.$t("Lanjut Bayar");
        }

        break;
      default:
        statusStyle.color = "#D47F2F";
        statusStyle.background = "#F5E5D5";
        action = "-";
        break;
    }

    return {
      statusStyle,
      actionOnClick,
      action,
      label,
      isShowModal: false,
    };
  },
  methods: {
    getFormattedDateEvents,
    convertToRupiah,
    openInNewTab(url) {
      window.open(url, "_blank").focus();
    },
    toDetailEvent(event) {
      this.$router.push(this.localePath("/events/detail/" + event));
    },
  },
};
</script>

<style scoped>
.transaction-id {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;

  margin-bottom: 16px;
}
.card {
  display: grid;
  grid-template-columns: auto auto 100px;
}

.card section:first-child {
  gap: 16px;
}
.card section:first-child > section:first-child img {
  width: 90px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  object-position: center;
}

.card section:first-child > section:last-child {
  flex-direction: column;
  gap: 8px;
}

.category {
  background: rgba(255, 255, 255, 0.1);
  width: fit-content;
  border: #cecece solid 1px;
  border-radius: 99px;
  padding: 2px 8px;
  color: #fff;
}
.card section:first-child .category {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.03em;
  /* color: #bbbbbb; */
}
.card section:first-child a {
  width: 300px;
  height: auto;
  overflow: hidden;
  cursor: pointer;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
}
.card section:first-child .price {
  font-weight: 600;
  font-size: 14px;
  line-height: 100%;
  letter-spacing: 0.03em;
  color: #f48c3b;
  margin-bottom: 20px;
}
.card > section:nth-child(2) {
  align-items: center;
  max-height: 20px;
  width: 146px;
  justify-content: flex-end;
}
.card > section:nth-child(2) p {
  font-weight: 600;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  border-radius: 4px;
  padding: 4px 8px;
}

.card > section:last-child {
  width: 100px;
}

.card > section:last-child p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  text-align: right;
  letter-spacing: 0.03em;
  text-decoration-line: underline;
  color: var(--text-link);
}
.top {
  display: flex;
  flex-direction: row;
}
.top p {
  font-weight: 400;
  font-size: 10px;
  line-height: 15px;
  letter-spacing: 0.03em;
  color: #bbbbbb;
  margin-bottom: 16px;
}

.top img {
  margin-bottom: 15px;
  padding: 0 5px;
}

.m-card {
  display: none;
}

@media only screen and (max-width: 640px) {
  .top,
  .card,
  .m-none {
    display: none;
  }

  .m-card {
    background: var(--bg-container);
    border-radius: 8px;

    padding: 15px;
    display: block;
  }

  .m-card-header {
    display: flex;
    padding-bottom: 15px;
    border-bottom: 0.5px solid var(--secondary-border);
  }

  .m-transaction-id {
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: var(--grayscale-40);
  }

  .m-badge {
    font-weight: 500;
    font-size: 8px;
    line-height: 150%;
    letter-spacing: 0.003em;

    display: flex;
    justify-content: center;
    align-items: center;

    padding: 4px 8px;
    border-radius: 4px;
  }

  .m-card-body {
    margin-top: 15px;
    display: flex;
    gap: 15px;
  }

  .m-card-body img {
    width: 50px;
    height: 50px;
    border-radius: 8px;

    object-fit: cover;
    object-position: center;
  }

  .m-card-body-detail {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .m-card-title {
    font-weight: 500;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
  }

  .m-card-category {
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: var(--grayscale-50);
  }

  .m-card-footer {
    margin-top: 15px;
    display: flex;
    align-items: center;
    height: 40px;
  }

  .m-card-footer-left {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .m-card-price-title {
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: var(--grayscale-50);
  }

  .m-card-price-value {
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: var(--text-link);
  }

  .m-card-button {
    width: 122px;
    height: 32px;
    background: var(--gd-btn);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-weight: 600;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: var(--grayscale-10);
    border: none;
    outline: none;
  }
}
</style>
