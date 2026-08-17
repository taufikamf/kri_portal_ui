<i18n>
{
  "en": {
    "Ilustrasi. (Foto:": "Illustration. (Photo:"
  },
  "id": {
    "Ilustrasi. (Foto:": "Ilustrasi. (Foto:" 
  }
}
</i18n>

<template>
  <div class="container">
    <Navbar />
    <Bread slug="true" />

    <div class="content">
      <Breadcrumbs
        :menus="[
          { label: 'News', path: '/news' },
          { label: 'Artikel', path: '' },
        ]"
      />

      <div class="banner flex">
        <div class="flex relative">
          <img :src="detail.banner" :alt="detail.title" />
          <div class="absolute w-full h-full m-hidden" />
        </div>
        <p class="d-hidden">Ilustrasi. (Foto: {{ detail.banner_source }})</p>
      </div>

      <div class="detail-header flex">
        <section class="badge flex">
          <section
            v-for="category in detail.category"
            :key="category.name"
            class="flex"
            :style="`background-color:${category.color}`"
          >
            <p>{{ category.name.toUpperCase() }}</p>
          </section>
        </section>
        <h1>{{ detail.title }}</h1>

        <section class="etc flex">
          <section class="flex">
            <img src="/dummy/author.svg" alt="Author" />
            <p>{{ detail.author_name }} &bull; {{ detail.published_at }}</p>
          </section>
          <Share :title="detail.title" />
        </section>
      </div>

      <div class="source">
        <p>{{ $t("Ilustrasi. (Foto:") }} {{ detail.banner_source }})</p>
      </div>

      <div class="detail-body" v-html="detail.content" />

      <div class="detail-footer">
        <Share :title="detail.title" />
      </div>
    </div>
    <Footer />
  </div>
</template>

<script>
import Footer from "@/components/Footer";
import Share from "@/components/News/Detail/Share";
import Navbar from "@/components/Home/Navbar";
import Bread from "@/components/Home/Navbar/BreadCrumbs";

import Breadcrumbs from "@/components/News/Breadcrumbs";
import { getDate, getFullYear, getMonthName } from "@/utils/dateUtils.js";

export default {
  components: {
    Share,
    Navbar,
    Footer,
    Breadcrumbs,
    Bread,
  },
  async asyncData({ $axios, params, error }) {
    try {
      const detail = await $axios.$get(`/commerce/news/${params.slug}`);
      const _published_at = new Date(detail.published_at);

      detail.published_at = `
        ${getDate(_published_at)} ${getMonthName(_published_at).substring(
        0,
        3
      )} ${getFullYear(_published_at)}`;

      return { detail };
    } catch (e) {
      console.log(e);
      if (e?.response?.status === 404) {
        error({ statusCode: 404, message: "Not Found" });
      } else {
        error({ statusCode: 500, message: "Internal Server Error" });
      }
    }
  },
  head() {
    return {
      title: `${this.detail.meta_title} | Community`,
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.detail.meta_desc,
        },
        {
          property: "og:image",
          content: this.detail.thumbnail,
        },
        {
          property: "og:image:secure_url",
          content: "https" + this.detail.thumbnail.substring(4),
        },
        {
          property: "og:image:width",
          content: "640",
        },
        {
          property: "og:image:height",
          content: "640",
        },
      ],
    };
  },
};
</script>

<style scoped>
.bread-item {
  margin-top: 10px !important;
}
.container {
  font-family: "Poppins", sans-serif;
  padding-top: 84px;
  background-color: var(--bg-artboard);
  color: var(--grayscale-10);
}

.content {
  width: 1180px;
  margin: 0 auto;
  padding: 0 130px;
  padding-bottom: 65px;
}

@media only screen and (max-width: 640px) {
  .container {
    padding-top: 60px;
  }

  .content {
    width: 100%;
    padding-bottom: 40px;
  }
}
</style>

<style scoped>
.breadcrumbs {
  margin-top: 40px;
}

@media only screen and (max-width: 640px) {
  .content {
    padding-right: 0px;
    padding-left: 0px;
  }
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
  object-position: center;
  object-fit: cover;
}

.banner > div > div {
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

  .banner > p {
    display: block;
    font-style: italic;
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: var(--grayscale-50);
  }

  .banner img {
    border-radius: 12px;
  }
}
</style>

<style scoped>
.detail-header {
  margin-top: -170px;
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
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: var(--grayscale-10);
}

.detail-header h1 {
  word-break: break-word;
  margin-top: 10px;
  font-weight: 500;
  font-size: 28px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.detail-header > .etc {
  margin-top: 20px;
  justify-content: space-between;
}

.detail-header > .etc > section:first-child {
  align-items: center;
  gap: 10px;
}

.detail-header > .etc > section:first-child > p {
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
  }

  .detail-header h1 {
    font-size: 18px;
  }

  .detail-header > .etc {
    flex-direction: column;
    gap: 15px;
  }

  .detail-header > .etc > section:first-child > p {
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

<style scoped>
.source {
  width: 1180px;
  margin: 0 auto;
  margin-top: 60px;
}

.source p {
  font-style: italic;
  font-weight: 400;
  font-size: 12px;
  line-height: 170%;
  letter-spacing: 0.5px;
  color: var(--grayscale-50);
}

@media only screen and (max-width: 640px) {
  .source {
    display: none;
  }
}
</style>

<style>
.detail-body {
  margin-top: 40px;
  word-break: break-word;
}

.detail-body a {
  color: #a692ed;
}

.detail-body p {
  font-weight: 300;
  font-size: 14px;
  line-height: 200%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.detail-body p b {
  font-weight: 600;
  font-style: italic;
  font-size: 16px;
  line-height: 200%;
  letter-spacing: 0.003em;
  color: #f1f1f1;
}

.detail-body ol,
.detail-body ul {
  list-style-position: inside;
  padding-left: 20px;
}

.detail-body ol li,
.detail-body ul li {
  font-weight: 300 !important;
  font-size: 14px !important;
  color: #cecece !important;
}

@media only screen and (max-width: 640px) {
  .detail-body {
    margin-top: 40px;
    padding: 0 25px;
  }

  .detail-body ol,
  .detail-body ul {
    list-style-position: outside;
  }
}
</style>

<style scoped>
.detail-footer {
  margin-top: 40px;
}

@media only screen and (max-width: 640px) {
  .detail-footer {
    padding: 0 25px;
  }
}
</style>

<style scoped>
.footer {
  padding: 0px;
}
</style>
