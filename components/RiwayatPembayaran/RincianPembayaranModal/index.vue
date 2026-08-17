<i18n>
{
  "en": {
    "Rincian Pembayaran": "Payment Details",
    "Nomor Pesanan": "Order Number",
    "Tanggal Pembayaran": "Payment date",
    "Kode QR": "QR Code",
    "Scan kode QR ini sebagai tanda hadir di event The Community.": "Scan tbis QR code for the attendance of The Community event",
    "Simpan halaman ini (screenshot) karena akan digunakan sebagai tanda hadir event.": "save this page (screenshot) for registration of event participation",
    "Tiket": "Ticket",
    "VAT": "VAT",
    "Platform Fee": "Platform fee",
    "Govt Tax": "Govt Tax",
    "Kode QR ini akan Kami scan untuk mengkonfirmasi kehadiran Anda di event The Community.": "Show this QR code to us as a confirmation of your presence at the Community event.",
    "Nama": "Name",
    "No Tiket": "Ticket No",
    "Download Ticket": "Unduh Tiket"
  },
  "id": {
    "Rincian Pembayaran": "Rincian Pembayaran",
    "Nomor Pesanan": "Nomor Pesanan",
    "Tanggal Pembayaran": "Tanggal Pembayaran",
    "Kode QR": "Kode QR",
    "Scan kode QR ini sebagai tanda hadir di event The Community.": "Scan kode QR ini sebagai tanda hadir di event The Community.",
     "Simpan halaman ini (screenshot) karena akan digunakan sebagai tanda hadir event.": "Simpan halaman ini (screenshot) karena akan digunakan sebagai tanda hadir event.",
    "Tiket": "Tiket",
    "VAT": "VAT",
    "Platform Fee": "Platform fee",
    "Govt Tax": "Govt Tax",
    "Kode QR ini akan Kami scan untuk mengkonfirmasi kehadiran Anda di event The Community.": "Show this QR code to us as a confirmation of your presence at the Community event.",
    "Nama": "Nama",
    "No Tiket": "No Tiket",
    "Download Ticket": "Download Ticket"
  }
}
</i18n>

<template>
  <Fragment>
    <section
      class="bg-full m-hidden"
      v-show="showQr"
      @click="showQr = false"
    ></section>
    <section class="root fixed" v-show="isShow">
      <section class="body">
        <MobileHeader title="Riwayat Pembayaran" :onBack="onHide" />
        <section class="card-header-bg absolute h-full w-full m-hidden" />
        <section class="nav flex m-hidden">
          <img
            src="/icon/arrow-left.svg"
            alt="Back"
            class="hover"
            @click="onHide"
          />
          <h2>{{ $t("Rincian Pembayaran") }}</h2>
        </section>
        <span class="divider-1 block m-hidden" />
        <section class="m-ss-reminder">
          <img src="/icon/dashboard/info-presale-closed.svg" alt="info" />
          <p>
            {{
              $t(
                "Simpan halaman ini (screenshot) karena akan digunakan sebagai tanda hadir event."
              )
            }}
          </p>
        </section>
        <section class="m-content d-hidden">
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
            class="m-content-img"
          />
          <section class="m-content-right">
            <!-- <p class="m-content-category">
              {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT"
                  ? "Event"
                  : "Presale"
              }}
            </p> -->

            <!-- prettier-ignore -->
            <p
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"
              :style="{'background-color': item.cart.cart_items[0].item.product_data.event.event_category.color}"
              class="m-content-badge-category"
            >
              {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT" || 
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT_COMEDY"
                  ? "Event"
                  : "Presale"
              }}
            </p>

            <h3>
              {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT"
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
            </h3>
            <!-- <p class="m-content-price">
              Rp
              {{
                parseFloat(item.total).toLocaleString("id-ID", {
                  minimumFractionDigits:
                    parseFloat(item.total) % 1 === 0 ? 0 : 1,
                }) || 0
              }}
              {{
                !item.cart.cart_items[0].item.product_type
                  ? `(${
                      item.kunci_total.toLocaleString("id-ID", {
                        minimumFractionDigits:
                          item.kunci_total % 1 === 0 ? 0 : 6,
                      }) || 0
                    } Token)`
                  : ""
              }}
            </p> -->
          </section>
        </section>

        <section class="details flex">
          <section class="ss-reminder">
            <img src="/icon/dashboard/info-presale-closed.svg" alt="info" />
            <p>
              {{
                $t(
                  "Simpan halaman ini (screenshot) karena akan digunakan sebagai tanda hadir event."
                )
              }}
            </p>
          </section>
          <section class="detail">
            <p class="detail-title">Status</p>
            <p
              :style="
                item.status === 'WAITING_FOR_PAYMENT'
                  ? yellowStyles
                  : item.status === 'PAID' ||
                    item.status === 'PENDING' ||
                    item.status === 'SUCCESS'
                  ? greenStyles
                  : redStyles
              "
              class="status-badge"
            >
              {{
                item.status === "PAID" ||
                item.status === "PENDING" ||
                item.status === "SUCCESS"
                  ? "Success"
                  : item.status === "WAITING_FOR_PAYMENT"
                  ? "Waiting for payment"
                  : ""
              }}
            </p>
          </section>
          <section class="detail">
            <p class="detail-title">{{ $t("Nomor Pesanan") }}</p>
            <p class="detail-value">{{ item.order_id }}</p>
          </section>
          <section class="detail">
            <p class="detail-title">{{ $t("Tanggal Pembayaran") }}</p>
            <p class="detail-value">
              {{ getFormattedDate2(item.cart.created_at) }}
            </p>
          </section>
        </section>

        <section class="content flex m-hidden">
          <section class="relative">
            <section class="effect" />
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
          <section>
            <!-- <p>
              {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT"
                  ? "Event"
                  : "Presale"
              }}
            </p> -->
            <!-- prettier-ignore -->
            <p 
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"

            :style="{'background-color': item.cart.cart_items[0].item.product_data.event.event_category.color}"
              class="badge"
            >
              {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT" || 
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT_COMEDY"
                  ? "Event"
                  : item.cart.cart_items[0].item.product_type === "KUNCI_ACCESS"
                ? "KunciAccess"
                : ""
              }}
            </p>
            <h3 class="w-full">
              <!-- {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT"
                  ? "[" +
                    item.cart.cart_items[0].item.product_data.ticket_variant
                      .variant_name +
                    "]"
                  : ""
              }} -->
              {{
                item.cart.cart_items[0].item.product_type === "TICKET_EVENT" ||
                item.cart.cart_items[0].item.product_type ===
                  "TICKET_EVENT_COMEDY"
                  ? item.cart.cart_items[0].item.product_data.event.event_name
                  : item.cart.cart_items[0].item.product_type === "KUNCI_ACCESS"
                  ? "KunciAccess"
                  : ""
              }}
            </h3>
          </section>
        </section>
        <section
          class="payment"
          v-for="data in item.cart.cart_items"
          :key="data.id"
        >
          <p
            class="payment-title"
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"
          >
            {{ data.quantity }}
            {{ data.item.product_data.ticket_variant.variant_name }}
          </p>
          <p
            class="payment-value"
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"
          >
            Rp
            {{
              parseFloat(
                data.item.product_data.ticket_price * data.quantity
              ).toLocaleString("id-ID", {
                minimumFractionDigits:
                  parseFloat(
                    data.item.product_data.ticket_price * data.quantity
                  ) %
                    1 ===
                  0
                    ? 0
                    : 1,
              }) || 0
            }}
            {{
              !item.cart.cart_items[0].item.product_type
                ? `(${
                    item.kunci_total.toLocaleString("id-ID", {
                      minimumFractionDigits: item.kunci_total % 1 === 0 ? 0 : 6,
                    }) || 0
                  } Token)`
                : ""
            }}
          </p>
        </section>
        <section v-if="item.cart.cart_items[0].item.product_type">
          <span
            class="divider-2 block total-line"
            v-if="
              item.cart.cart_items[0].item.product_data.vat_percent > 0 ||
              item.cart.cart_items[0].item.product_data.fees_percent > 0 ||
              item.cart.cart_items[0].item.product_data.tax_percent > 0
            "
          />
          <section
            class="payment"
            v-if="item.cart.cart_items[0].item.product_data.vat_percent > 0"
          >
            <p class="payment-title">
              {{ $t("VAT") }} ({{
                parseFloat(
                  item.cart.cart_items[0].item.product_data.vat_percent
                )
              }}%)
            </p>
            <p class="payment-value">
              Rp
              {{ parseFloat(item.total_vat).toFixed(2) || 0 }}
            </p>
          </section>
          <span
            class="divider-2 block total-line"
            v-if="item.cart.cart_items[0].item.product_type === 'KUNCI_ACCESS'"
          />
          <section
            class="payment"
            v-if="item.cart.cart_items[0].item.product_type === 'KUNCI_ACCESS'"
          >
            <p class="payment-title">Price</p>
            <p class="payment-value">
              Rp
              {{
                parseFloat(
                  item.cart.cart_items[0].item.product_data.price
                ).toFixed(2) || 0
              }}
            </p>
          </section>
          <section
            class="payment"
            v-if="
              item.cart.cart_items[0].item.product_data.fees_percent > 0 &&
              item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'
            "
          >
            <p class="payment-title">
              {{ $t("Platform Fee") }} ({{
                parseFloat(
                  item.cart.cart_items[0].item.product_data.fees_percent
                )
              }}%)
            </p>
            <p class="payment-value">
              Rp
              {{ parseFloat(item.total_fees).toFixed(2) || 0 }}
            </p>
          </section>
          <section
            class="payment"
            v-if="item.cart.cart_items[0].item.product_data.tax_percent > 0"
          >
            <p class="payment-title">
              {{ $t("Govt Tax") }} ({{
                parseFloat(
                  item.cart.cart_items[0].item.product_data.tax_percent
                )
              }}%)
            </p>
            <p class="payment-value">
              Rp
              {{ parseFloat(item.total_tax).toFixed(2) || 0 }}
            </p>
          </section>
          <section
            class="payment"
            v-if="item.cart.cart_items[0].item.product_type === 'KUNCI_ACCESS'"
          >
            <p class="payment-title">
              {{ $t("Govt Tax") }} ({{
                parseFloat(
                  item.cart.cart_items[0].item.product_data.pph_percentage
                )
              }}%)
            </p>
            <p class="payment-value">
              Rp
              {{
                parseFloat(
                  item.cart.cart_items[0].item.product_data.pph_value
                ).toFixed(2) || 0
              }}
            </p>
          </section>
        </section>
        <span class="divider-2 block total-line" />
        <section class="footer flex">
          <p>Total</p>
          <h3>
            {{ convertToRupiah(parseInt(Math.floor(item.total))) }}
          </h3>
        </section>

        <span
          class="divider-2 block m-hidden"
          v-if="
            item.cart.cart_items[0].item.product_type === 'TICKET_EVENT' ||
            item.cart.cart_items[0].item.product_type === 'TICKET_EVENT_COMEDY'
          "
        />

        <section
          class="scan"
          v-if="
            (item.cart.cart_items[0].item.product_type === 'TICKET_EVENT' ||
              item.cart.cart_items[0].item.product_type ===
                'TICKET_EVENT_COMEDY') &&
            item.status === 'SUCCESS'
          "
        >
          <h3>{{ $t("Kode QR") }}</h3>
          <p>
            {{
              $t(
                "Kode QR ini akan Kami scan untuk mengkonfirmasi kehadiran Anda di event The Community."
              )
            }}
          </p>

          <Slider
            :touch="true"
            :speed="1000"
            width="100%"
            height="320px"
            :autoplay="false"
            :control-btn="item.ticket_code.length > 1 ? true : false"
            :indicators="item.ticket_code.length > 1 ? center : false"
            v-if="item.cart.cart_items[0].item.product_type !== 'KUNCI_ACCESS'"
            ><SliderItem v-for="(data, index) in item.ticket_code" :key="index">
              <section class="scan-slider">
                <QrModal v-show="showQr" @click="showQr = false">
                  <img
                    src="/icon/close.svg"
                    class="close"
                    alt=""
                    @click="showQr = false"
                  />
                  <qrcode-vue
                    class="m-hidden"
                    :value="`${data.ticket_code}#${$auth.user.uuid}`"
                    size="350"
                    level="H"
                  />
                  <qrcode-vue
                    class="mobile"
                    :value="`${data.ticket_code}#${$auth.user.uuid}`"
                    size="200"
                    level="H"
                  />
                </QrModal>
                <section class="col">
                  <section class="scan-slider-qr">
                    <qrcode-vue
                      :value="`${data.ticket_code}#${$auth.user.uuid}`"
                      size="104"
                      level="H"
                    />
                    <!-- <qrcode-vue
                      v-model="item.ticket_code[0].ticket_code"
                      size="184"
                      level="H"
                      class="d-hidden"
                    /> -->
                  </section>

                  <section>
                    <label>{{ $t("Nama") }}</label>
                    <p>
                      {{
                        item.cart.cart_items[0].item.product_type ===
                        "TICKET_EVENT_COMEDY"
                          ? data.name
                          : $auth.user.first_name + " " + $auth.user.last_name
                      }}
                    </p>
                    <label>{{ $t("No Tiket") }}</label>
                    <p>{{ data.ticket_code }}</p>
                  </section>
                </section>
                <nuxt-link
                  :to="
                    localeLocation({
                      path: '/events/ticket/download',
                      query: {
                        recipient:
                          item.cart.cart_items[0].item.product_type ===
                          'TICKET_EVENT_COMEDY'
                            ? data.name
                            : $auth.user.first_name +
                              ' ' +
                              $auth.user.last_name,
                        ticket_code: data.ticket_code,
                      },
                    })
                  "
                  target="_blank"
                  class="order-history"
                >
                  <img
                    src="/icon/white-download.svg"
                    style="margin-right: 5px"
                  />
                  {{ $t("Download Ticket") }}
                </nuxt-link>
                <section class="show-qr" @click="showQr = true">
                  <img src="/icon/show-qr.svg" alt="" />
                  <h5>Show QR</h5>
                </section>
              </section>
            </SliderItem>
          </Slider>
        </section>
        <section
          class="scan access"
          v-if="item.cart.cart_items[0].item.product_type === 'KUNCI_ACCESS'"
        >
          <h3>{{ $t("KunciAccess") }}</h3>
          <section class="kunci-access-cta">
            <p>Unlock your Kunci Universe Now</p>
            <Button title="See KunciAccess" :onClick="toKunciAccess" />
          </section>
        </section>
      </section>
    </section>

    <section class="bg fixed m-hidden" @click="clickFull()" v-show="isShow" />
    <!-- <Spinner v-if="isLoading" /> -->
  </Fragment>
</template>

<script>
import QrcodeVue from "qrcode.vue";
import Spinner from "@/components/Spinner";
import QrModal from "../../QrModal/index.vue";
import { Fragment } from "vue-fragment";
import { convertToRupiah } from "@/utils/numberFormat.js";
import {
  getDate,
  getHours,
  getMinutes,
  getFullYear,
  getMonthName2,
  getFormattedDate2,
} from "@/utils/dateUtils.js";
import Button from "@/components/Button";
import { Slider, SliderItem } from "vue-easy-slider";

export default {
  name: "RincianPembayaranModal",
  components: {
    Fragment,
    QrcodeVue,
    SliderItem,
    Slider,
    Spinner,
    QrModal,
    Button,
  },
  props: {
    item: Object,
    isShow: Boolean,
    onHide: Function,
  },
  methods: {
    getDate,
    getHours,
    getMinutes,
    getFullYear,
    getMonthName2,
    convertToRupiah,
    getFormattedDate2,
    clickFull: function () {
      if ((this.showQr = true)) {
        this.showQr = false;
        this.$props.onHide(true);
      }
      {
        this.$props.onHide(false);
      }
    },
    download() {},
    toKunciAccess: function () {
      console.log(123);
      window.open(
        `${process.env.KUNCI_ID_URL}/dashboard/kunci-access`,
        "_blank"
      );
    },
  },
  data: () => ({
    redStyles: { color: "#FE0000", background: "#FBEBEF" },
    greenStyles: { color: "#4DA934", background: "#DEFEE0" },
    yellowStyles: { color: "#fca402", background: "#fdf5ce" },
    histories: [],
    showQr: false,
  }),
  mounted() {
    // console.log(this.item);
  },
};
</script>

<style scoped>
.kunci-access-cta {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #323d4d;
  border-radius: 20px;
  padding: 15px;
  gap: 15px;
}
.kunci-access-cta > p {
  margin: 0 !important;
  padding: 0;
}
.close {
  position: absolute;
  z-index: 99;
  top: 15%;
  right: 10%;
}
.mobile {
  display: none;
}
.bg-full {
  background: black;
  position: absolute;
  top: 0px;
  right: 0px;
  bottom: 0px;
  left: 0px;
  z-index: 100;
  overflow-y: hidden;
}
.show-qr {
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: center;
  margin-top: 20px;
  padding: 0 5px;
  cursor: pointer;
}

.show-qr h5 {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;
  margin: 0 5px;
}
.scan {
  padding-top: 15px;

  display: flex;
  flex-direction: column;
  /* align-items: center; */
}

.scan h3 {
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
  margin-bottom: 15px;
}

.scan p {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
  margin-bottom: 20px;
}

.col {
  display: flex;
}
.scan-slider {
  display: flex;
  flex-direction: column;
  padding: 20px 40px;
  background-color: #323d4d;
  border-radius: 20px;
}

.scan-slider-qr {
  min-width: 120px;
  min-height: 120px;
  max-width: 120px;
  max-height: 120px;

  border-radius: 12px;
  padding: 8px;
  background: white;
  overflow: hidden;
  margin-right: 20px;
}

.scan .d-hidden {
  display: block;
}

.order-history {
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

  margin-top: 10px;
  text-decoration: none;
}

@media only screen and (max-width: 640px) {
  .scan {
    border-top: 5px solid var(--bg-container);
    padding: 15px 25px 15px 25px;
  }

  .close {
    position: absolute;
    z-index: 99;
    top: 25%;
    right: 15%;
  }

  .mobile {
    display: block;
  }

  /* .scan-slider {
    flex-direction: column;
    align-items: center;
  }

  .scan-slider-qr {
    min-width: 200px;
    min-height: 200px;
    max-width: 200px;
    max-height: 200px;
  } */
}
</style>

<style scoped>
.bg {
  width: 100vw;
  height: 100vh;
  background-color: var(--bg-modal);
  z-index: 99;
  overflow-y: hidden;
}

.root {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  z-index: 999;
  background: var(--bg-artboard);
  border-radius: 20px;
}

.body {
  padding: 40px;
  height: 680px;
  overflow-y: auto;
}

.card-header-bg {
  background: url("@/static/illustration/payment-methods-bg.png");
  background-repeat: no-repeat;
  background-position: right top;
  top: 0px;
  right: 0px;
  border-top-right-radius: 20px;
  opacity: 0.1;
  z-index: -1;
}

.nav {
  gap: 30px;
  margin-bottom: 25px;
}

.nav h2 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: var(--grayscale-10);
}

.details {
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
  margin-bottom: 15px;
}

.detail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.detail-title,
.detail-value {
  font-size: 14px;
  line-height: 130%;
  letter-spacing: -0.02em;
  color: #dbdbdb;
}

.detail .status-badge {
  font-weight: 600 !important;
  font-size: 8px !important;
  line-height: 150% !important;
  letter-spacing: 0.03em !important;
  border-radius: 4px !important;
  padding: 4px 8px !important;
}

.details .ss-reminder {
  background-color: #d6e1f9;
  color: #2a56bd;
  height: auto;
  width: 100%;
  background-repeat: no-repeat;
  background-position: left;
  display: flex;
  align-items: center;
  padding-left: 10px;
}

.details .ss-reminder p {
  font-size: 10px;
  line-height: 160%;
  padding: 5px 10px 5px 10px;
}

.m-ss-reminder {
  display: none;
}

.content {
  gap: 30px;
  margin: 15px 0;
}

.content > section:first-child img {
  width: 90px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  object-position: center;
}

/* .content section:last-child p {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
  margin-bottom: 8px;
} */

.content section:last-child .badge {
  padding: 5px 15px;
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.3em;
  border-radius: 50px;
  max-height: 22px;
  color: white;
  width: fit-content;
  margin-bottom: 8px;
}

.content section:last-child h3 {
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: var(--grayscale-10);
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  margin-bottom: 8px;
}

.content section:last-child .content-price {
  font-weight: 600;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0.03em;
  color: var(--text-link);
}

.payment {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.payment-title,
.payment-value {
  font-size: 14px;
  line-height: 130%;
  letter-spacing: -0.02em;
  color: #dbdbdb;
  padding: 5px 0;
}

.payment-value {
  color: #d47f2f;
}

.footer {
  margin: 15px 0;
  justify-content: space-between;
}

.footer p {
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: -0.02em;
  color: var(--grayscale-10);
}

.footer h3 {
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  letter-spacing: -0.02em;
  color: #d47f2f;
}

@media only screen and (max-width: 640px) {
  .root {
    top: unset;
    left: unset;
    transform: unset;
    width: 100vw;
    height: 100vh;
    z-index: 999;
    box-shadow: unset;
    backdrop-filter: unset;
    border-radius: unset;
    max-height: 100vh;
    overflow-x: auto;
  }

  .body {
    padding: 0;
  }

  .m-content {
    padding: 20px;
    display: flex;
    gap: 15px;
    border-bottom: 5px solid var(--bg-container);
  }

  .details .ss-reminder {
    display: none;
  }

  .m-ss-reminder {
    background-color: #d6e1f9;
    color: #2a56bd;
    height: auto;
    width: 100%;
    background-repeat: no-repeat;
    background-position: left;
    display: flex;
    align-items: center;
    padding-left: 10px;
  }

  .m-ss-reminder p {
    font-size: 10px;
    line-height: 160%;
    padding: 5px 10px 5px 10px;
  }

  .m-content-img {
    width: 50px;
    height: 50px;

    border-radius: 8px;
    object-fit: cover;
    object-position: center;
  }

  .m-content-right {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  /* without badge */
  .m-content-category {
    font-weight: 500;
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.03em;
    color: #bbbbbb;
  }

  /* with badge */
  .m-content-badge-category {
    padding: 5px 15px;
    font-weight: 500;
    font-size: 8px;
    line-height: 12px;
    letter-spacing: 0.003em;
    border-radius: 10px;
    max-height: 22px;
    color: white;
    width: fit-content;
    padding-bottom: 3px;
  }

  .m-content-right h3 {
    font-weight: 500;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
  }

  .m-content-price {
    font-weight: 600;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: var(--text-link);
  }

  .details {
    gap: 12px;
    padding: 0 25px;
    margin-top: 18px;
  }

  .detail-title {
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #cecece;
  }

  .detail-value {
    font-weight: 500;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #fff;
  }

  .footer {
    padding: 0 25px;
  }

  .footer p {
    font-weight: 500;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
  }

  .footer h3 {
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: var(--text-link);
  }
}
</style>

<style scoped>
.total-line {
  margin: 0 auto;
}

@media only screen and (max-width: 640px) {
  .total-line {
    width: calc(100% - 50px);
  }
  .payment {
    gap: 12px;
    padding: 0 25px;
    margin: 10px 0;
  }
}
</style>
