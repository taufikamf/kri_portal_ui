<i18n>
{
  "en": {
    "Tanggal & Waktu": "Date & Time",
    "Lokasi": "Location",
    "Deskripsi Event": "Event Description",
    "Ketentuan": "Terms and Conditions",
    "Mulai Dari": "Starts from",
    "Beli Tiket": "Buy Ticket"
  },
  "id": {
    "Tanggal & Waktu": "Tanggal & Waktu",
    "Lokasi": "Lokasi",
    "Deskripsi Event": "Deskripsi Event",
    "Ketentuan": "Ketentuan",
    "Mulai Dari": "Mulai Dari",
    "Beli Tiket": "Beli Tiket"
  }
}
</i18n>

<template>
  <div class="container" id="ga-event-detail">
    <Navbar />
    <Bread slug="true" />

    <div class="content">
      <Breadcrumbs
        :menus="[
          { label: 'Event', path: '/events' },
          { label: 'Detail', path: '' },
        ]"
      />

      <div class="banner flex">
        <div class="flex">
          <img :src="freshDetail.detail_banner_path" alt="judul berita" />
          <div />
        </div>
      </div>

      <div class="detail-header flex">
        <section class="badge flex">
          <section
            class="flex"
            :style="`background: ${freshDetail.event_category.color || ''}`"
          >
            <p>{{ freshDetail.event_category.name }}</p>
          </section>
        </section>
        <h1>{{ freshDetail.event_name }}</h1>

        <section class="etc flex">
          <section class="flex">
            <img
              src="/icon/map-pin.svg"
              :alt="freshDetail.event_type_attend"
              style="margin-right: 5px"
            />
            <p style="text-transform: capitalize">
              {{
                freshDetail.event_type_attend === "OFFLINE"
                  ? "Onsite"
                  : freshDetail.event_type_attend.toLowerCase()
              }}
            </p>
            <p style="margin: 0 20px">&bull;</p>
            <p>The Community</p>
          </section>
        </section>
      </div>

      <div class="detail-body flex">
        <div class="flex">
          <section class="time flex">
            <h2>{{ $t("Tanggal & Waktu") }}</h2>
            <section class="divider-2" />
            <section class="flex">
              <section>
                <img src="/icon/white-calendar.svg" alt="Calendar" />
                <p>
                  {{ getFormattedDateEvents(new Date(freshDetail.event_date)) }}
                </p>
              </section>
              <p style="margin: 0 20px">&bull;</p>
              <section>
                <img src="/icon/white-clock.svg" alt="Time" />
                <p>
                  {{ getHoursEvent(new Date(freshDetail.event_date)) }} -
                  {{ getHoursEvent(new Date(freshDetail.end_event_date)) }}
                </p>
              </section>
            </section>
          </section>

          <section class="location flex">
            <h2>{{ $t("Lokasi") }}</h2>
            <section class="divider-2" />
            <section>
              <p>
                {{
                  freshDetail.event_type_attend === "ONLINE"
                    ? "Online"
                    : freshDetail.event_address_location
                }}
              </p>
            </section>
          </section>

          <section class="description flex">
            <h2>{{ $t("Deskripsi Event") }}</h2>
            <section class="divider-2" />
            <section v-html="freshDetail.event_description" />
          </section>

          <section class="terms flex">
            <h2>{{ $t("Ketentuan") }}</h2>
            <section class="divider-2" />
            <section class="ketentuan" v-html="freshDetail.term_condition" />
          </section>
        </div>

        <div class="flex">
          <div class="blue">
            <section>
              <p
                style="text-transform: capitalize"
                v-if="freshDetail.period.substring(0, 7) === 'REGULAR'"
              >
                {{ freshDetail.period.substring(0, 7).toLowerCase() }}
              </p>
              <p style="text-transform: capitalize" v-else>
                {{
                  `${freshDetail.period
                    .substring(0, 7)
                    .toLowerCase()} ${freshDetail.period.charAt(8)}`
                }}
              </p>
              <p>
                {{
                  getFormattedEventPeriodDate(
                    new Date(freshDetail.start_period),
                    new Date(freshDetail.end_period)
                  )
                }}
              </p>
            </section>
            <div class="buy flex">
              <section class="flex">
                <p class="mulai-dari">{{ $t("Mulai Dari") }}</p>
                <section style="gap: 10px" class="flex">
                  <p
                    class="line-through"
                    v-if="freshDetail.period !== 'REGULAR'"
                  >
                    Rp
                    {{
                      freshDetail.regular_price.toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                    }}
                  </p>
                  <p class="price">
                    Rp
                    {{
                      freshDetail.min_presale_price.toLocaleString("id-ID", {
                        maximumFractionDigits: 6,
                      })
                    }}
                  </p>
                </section>
              </section>
              <section class="flex">
                <p hidden v-if="freshDetail.total_ticket <= 10">
                  Sisa <span>{{ this.final }} Tiket 🔥</span>
                </p>
              </section>

              <section class="divider-2" />

              <section class="flex" style="flex-direction: row-reverse">
                <section class="flex hover" @click="modal.share = true">
                  <img
                    src="/icon/share-ref.svg"
                    alt="Share"
                    width="24"
                    height="24"
                  />
                </section>
                <button
                  :disabled="
                    this.final == 0 ||
                    dateNow >= eventDate ||
                    this.isBought ||
                    dateNow <= new Date(freshDetail.start_period)
                  "
                  @click="buyTicket"
                  class="hover"
                  id="ga-buy-ticket"
                >
                  {{ $t("Beli Tiket") }}
                </button>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ShareModal
      :modal="modal"
      :title="freshDetail.event_name"
      :type="freshDetail.event_product_type"
    />
  </div>
</template>

<script>
import Navbar from "@/components/Home/Navbar";
import Bread from "@/components/Home/Navbar/BreadCrumbs";

import Breadcrumbs from "@/components/News/Breadcrumbs";
import ShareModal from "@/components/Event/Detail/ShareModal";
import {
  getHours,
  getHoursEvent,
  getFormattedDateEvents,
  getFormattedDate,
  getFormattedEventPeriodDate,
} from "@/utils/dateUtils.js";

export default {
  components: {
    Navbar,
    ShareModal,
    Breadcrumbs,
    Bread,
  },
  async asyncData({ params, $axios, error }) {
    try {
      const detail = await $axios.$get(`/commerce/event/${params.slug}`);
      const eventDate = new Date(detail.event_date);
      eventDate.setHours(eventDate.getHours() - 2);
      return { detail, eventDate };
    } catch (e) {
      if (e?.response?.status === 404) {
        error({ statusCode: 404, message: "Not Found" });
      } else {
        error({ statusCode: 500, message: "Internal Server Error" });
      }
    }
  },
  head() {
    return {
      title: `${this.detail.event_name} | Community`,
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.detail.event_name,
        },
        {
          property: "og:image",
          content: this.detail.home_banner_image_path,
        },
      ],
    };
  },
  data: () => ({
    modal: {
      share: false,
    },
    dateNow: new Date(),
    isBought: "",
    freshDetail: {
      event_name: "",
      slug: "",
      detail_banner_path: "",
      event_category: {
        color: "#fff",
        name: "",
      },
      event_type_attend: "",
      event_date: new Date(),
      end_event_date: new Date(),
      event_type_attend: "",
      event_address_location: "",
      event_description: "",
      term_condition: "",
      period: "",
      start_period: new Date(),
      end_period: new Date(),
      regular_price: "0",
      min_presale_price: "",
      total_ticket: 0,
    },
    final: 0,
  }),
  methods: {
    getHours,
    getHoursEvent,
    getFormattedDateEvents,
    getFormattedDate,
    getFormattedEventPeriodDate,
    async buyTicket() {
      // set to localstorage
      this.$auth.$storage.setLocalStorage(
        "EVENT_CHECKOUT_DETAIL",
        this.freshDetail
      );
      this.$router.push(
        this.localePath({ path: `/events/variant/${this.freshDetail.slug}` })
      );
    },
    clicked() {},
  },
  async beforeMount() {
    let params = this.$route.params.slug;
    this.$store.commit("set", true);
    try {
      const detailBeforeMount = await this.$axios.get(
        `/commerce/event/${params}`
      );
      this.isBought = detailBeforeMount.data.is_bought;

      this.freshDetail = detailBeforeMount.data;
    } catch (error) {
      console.log(error);
    }
    let counter = 0;
    const total = this.freshDetail.ticket_event
      .map((item) => item.ticket_quota_left)
      .reduce((prev, curr) => prev + curr, 0);
    for (const obj of this.freshDetail.ticket_event) {
      counter++;
    }
    const final = total - counter * 3;
    this.final = final;
    // console.log(final);
    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
.container {
  font-family: "Poppins", sans-serif;
  padding-top: 84px;
  background-color: #1a202c;
  color: #fff;
}

.content {
  width: 1180px;
  margin: 0 auto;
  padding-bottom: 65px;
}

@media only screen and (max-width: 640px) {
  .container {
    padding-top: 60px;
  }

  .content {
    width: 100%;
    padding-bottom: 0;
  }
}
</style>

<style scoped>
.breadcrumbs {
  margin-top: 40px;
}

@media only screen and (max-width: 640px) {
  .breadcrumbs {
    padding: 0 25px;
    margin-top: 25px;
  }
}
</style>

<style scoped>
.banner {
  flex-direction: column;
  gap: 10px;
  margin-top: 40px;
}

.banner img {
  width: 100%;
  border-radius: 20px;
}

.banner > div {
  position: relative;
}

.banner > div > div {
  position: absolute;
  height: 100%;
  width: 100%;
  background: linear-gradient(
    178.78deg,
    rgba(0, 0, 0, 0) 2.36%,
    #1a202c 96.22%
  );
}

@media only screen and (max-width: 640px) {
  .banner {
    padding: 0 25px;
    margin-top: 25px;
  }

  .banner img {
    border-radius: 12px;
  }

  .banner > div > div {
    display: none;
  }
}
</style>

<style scoped>
.detail-header {
  margin-top: -140px;
  position: relative;
  z-index: 5;

  flex-direction: column;
  padding: 0 40px;
}

.detail-header .badge {
  gap: 10px;
}

.detail-header .badge > section {
  justify-content: center;
  align-items: center;
  padding: 2px 8px;
  border-radius: 10px;
}

.detail-header .badge > section > p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.detail-header h1 {
  margin-top: 5px;
  font-weight: 500;
  font-size: 28px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.detail-header > .etc {
  margin-top: 10px;
  justify-content: space-between;
}

.detail-header > .etc > section {
  align-items: center;
}

.detail-header > .etc > section > p {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

@media only screen and (max-width: 640px) {
  .detail-header {
    margin-top: 20px;
    padding: 0 25px;
    padding-bottom: 20px;
    border-bottom: 5px solid #27303f;
  }

  .detail-header h1 {
    font-size: 18px;
  }

  .detail-header > .etc {
    flex-direction: column;
    gap: 15px;
  }

  .detail-header > .etc > section > p {
    font-size: 12px;
  }

  .detail-header .badge > section {
    padding: 2px 8px;
    border-radius: 10px;
  }

  .detail-header .badge > section > p {
    font-size: 10px;
  }
}
</style>

<style>
.detail-body {
  margin-top: 58px;
  gap: 40px;
}

@media only screen and (max-width: 640px) {
  .detail-body {
    flex-direction: column;
    margin-top: 20px;
  }

  .detail-body p {
    font-size: 12px !important;
  }
}
</style>

<style scoped>
.detail-body > div:first-child {
  flex-direction: column;
  flex-grow: 1;
  gap: 30px;
  max-width: 700px;
}

@media only screen and (max-width: 640px) {
  .detail-body > div:first-child {
    padding-bottom: calc(114px + 43px);
  }
}
</style>

<style scoped>
.detail-body > div:first-child .time {
  padding: 20px 30px;
  background: #27303f;
  border-radius: 20px;
  flex-direction: column;
  gap: 20px;
}

.time h2 {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.time > section:last-child > section {
  display: flex;
  gap: 10px;
  align-items: center;
}

.time p {
  font-weight: 300;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

@media only screen and (max-width: 640px) {
  .detail-body > div:first-child .time {
    padding: 0 25px;
    background: none;
    gap: 10px;
  }

  .time > section:nth-child(2) {
    display: none;
  }

  .time > section:last-child {
    padding-bottom: 20px;
    border-bottom: 0.5px solid var(--secondary-border);
  }

  .time h2 {
    font-size: 14px;
  }

  .time p {
    font-size: 12px;
    line-height: 140%;
  }
}
</style>

<style scoped>
.detail-body > div:first-child .location {
  padding: 20px 30px;
  background: #27303f;
  border-radius: 20px;
  flex-direction: column;
  gap: 20px;
}

.location h2 {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.location p {
  font-weight: 300;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

.location a {
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: var(--text-link);
  text-decoration: none;
  cursor: pointer;
  transition: 300ms;
}

.location a:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .detail-body > div:first-child .location {
    padding: 0 25px;
    background: none;
    gap: 10px;
  }

  .location > section:nth-child(2) {
    display: none;
  }

  .location > section:last-child {
    padding-bottom: 20px;
    border-bottom: 0.5px solid var(--secondary-border);
  }

  .location h2 {
    font-size: 14px;
  }

  .location p {
    font-weight: 300;
    font-size: 12px;
    line-height: 140%;
  }
}
</style>

<style scoped>
.detail-body > div:first-child .description {
  padding: 20px 30px;
  background: #27303f;
  border-radius: 20px;
  flex-direction: column;
  gap: 20px;
}

.description h2 {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.description p {
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

.description a {
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: var(--text-link);
  text-decoration: none;
  cursor: pointer;
  transition: 300ms;
}

.description a:hover {
  opacity: 0.7;
}

.terms h2 {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

@media only screen and (max-width: 640px) {
  .detail-body > div:first-child .description {
    padding: 0 25px;
    background: none;
    gap: 10px;
  }

  .description > section:nth-child(2) {
    display: none;
  }

  .description > section:last-child {
    padding-bottom: 20px;
    border-bottom: 0.5px solid var(--secondary-border);
  }

  .description h2 {
    font-size: 14px;
  }

  .description p {
    font-size: 14px;
    line-height: 140%;
  }
}
</style>

<style>
.detail-body > div:first-child .terms,
.detail-body > div:first-child .description {
  padding: 20px 30px;
  background: #27303f;
  border-radius: 20px;
  flex-direction: column;
  gap: 20px;
}

.terms ol,
.description ol,
.terms ul,
.description ul {
  list-style-position: inside;
}

.terms h2,
.description > section h2,
.terms > section h1,
.description > section h1 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.terms p,
.terms li,
.description p,
.description li {
  font-weight: 300;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
  white-space: normal;
}

.terms a,
.description a {
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: var(--text-link);
  text-decoration: none;
  cursor: pointer;
  transition: 300ms;
}

.terms a:hover,
.description a:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .detail-body > div:first-child .terms {
    padding: 0 25px;
    background: none;
    gap: 10px;
  }

  .terms > section:nth-child(2) {
    display: none;
  }

  .terms h2 {
    font-size: 16px;
  }

  .terms p,
  .terms li {
    font-size: 12px;
    line-height: 140%;
  }

  .blue .buy {
    background-color: red;
  }
}
</style>

<style scoped>
.detail-body > div:last-child {
  flex-direction: column;
  flex-grow: 1;
  width: 440px;
  max-width: 440px;
  min-width: 440px;
}

.detail-body > div:last-child > .blue > .buy {
  padding: 20px 30px;
  flex-direction: column;
  background: #27303f;
  border-radius: 20px;
  gap: 20px;
  position: absolute;
  height: 85%;
  width: 100%;
  bottom: 0;
  left: 0;
}

.buy > section:first-child {
  justify-content: space-between;
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.buy > section:last-child {
  gap: 10px;
}

.buy > section .price {
  font-weight: 500;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #f48c3b;
}

.buy > section .line-through {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  text-decoration-line: line-through;
  color: #cecece;
  margin-top: 6px;
}

.buy > section:nth-child(2) {
  display: flex;
  flex-direction: row-reverse;
}
.buy > section:nth-child(2) > p {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #e5adaa;
}

.buy > section:nth-child(2) > p > span {
  font-weight: 600;
}
.buy > section:last-child > section:first-child {
  width: 48px;
  height: 48px;

  border: 1px solid #a692ed;
  box-sizing: border-box;
  border-radius: 8px;

  justify-content: center;
  align-items: center;
}

.mulai-dari {
  font-weight: 500;
  font-size: 16px;
  color: var(--grayscale-10);
}

.buy > section:last-child > button {
  font-family: "Poppins", sans-serif;

  flex-grow: 1;
  background: var(--gd-btn);
  border-radius: 8px;
  border: 0;

  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.buy > section:last-child > button:disabled {
  opacity: 0.5;
}

.blue {
  width: 440px;
  height: 220px;
  background: linear-gradient(91.58deg, #3267e3 3.76%, #153c99 97.6%);
  border-radius: 20px;
  padding: 10px 20px 10px 30px;
  position: sticky;
  top: 40px;
}

.blue > section {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.blue > section > p:nth-child(1) {
  font-weight: 300;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.blue > section > p:nth-child(2) {
  font-weight: 500;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.ketentuan {
  display: flex;
  flex-direction: column;
}
@media only screen and (max-width: 640px) {
  .blue {
    padding-left: 20px !important;
  }
  .ketentuan {
    margin-bottom: 30%;
  }
  .detail-body > div:last-child {
    width: 100vw;
    max-width: auto;
    min-width: auto;
    height: 55vw;
    max-width: auto;
    min-width: auto;
    position: fixed;
    bottom: 0;
    z-index: 90;
  }

  .detail-body > div:last-child > .blue > .buy {
    padding: 15px 20px;
    border-radius: 20px;
    gap: 15px;
    height: 85%;
  }

  .buy > section:first-child {
    align-items: center;
  }

  .buy > section:first-child > p:first-child {
    font-size: 14px;
    line-height: 140%;
  }

  .buy > section:first-child > p:last-child {
    font-size: 16px;
  }

  .buy > section:nth-child(2) {
    display: none;
  }

  .buy > section:last-child > section:first-child {
    width: 40px;
    height: 40px;
  }

  .buy > section:last-child > button {
    font-size: 14px;
    line-height: 140%;
  }
  .blue {
    width: 100vw;
    max-width: auto;
    min-width: auto;
    height: 270px;
    background: linear-gradient(91.58deg, #3267e3 3.76%, #153c99 97.6%);
    border-radius: 20px;
    padding: 10px 20px 10px 30px;
    position: absolute;
  }

  .buy > section:nth-child(2) {
    display: flex;
    flex-direction: row-reverse;
  }
  .buy > section:nth-child(2) > p {
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #e5adaa;
  }

  .buy > section:nth-child(2) > p > span {
    font-weight: 600;
  }

  .buy > section > p:last-child {
    margin-left: -70px;
  }

  .buy > section > p:nth-child(2) {
    margin-top: 1%;
  }
}
</style>
