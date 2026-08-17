<i18n>
{
  "en": {
    "Berhasil disalin.": "Copied."
  },
  "id": {
    "Berhasil disalin.": "Berhasil disalin."
  }
}
</i18n>

<template>
  <div class="card">
    <p>{{ title }}</p>

    <section>
      <a :href="link">Kunci Official Telegram</a>
      <nuxt-img
        src="/icon/copy-home.svg"
        alt="Kunci Official Telegram"
        @click="() => copyLink(link)"
      />
    </section>
  </div>
</template>

<script>
import copy from "copy-to-clipboard";

export default {
  props: ["title", "link"],
  methods: {
    copyLink: function (link) {
      copy(link);
      this.$toasted
        .show(this.$t("Berhasil disalin."), {
          className: "toast-success",
        })
        .goAway(1000);
    },
  },
};
</script>

<style scoped>
.card {
  padding: 12px 15px;

  background: linear-gradient(95.65deg, #610582 3.9%, #810796 99.91%);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.card > section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card > section > img {
  cursor: pointer;
  transition: 300ms;
}

.card > section > img:hover {
  opacity: 0.7;
}

.card > p {
  font-weight: 500;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.card > section > a {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  text-decoration-line: none;
  color: #cecece;
}

@media only screen and (max-width: 640px) {
  .card > section {
    justify-content: space-between;
  }
}
</style>
