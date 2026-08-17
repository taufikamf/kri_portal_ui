<template>
  <section>
    <section class="card flex">
      <!-- <ClaimModal :isShow="true" /> -->
      <section
        class="rewards"
        v-for="(data, index) in dataRewards"
        :key="data.id"
      >
        <p class="title">{{ data.vendor_code }}</p>
        <p class="amount">{{ data.kunci_value }} kunci</p>
        <p class="expired-date">
          {{ getFormattedDateEvents(data.created_at) }}
        </p>
        <span
          class="divider-2 block w-full m-none"
          style="margin-top: 10px"
          v-if="
            index !== dataRewards.length - 1 || index !== dataRewards.length
          "
        />
      </section>
    </section>
    <!-- <span
      v-if="this.indexData !== lengthData - 1 && this.indexData < 10"
      class="divider-2 block w-full m-none"
    /> -->
    <section class="m-section">
      <section class="m-card" v-for="data in dataRewards" :key="data.id">
        <section class="m-card-body">
          <section class="m-card-body-detail">
            <p class="m-card-title">
              {{ data.vendor_code }}
            </p>
            <section class="m-card-body-footer">
              <p class="m-card-price-value">{{ data.kunci_value }} KUNCI</p>
              <p class="m-card-price-title">
                {{ getFormattedDateEvents(data.created_at) }}
              </p>
            </section>
          </section>
        </section>
      </section>
    </section>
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

export default {
  name: "RewardsCard",
  middleware: "auth",
  props: ["dataRewards"],
  methods: {
    getFormattedDateEvents,
    getDayName,
    getDate,
    getMonthName,
    getFullYear,
  },
  // components: { ClaimModal },
};
</script>

<style scoped>
.rewards {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.title {
  font-size: 14px;
  line-height: 140%;
  font-weight: 500;
}
.amount {
  color: #a692ed;
  font: size 12px;
  line-height: 150%;
  font-weight: 600;
  font-family: "Poppins";
  font-style: normal;
}
.expired-date {
  color: #858585;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
}
.transaction-id {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;

  margin-bottom: 16px;
}
.card {
  display: flex;
  /* grid-template-columns: auto auto 80px; */
  flex-direction: column;
  gap: 20px;
}

/* .card section:first-child {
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
.card section:first-child .category {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}
.card section:first-child h3 {
  width: 300px;
  height: 36px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.03em;
}
.card section:first-child .price {
  font-weight: 600;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0.03em;
  color: var(--text-link);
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

.card > section:last-child p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  text-align: right;
  letter-spacing: 0.03em;
  text-decoration-line: underline;
  color: var(--text-link);
} */

.top p {
  font-weight: 400;
  font-size: 10px;
  line-height: 15px;
  letter-spacing: 0.03em;
  color: #bbbbbb;
  margin-bottom: 16px;
}

.m-card {
  display: none;
}
.m-section {
  display: none;
}

@media only screen and (max-width: 640px) {
  .top,
  .card,
  .m-none {
    display: none;
  }
  .m-section {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  .m-card {
    /* display: flex; */
    background: var(--bg-container);
    border-radius: 8px;
    padding: 15px;
    display: block;
  }
  .m-card-body {
    /* margin-top: 15px; */
    display: flex;
    gap: 10px;
  }
  .m-card-body-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .m-card-body-detail {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
  }

  .m-card-title {
    font-weight: 500;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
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
}
</style>

<style scoped></style>
