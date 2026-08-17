<template>
  <Fragment v-show="isShow" class="m-container">
    <section class="container-modal">
      <section class="root" v-show="isShow">
        <section class="body">
          <section class="header-body">
            <p class="title-text">Filter</p>
            <img src="/icon/close.svg" @click="onHide" />
          </section>
          <section class="modal-text">
            <section class="card-staking" @click="selectFilter('month')">
              <section class="card-bottom">
                <section class="first-detail">
                  <p>This Month</p>
                  <img
                    :src="
                      filterBy === 'month'
                        ? '/icon/radio-purple-fill.svg'
                        : '/icon/radio-blank.png'
                    "
                  />
                </section>
              </section>
            </section>
            <section class="card-staking" @click="selectFilter('30')">
              <section class="card-bottom">
                <section class="first-detail">
                  <p>Last 30 days</p>
                  <img
                    :src="
                      filterBy === '30'
                        ? '/icon/radio-purple-fill.svg'
                        : '/icon/radio-blank.png'
                    "
                  />
                </section>
              </section>
            </section>
            <section class="card-staking" @click="selectFilter('90')">
              <section class="card-bottom">
                <section class="first-detail">
                  <p>Last 90 days</p>
                  <img
                    :src="
                      filterBy === '90'
                        ? '/icon/radio-purple-fill.svg'
                        : '/icon/radio-blank.png'
                    "
                  />
                </section>
              </section>
            </section>
            <section class="card-staking" @click="selectFilter('custom')">
              <section class="card-bottom">
                <section class="first-detail">
                  <p>Custom</p>
                  <img
                    :src="
                      filterBy === 'custom'
                        ? '/icon/radio-purple-fill.svg'
                        : '/icon/radio-blank.png'
                    "
                  />
                </section>
              </section>
            </section>
            <div v-show="isCustomSelected">
              <div class="custom-date">
                <div>
                  <p>From</p>
                  <input
                    type="date"
                    name="customFrom"
                    id="customFrom"
                    :value="customFrom"
                    @input="setCustomFrom"
                  />
                </div>
                <div>
                  <p>To</p>
                  <input
                    type="date"
                    name="customTo"
                    id="customTo"
                    :value="customTo"
                    @input="setCustomTo"
                  />
                </div>
              </div>

              <p class="custom-attention">
                History can only be shown for a maximum of up to 6 months back
                period. Should you need more than that, please reach us via
                <a
                  href="https://kuncicoin.com/contact-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  >Contact Us.</a
                >
              </p>
            </div>
            <button
              class="btn-apply"
              :disabled="isDifferenceMoreThanHalfYear"
              @click="onApply"
            >
              Apply
            </button>
          </section>
        </section>
      </section>
    </section>
    <section class="bg" v-show="isShow" />
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import { format, differenceInCalendarDays } from "date-fns";

export default {
  name: "ModalFilterStaking",
  components: { Fragment },
  props: {
    isShow: Boolean,
    onHide: Function,
  },
  data: () => ({
    isCustomSelected: false,
  }),
  computed: {
    filterBy() {
      return this.$store.state.staking.histories.filter.value;
    },
    customFrom() {
      return format(
        this.$store.state.staking.histories.filter.from,
        "yyyy-MM-dd"
      );
    },
    customTo() {
      return format(
        this.$store.state.staking.histories.filter.to,
        "yyyy-MM-dd"
      );
    },
    isDifferenceMoreThanHalfYear() {
      const days = differenceInCalendarDays(
        new Date(this.customFrom),
        new Date(this.customTo)
      );

      return days < -180;
    },
  },
  methods: {
    selectFilter(value) {
      this.isCustomSelected = value === "custom";
      this.$store.commit("staking/histories/setFilterValue", value);
    },
    onApply() {
      this.$store.dispatch("staking/histories/fetchReward");
      this.$store.dispatch("staking/histories/fetchClaim");

      this.onHide();
    },
    setCustomFrom(e) {
      this.$store.commit(
        "staking/histories/setFilterValueFrom",
        new Date(e.target.value)
      );
    },
    setCustomTo(e) {
      this.$store.commit(
        "staking/histories/setFilterValueTo",
        new Date(e.target.value)
      );
    },
  },
};
</script>

<style scoped>
.custom-date {
  display: flex;
  gap: 20px;
  width: 100%;
}

.custom-date > div {
  flex-grow: 1;
}

.custom-date p {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.custom-date input {
  /* display: none; */
  background: none;
  border: none;
  color: #fff;
  color-scheme: dark;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  border-bottom: 1px solid #fff;
  width: 100%;
  padding-bottom: 5px;
  outline: none;
  user-select: none;
}

.custom-attention {
  margin-top: 12px;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.custom-attention a {
  font-weight: 600;
  color: #a692ed;
  text-decoration: none;
}
</style>

<style scoped>
* {
  font-family: "Poppins";
  font-style: normal;
}
.bg {
  position: absolute;
  width: 480px;
  height: 100vh;
  opacity: 0.6;
  background-color: #000000;
  z-index: 99;
  position: fixed;
  top: 0;
}

.root {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 400px;
  z-index: 999;
  position: fixed;

  background: #1a202c;
  border-radius: 20px;
}

.body {
  padding: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}
.title-text {
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
}
.header-body {
  display: flex;
  flex-direction: row;
  padding-bottom: 20px;
  width: 100%;
  text-align: center;
  justify-content: center;
  gap: 50px;
  border-bottom: 0.5px solid #27303f;
}
.header-body img {
  position: absolute;
  right: 20px;
}

.card-staking {
  padding: 10px 0;
  /* border-bottom: 0.5px solid #ffffff; */
  cursor: pointer;
}
.card-staking p {
  font-weight: normal;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #fff;
}
.card-bottom {
  display: flex;
  gap: 10px;
  flex-direction: column;
}
.card-bottom .first-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-bottom .first-detail img {
  width: 24px;
  height: 24px;
}
.card-bottom .first-detail .amount {
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #a692ed;
}

.btn-apply {
  width: 100%;
  background: linear-gradient(90.83deg, #542cdd -1.26%, #7656e3 99.04%);
  color: #fff;
  border-radius: 8px;
  padding: 10px 16px;
  height: 40px;

  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  border: none;
  cursor: pointer;
  margin-top: 20px;
}

.btn-apply:disabled {
  opacity: 0.5;
}

@media only screen and (max-width: 768px) {
  .root {
    display: block;
    width: 325px;
    justify-content: center;
  }
}
</style>
