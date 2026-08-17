<i18n>
{
  "en": {
    "Akan Datang": "Coming Soon",
    "Event Lainnya": "Other Events"
  },
  "id": {
    "Akan Datang": "Akan Datang",
    "Event Lainnya": "Event Lainnya"

  }
}
</i18n>

<template>
  <section class="container-events">
    <!-- Temporary -->
    <HeaderHot />
    <Navbar />
    <BreadCrumbs />
    <section class="breadcrumbs">
      <nuxt-link to="/">Home</nuxt-link>
      <nuxt-img
        format="webp"
        src="/icon/arrow-breadcrumb.svg"
        alt="Breadcrumbs"
      />
      <nuxt-link to="/events" style="color: #cecece">Event</nuxt-link>
    </section>
    <section class="container-coming-soon" v-if="events.length != 0">
      <section class="top-section">
        <h1 class="title">{{ $t("Akan Datang") }}</h1>
      </section>

      <section class="card-list-event">
        <article
          v-for="(event, index) in events"
          :key="index"
          class="card"
          @click="toDetailEvent(event.slug)"
          id="ga-event-card-upcoming"
        >
          <section class="effect" />
          <img
            :src="event.thumbnail_image_path"
            :alt="event.event_name"
            class="thumbnail"
          />

          <section class="desc">
            <section class="time">
              <nuxt-img
                format="webp"
                src="/icon/calendar.svg"
                alt="Time"
                class="icon"
              />
              <p>
                {{ getDayName(event.event_date) }} &#9679;{{
                  getFormattedDateEvents(event.event_date)
                }}
              </p>
            </section>

            <section class="body">
              <h3 class="title">{{ event.event_name }}</h3>
              <section class="bottom-card">
                <section class="location">
                  <nuxt-img
                    format="webp"
                    src="/icon/map-pin.svg"
                    alt="Location"
                    class="icon"
                  />
                  <p>
                    {{
                      event.event_type_attend === "OFFLINE"
                        ? "ONSITE"
                        : event.event_type_attend
                    }}
                  </p>
                </section>

                <h2>
                  Rp
                  {{
                    getCheapestPrice(
                      event.ticket_event,
                      event.period
                    ).toLocaleString("id-ID", {
                      maximumFractionDigits: 6,
                    })
                  }}
                </h2>
              </section>
            </section>
          </section>
        </article>
      </section>
    </section>
    <span v-if="pastEvents.length != 0 && events.length != 0" class="divider" />
    <section class="container-coming-soon" v-if="pastEvents.length != 0">
      <section class="top-section">
        <h1 class="title">{{ $t("Event Lainnya") }}</h1>
      </section>

      <section class="card-list-event">
        <article
          v-for="(event, index) in pastEvents"
          :key="index"
          class="card"
          @click="$router.push({ path: '/events/detail/' + event.slug })"
          id="ga-event-card-past"
        >
          <section class="effect" />
          <img
            :src="event.thumbnail_image_path"
            :alt="event.event_name"
            class="thumbnail"
          />

          <section class="desc">
            <section class="time">
              <nuxt-img
                format="webp"
                src="/icon/calendar.svg"
                alt="Time"
                class="icon"
              />
              <p>
                {{ getDayName(event.event_date) }} &#9679;{{
                  getFormattedDateEvents(event.event_date)
                }}
              </p>
            </section>

            <section class="body">
              <h3 class="title">{{ event.event_name }}</h3>
              <section class="bottom-card">
                <section class="location">
                  <nuxt-img
                    format="webp"
                    src="/icon/map-pin.svg"
                    alt="Location"
                    class="icon"
                  />
                  <p>
                    {{
                      event.event_type_attend === "OFFLINE"
                        ? "ONSITE"
                        : event.event_type_attend
                    }}
                  </p>
                </section>

                <h2>
                  Rp
                  {{
                    getCheapestPrice(
                      event.ticket_event,
                      event.period
                    ).toLocaleString("id-ID", {
                      maximumFractionDigits: 6,
                    })
                  }}
                </h2>
              </section>
            </section>
          </section>
        </article>
      </section>
    </section>
    <Button
      v-if="pagination.next != null"
      :onClick="() => showMore()"
      title="Tampilkan Lagi"
    />
    <section class="spacer" />
    <Footer />
    <nuxt-img
      format="webp"
      src="/img/polygon-5.png"
      alt="shape"
      class="shape-five"
      :draggable="false"
    />
    <nuxt-img
      format="webp"
      src="/img/polygon-6.png"
      alt="shape"
      class="shape-six"
      :draggable="false"
    />
  </section>
</template>

<script>
import {
  getFormattedDateEvents,
  getDayName,
  getDate,
  getMonthName,
  getFullYear,
} from "@/utils/dateUtils.js";
import HeaderHot from "@/components/Home/HeaderHot";
import Navbar from "@/components/Home/Navbar";
import BreadCrumbs from "@/components/Home/Navbar/BreadCrumbs";
import Footer from "@/components/Footer";
export default {
  head() {
    return {
      title: "Events | Community",
    };
  },
  components: {
    HeaderHot,
    Navbar,
    Footer,
    BreadCrumbs,
  },
  data: () => ({
    events: [],
    pastEvents: [],
    pagination: "",
    params: {},
  }),
  methods: {
    getFormattedDateEvents,
    getDayName,
    getDate,
    getMonthName,
    getFullYear,
    toDetailEvent(event) {
      this.$router.push(this.localePath("/events/detail/" + event));
    },
    async showMore() {
      this.isLoading = true;
      console.log("pagi", this.pagination);
      if (this.pagination.next) {
        try {
          let link = this.pagination.next;
          if (this.pagination.next.substring(0, 5) === "http:") {
            link = "https" + this.pagination.next.substring(4);
          }
          const response = await this.$axios.get(link);
          this.pagination = response.data;
          let data = this.pastEvents.concat(this.pagination.results);
          this.pastEvents = data;
        } catch (error) {
          console.log(error);
          this.$sentry.captureException(new Error(error));
          this.$router.push({
            path:
              "/error?path=" +
              Buffer.from(window.location.href).toString("base64"),
          });
        }
      }
      this.isLoading = false;
    },
    getCheapestPrice(ticket_event, eventPeriod) {
      const _temp = [...ticket_event].filter(
        (item) => item.display_type === eventPeriod
      );

      let min = +_temp[0].ticket_price;
      _temp.forEach((item) => {
        if (+item.ticket_price < +min) {
          min = item.ticket_price;
        }
      });
      return +min;
    },
  },
  async beforeMount() {
    // Temporary
    // if (this.$route.query?.test != "1") {
    //   this.$router.push("/");
    //   return;
    // }

    if (this.$route.query.artist == "mongol") {
      this.params = {
        ticket_type: "TICKET_EVENT_COMEDY",
      };
    }

    this.$store.commit("set", true);
    try {
      const responseEvents = await this.$axios.get(
        "/commerce/event/upcoming_events?page_size=50",
        {
          params: this.params,
        }
      );

      const responsePastEvents = await this.$axios.get(
        "/commerce/event/past_events",
        {
          params: this.params,
        }
      );

      this.events = responseEvents.data.results;
      this.pastEvents = responsePastEvents.data.results;
      this.pagination = responsePastEvents.data;
    } catch (error) {
      console.log(error);
      this.$sentry.captureException(new Error(error));
      this.$router.push({
        path:
          "/error?path=" + Buffer.from(window.location.href).toString("base64"),
      });
    }
    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
/* Shape */
.shape-five,
.shape-six {
  position: absolute;
  z-index: 1;
}

.shape-five {
  top: 0px;
  right: 0px;
}

.shape-six {
  top: 100px;
  left: 0px;
}

@media only screen and (max-width: 640px) {
  .shape-five,
  .shape-six {
    display: none;
  }
}
</style>

<style scoped>
/* body */
.container-events {
  background: radial-gradient(
    123.22% 129.67% at 100.89% -5.6%,
    #0e1425 0%,
    #1e1e1e 100%
  );
  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  grid-gap: 30px;
  gap: 40px;
  position: relative;
  overflow: hidden;
}

.spacer {
  flex-grow: 1;
}

.divider {
  display: block;
  width: 1180px;
  border: 0.4px solid #5b6068;
  margin: 0 auto;
}

.button {
  padding: 12px 16px;
  width: 240px !important ;
  height: 48px;
  margin-left: auto;
  margin-right: auto;
}

.card-list-event {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 20px;
  row-gap: 80px;
}

/* event card */
.card {
  display: flex !important;
  flex-direction: column;

  width: 380px;
  height: 431px;

  border-radius: 12px;

  overflow: hidden;
  position: relative;

  background: #3e3f3f;

  transition: all 300ms;
  cursor: pointer;
}

.card:hover {
  opacity: 0.7;
}

.card .effect {
  position: absolute;
  width: 378px;
  height: 240px;

  background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
  opacity: 0.35;
}

.card .thumbnail {
  width: 380px;
  height: 250px;

  object-fit: cover;
  object-position: center;
}

.card .time {
  min-height: 40px;
  max-height: 40px;

  background: linear-gradient(90.37deg, #532bdc 0.27%, #7757e3 100%);

  padding: 0 20px;

  display: flex;
  align-items: center;
  gap: 5px;
}

.card .time p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;

  letter-spacing: 0.02em;
  color: #ffffff;
}

.card .body {
  padding: 20px;
}

.body .title {
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  margin-bottom: 20px;
  letter-spacing: 0.03em;
  max-height: 65px;
  min-height: 48px;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}

.body .bottom-card {
  line-height: 150%;
  letter-spacing: 0.02em;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 5px;
}

.body .bottom-card p {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.02em;
  color: #bbbbbb;
}

.body .bottom-card .location {
  display: flex;
  align-items: center;
}

.body .bottom-card .location img {
  margin-right: 5px;
}

.body .bottom-card h2 {
  font-style: normal;
  font-weight: 600;
  font-size: 18px;
  line-height: 100%;
  text-align: right;
  letter-spacing: -0.02em;
  color: #f48c3b;
}

.icon {
  width: 16px;
  height: 16px;
}

@media only screen and (max-width: 640px) {
  .button {
    width: auto;
    margin: 0 25px;
  }

  .card-list-event {
    grid-template-columns: repeat(1, 1fr);
    row-gap: 15px;
  }

  .top-section {
    margin-bottom: 15px;
  }

  .top-section .title {
    font-style: normal;
    font-weight: 550;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #fafafa;
  }

  .top-section p {
    font-style: normal;
    font-weight: 500;
    font-size: 12px;
    line-height: 140%;
    text-align: right;
    letter-spacing: 0.3px;
    color: #a692ed;
    cursor: pointer;
  }

  .card {
    /* width: 100%; */
    justify-content: space-between;
    height: auto;
    width: unset;
    padding: 15px 15px 15px 15px;
    flex-direction: row;
    gap: 15px;
    background: #27303f;
  }

  .card .thumbnail {
    width: 70px;
    height: 64px;

    border-radius: 8px;
  }

  .card .effect {
    display: none;
  }

  .card .time {
    min-height: 0;
    max-height: none;
    background: none;
    padding: 0;
  }

  .card .time img {
    display: none;
  }

  .card .time p {
    font-size: 10px;
    line-height: 135%;
    letter-spacing: 0.3px;
    color: #bdbdbd;

    margin-bottom: 5px;
  }

  .card .body {
    padding: 0;
    width: 50vw;
  }

  .body .title {
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.2px;
    margin-bottom: 16px;
    min-height: unset;
  }

  .bottom-card h2 {
    margin-right: -20px;
    font-weight: 500 !important;
    font-size: 14px !important;
  }

  .desc {
    margin-right: 23px;
  }
}
</style>

<style scoped>
/* .breadcrumbs */
.breadcrumbs {
  width: 1180px;
  display: none;
  align-items: center;

  margin-left: auto;
  margin-right: auto;
  z-index: 99;
}
.breadcrumbs a {
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #a692ed;
  text-decoration: none;
}

@media only screen and (max-width: 640px) {
  .breadcrumbs {
    margin-top: 85px;
    padding: 0 25px;
  }

  .breadcrumbs a {
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
  }
}
</style>

<style scoped>
.m-divider {
  display: none;
}

/* events */
.container-coming-soon {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  gap: 0 !important;
  margin-bottom: 20px;
  overflow-x: hidden;
  z-index: 99;
  background: transparent !important;
}

.top-section .title {
  font-weight: 550;
  font-size: 24px;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.top-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.top-section p {
  cursor: pointer;
  transition: all 300ms;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.03em;
  color: #a692ed;
}

.top-section p:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .breadcrumbs {
    display: flex;
  }
  .container-events {
    gap: 25px;
  }

  .container-coming-soon {
    width: 100vw;
    padding: 0 25px;
  }

  .top-section .title {
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #fafafa;
  }

  .top-section p {
    font-size: 12px;
    line-height: 140%;
    text-align: right;
    letter-spacing: 0.3px;
    color: #a692ed;
  }

  .m-divider {
    display: block;
    width: 100%;
    border: 0.5px solid #ffffff;
    opacity: 0.3;
    margin: 0 auto;
  }

  .divider {
    display: none;
  }

  .location p {
    font-size: 10px;
  }
}
</style>
