<i18n>
{
  "en": {
    "Lihat semua": "See more"
  },
  "id": {
    "Lihat semua": "Lihat semua"
  }
}
</i18n>

<template>
  <div v-if="events.length">
    <section class="container-events">
      <section class="top-section">
        <h1 class="title">Event</h1>
        <!-- <Link to="/events"> -->
        <p v-if="events.length >= 3" @click="toEventList">
          {{ $t("Lihat semua") }}
        </p>
        <!-- </Link> -->
      </section>

      <section class="card-list-event">
        <!-- <article class="card" onClick="{onClick}"> -->
        <article
          v-for="(event, index) in events.slice(0, 3)"
          :key="index"
          class="card"
          @click="toDetailEvent(event.slug)"
          id="ga-event-card-home"
        >
          <section class="effect" />
          <img
            :src="event.thumbnail_image_path"
            :alt="event.event_name"
            class="thumbnail"
          />

          <section class="desc">
            <section class="time">
              <nuxt-img src="/icon/calendar.svg" alt="Time" class="icon" />
              <!-- <p>{getFormattedDate(time)}</p> -->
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
      <hr class="divider-events" />
    </section>
  </div>
</template>

<script>
import {
  getFormattedDateEvents,
  getDayName,
  getDate,
  getMonthName,
  getFullYear,
} from "@/utils/dateUtils.js";
export default {
  name: "Events",
  data: () => ({
    dateNow: new Date(),
    events: [],
  }),
  methods: {
    getFormattedDateEvents,
    getDayName,
    getDate,
    getMonthName,
    getFullYear,
    toEventList() {
      this.$router.push(this.localePath("/events"));
    },
    toDetailEvent(event) {
      this.$router.push(this.localePath("/events/detail/" + event));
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
    this.$store.commit("set", true);
    try {
      const responseNews = await this.$axios.get(
        "/commerce/event/upcoming_events"
      );
      this.events = responseNews.data.results;
      // console.log("events", this.events);
    } catch (error) {
      console.log(error);
    }
    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
.container-events {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  overflow-x: hidden;
  z-index: 99;
}

.top-section .title {
  font-weight: 550;
  font-size: 24px;
  letter-spacing: 0.03em;
  color: var(--grayscale-10);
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

  font-weight: 400;
  font-size: 14px;
  line-height: 24px;
  color: var(--text-link);
  letter-spacing: 0.03em;
}

.top-section p:hover {
  opacity: 0.7;
}

.card-list-event {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 20px;
  row-gap: 80px;
}

.divider-events {
  background-color: #5b6068;
  align-self: center;
  border: 0.4px solid #5b6068;
  margin-top: 60px;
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
  border-radius: 8px;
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
  color: var(--grayscale-10);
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
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  min-height: 48px;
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
  font-size: 14px;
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
  font-weight: 500;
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
  .desc {
    margin-right: 23px;
  }
  .body .bottom-card p {
    font-size: 10px;
  }
  .container-events {
    width: 100vw;
    padding: 0 25px;
  }

  .top-section {
    margin-bottom: 15px;
  }

  .top-section .title {
    font-style: normal;
    font-weight: 600;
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

  .card-list-event {
    grid-template-columns: repeat(1, 1fr);
    row-gap: 15px;
  }

  .bottom-card h2 {
    margin-right: -20px;
    font-weight: 500 !important;
    font-size: 14px !important;
  }

  .divider-events {
    display: none;
  }
}
</style>
