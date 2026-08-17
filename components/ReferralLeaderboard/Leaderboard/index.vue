<template>
  <section class="content-lead">
    <h1>Leaderboard</h1>
    <span class="divider-ref-lead" v-if="myRank" />
    <section
      class="card-lead"
      style="background: rgba(63, 64, 217, 0.2)"
      v-if="myRank"
    >
      <section class="left-lead">
        <section class="card-number-lead">
          <p>{{ myRank.id }}</p>
        </section>
        <section class="person-lead">
          <section class="avatar-wrapper-lead">
            <img
              :src="myRank.user.avatar || '/img/avatar-default.png'"
              alt="Avatar"
              class="avatar-lead"
            />
            <img
              v-if="myRank.id <= 3"
              :src="`/icon/leaderboard-${myRank.id}.png`"
              alt="Top Leaderboard"
              class="icon"
            />
          </section>
          <section class="person-text-lead">
            <p class="person-fullname-lead">
              {{ myRank.user.first_name + " " + myRank.user.last_name }}
              <span>(kamu) </span>
            </p>
            <p class="person-username-lead">@{{ myRank.user.username }}</p>
          </section>
        </section>
      </section>
      <section class="right-lead">
        <p>{{ numberFormat(myRank.total_invited) }}</p>
      </section>
    </section>
    <span class="divider-ref-lead" />

    <Fragment v-for="(people, index) in founderData" :key="people.id">
      <section
        class="card-lead"
        v-if="index < 10 || isAll"
        :style="{
          background:
            $auth.user.username === people.user.username
              ? 'rgba(63, 64, 217,0.2)'
              : '',
        }"
      >
        <section class="left-lead">
          <section class="card-number-lead">
            <p>{{ people.id }}</p>
          </section>
          <section class="person-lead">
            <section class="avatar-wrapper-lead">
              <img
                :src="people.user.avatar || '/img/avatar-default.png'"
                alt="Avatar"
                class="avatar-lead"
              />
              <img
                v-if="people.id <= 3"
                :src="`/icon/leaderboard-${people.id}.png`"
                alt="Top Leaderboard"
                class="icon"
              />
            </section>
            <section class="person-text-lead">
              <p class="person-fullname-lead">
                {{ people.user.first_name + " " + people.user.last_name }}
                <span>
                  {{
                    $auth.user.username === people.user.username ? "(kamu)" : ""
                  }}
                </span>
              </p>
              <p class="person-username-lead">@{{ people.user.username }}</p>
            </section>
          </section>
        </section>
        <section class="right-lead">
          <p>{{ numberFormat(people.total_invited) }}</p>
        </section>
      </section>
      <span
        v-if="(index !== founderData.length - 1 && index < 10) || isAll"
        class="divider-ref-lead"
      />
      <span
        v-if="(index !== founderData.length - 1 && index < 10) || isAll"
        class="m-divider-ref-lead"
      />
    </Fragment>
    <section class="see-all" @click="isAll = !isAll">
      <p>Tampilkan Semua</p>
    </section>
  </section>
</template>

<script>
import { numberFormat } from "@/utils/numberFormat.js";
import { Fragment } from "vue-fragment";
export default {
  name: "Leaderboard",
  components: { Fragment },
  props: { myRank: Object, founderData: Array },
  data: () => ({
    isAll: false,
  }),
  methods: {
    numberFormat,
  },
};
</script>

<style scoped>
/* lead */
.content-lead {
  position: relative;
  flex-grow: 1;

  background: #27303f;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;
  padding: 20px;

  display: flex;
  flex-direction: column;
  margin-bottom: 40px;
}

.content-lead h1 {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
  margin-bottom: 20px;
}

.card-lead {
  display: flex;

  justify-content: space-between;
  padding: 20px 0;
}

.left-lead {
  display: flex;
}

.card-number-lead {
  width: 40px;
  height: 40px;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-right: 10px;
}

.card-number-lead p {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.person-lead {
  display: flex;
  gap: 16px;

  height: 40px;
}

.person-text-lead {
  height: 40px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.person-fullname-lead {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.person-fullname-lead span {
  font-weight: 400;
  color: #bbbbbb;
}

.person-username-lead {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}

.avatar-wrapper-lead {
  width: 40px;

  position: relative;
}

.avatar-wrapper-lead .avatar-lead {
  width: 40px;
  height: 40px;

  object-fit: cover;
  object-position: center;

  border-radius: 50%;
}

.avatar-wrapper-lead .icon {
  position: absolute;

  width: 20px;
  height: 20px;

  object-fit: cover;
  object-position: center;

  bottom: 0;
  right: -10px;
}
.right-lead {
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  text-align: right;
  letter-spacing: 0.03em;
  color: #5aff5c;

  margin-right: 30px;
}

.divider-ref-lead {
  display: block;
  width: 100%;
  border: 0.5px solid #ffffff;
  opacity: 0.5;

  margin: 0 auto;
}

.m-divider-ref-lead {
  display: none;
}

.see-all {
  margin-top: 26px;
  display: flex;
  justify-content: center;
}

.see-all p {
  display: flex;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #a692ed;
  cursor: pointer;
  transition: 300ms;
}

.see-all p:hover {
  opacity: 0.7;
}

@media only screen and (max-width: 640px) {
  .m-divider-ref-lead {
    display: block;
    width: 100%;
    border: 0.1px solid #cecece;
    opacity: 0.5;
    margin: 0 auto;
  }

  .divider-ref-lead {
    display: none;
  }

  .content-lead {
    position: relative;
    flex-grow: 1;
    background: transparent !important;
    box-shadow: none !important;
    backdrop-filter: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    margin: 0;
  }
}
</style>
