<template>
  <div class="shareModal flex" v-show="modal.share">
    <section class="bg" @click="modal.share = false" />
    <div class="shareModal-content flex">
      <section>
        <h3>Bagikan</h3>
        <nuxt-img
          src="/icon/white-close.svg"
          alt="Close"
          @click="modal.share = false"
        />
      </section>

      <section style="divider-2" />

      <section>
        <nuxt-img
          src="/icon/socmed/news-whatsapp.svg"
          alt="Whatsapp"
          @click="onWhatsapp"
        />
        <nuxt-img
          src="/icon/socmed/news-telegram.svg"
          alt="Telegram"
          @click="onTelegram"
        />
        <nuxt-img
          src="/icon/socmed/news-facebook.svg"
          alt="Facebook"
          @click="onFacebook"
        />
        <nuxt-img
          src="/icon/socmed/news-twitter.svg"
          alt="Twitter"
          @click="onTwitter"
        />
        <nuxt-img
          src="/icon/socmed/news-linkedin.svg"
          alt="Linkedin"
          @click="onLinkedin"
        />
      </section>
    </div>
  </div>
</template>

<script>
export default {
  props: ["modal", "title", "type"],
  data: () => ({
    wording: "",
  }),
  methods: {
    setWording() {
      if (this.type === "TICKET_EVENT_COMEDY") {
        this.wording = "KunciComedy is on the Community! Go check this!";
      } else {
        this.wording =
          "Tambah pengetahuan sambil rebahan. Yuk ikutan event di The Community!";
      }
    },
    onWhatsapp() {
      this.setWording();
      window.open(
        `https://api.whatsapp.com/send?text=${encodeURIComponent(
          `${this.wording} ${window.location.href}`
        )}`,
        "_blank"
      );
    },
    onFacebook() {
      this.setWording();
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          window.location.href
        )}`,
        "_blank"
      );
    },
    onTelegram() {
      this.setWording();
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
      this.setWording();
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
.shareModal {
  position: fixed;
  height: 100%;
  width: 100%;
  top: 0;

  z-index: 9999;

  justify-content: center;
  align-items: center;
}

.shareModal .bg {
  position: absolute;
  height: 100%;
  width: 100%;

  background-color: rgba(0, 0, 0, 0.5);
  cursor: pointer;
}

.shareModal-content {
  position: relative;
  z-index: 9;
  background: #27303f;
  border-radius: 12px;
  padding: 20px 15px;

  flex-direction: column;
  gap: 15px;
  width: 350px;
}

.shareModal-content > section {
  display: flex;
  justify-content: space-between;
}

.shareModal-content > section:last-child {
  height: 52px;
  align-items: center;
}

.shareModal-content > section:last-child > img {
  width: 32px;
  height: 32px;
  cursor: pointer;
}

@media only screen and (max-width: 640px) {
  .shareModal-content {
    width: calc(100vw - 50px);
    gap: 20px;
  }

  .shareModal-content > section:nth-child(2) {
    display: none;
  }
}
</style>
