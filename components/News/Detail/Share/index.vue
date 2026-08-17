<i18n>
{
  "en": {
    "Bagikan:": "Share:"
  },
  "id": {
    "Bagikan:": "Bagikan:" 
  }
}
</i18n>

<template>
  <section class="share flex">
    <p>{{ $t("Bagikan:") }}</p>

    <section class="flex">
      <img
        src="/icon/socmed/news-whatsapp.svg"
        alt="Whatsapp"
        @click="onWhatsapp"
      />
      <img
        src="/icon/socmed/news-telegram.svg"
        alt="Telegram"
        @click="onTelegram"
      />
      <img
        src="/icon/socmed/news-facebook.svg"
        alt="Facebook"
        @click="onFacebook"
      />
      <img
        src="/icon/socmed/news-twitter.svg"
        alt="Twitter"
        @click="onTwitter"
      />
      <img
        src="/icon/socmed/news-linkedin.svg"
        alt="Linkedin"
        @click="onLinkedin"
      />
    </section>
  </section>
</template>

<script>
export default {
  props: ["title"],
  data: () => ({
    wording:
      "Makan mi pakai kornet, minumnya es jeruk. Biar kamu tetap update, cek berita ini yuk!",
  }),
  methods: {
    onWhatsapp() {
      window.open(
        `https://api.whatsapp.com/send?text=${encodeURIComponent(
          `${this.wording} ${window.location.href}`
        )}`,
        "_blank"
      );
    },
    onFacebook() {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          window.location.href
        )}`,
        "_blank"
      );
    },
    onTelegram() {
      window.open(
        `https://telegram.me/share/url?url=${encodeURIComponent(
          `${this.wording} ${window.location.href}`
        )}`,
        "_blank"
      );
    },
    onTwitter() {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          `${this.wording} ${window.location.href}`
        )}`,
        "_blank"
      );
    },
    onLinkedin() {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?mini=true&url=${encodeURIComponent(
          window.location.href
        )}`,
        "_blank"
      );
    },
  },
};
</script>

<style scoped>
.share {
  align-items: center;
  gap: 20px;
}

.share > p {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-50);
}

.share > section {
  gap: 15px;
}

.share img {
  width: 24px;
  height: 24px;
}

@media only screen and (max-width: 640px) {
  .share {
    gap: 10px;
  }

  .share > p {
    font-size: 12px;
  }
}
</style>
