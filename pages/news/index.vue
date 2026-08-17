<i18n>
{
  "en": {
    "Terpopuler": "Popular",
    "Paling Baru": "Newest",
    "Tampilkan Lagi": "Show More"
  },
  "id": {
    "Terpopuler": "Terpopuler",
    "Paling Baru": "Paling Baru",
    "Tampilkan Lagi": "Tampilkan Lagi"
  }
}
</i18n>
<template>
  <section class="container-news">
    <HeaderHot />
    <Navbar />
    <BreadCrumbs />
    <section class="breadcrumbs">
      <nuxt-link to="/">Home</nuxt-link>
      <img src="/icon/arrow-breadcrumb.svg" alt="Breadcrumbs" />
      <nuxt-link to="/news" style="color: #cecece">News</nuxt-link>
    </section>
    <section class="container-terpopuler">
      <section class="top-section">
        <h1 class="title">{{ $t("Terpopuler") }}</h1>
      </section>

      <section class="card-list">
        <article
          v-for="(popularData, index) in popular.slice(0, 4)"
          :key="index"
          class="card hover"
          @click="$router.push({ path: '/news/detail/' + popularData.slug })"
        >
          <section class="content">
            <section class="effect" />
            <img :src="popularData.thumbnail" alt="{newsData.title}" />

            <div class="body">
              <section class="badge-wrapper">
                <p
                  :style="{ 'background-color': popularData.category[0].color }"
                  class="badge"
                >
                  {{ popularData.category[0].name.toUpperCase() }}
                </p>
              </section>
              <h3 class="title">{{ popularData.title }}</h3>
            </div>
          </section>
          <span v-if="index !== popular.length - 1" class="m-divider" />
        </article>
      </section>
    </section>
    <span class="divider" />
    <section class="container-terpopuler">
      <section class="top-section">
        <h1 class="title">{{ $t("Paling Baru") }}</h1>
      </section>

      <section class="card-list">
        <article
          v-for="(newsData, index) in news"
          :key="index"
          class="card hover"
          @click="$router.push({ path: '/news/detail/' + newsData.slug })"
        >
          <section class="content">
            <section class="effect" />
            <img :src="newsData.thumbnail" :alt="newsData.title" />

            <div class="body">
              <section class="badge-wrapper">
                <p
                  :style="{ 'background-color': newsData.category[0].color }"
                  class="badge"
                >
                  {{ newsData.category[0].name.toUpperCase() }}
                </p>
              </section>
              <h3 class="title">{{ newsData.title }}</h3>
            </div>
          </section>
          <span v-if="index !== news.length - 1" class="m-divider" />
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
    <img
      src="/img/polygon-5.png"
      alt="shape"
      class="shape-five"
      :draggable="false"
    />
    <img
      src="/img/polygon-6.png"
      alt="shape"
      class="shape-six"
      :draggable="false"
    />
  </section>
</template>

<script>
import HeaderHot from "@/components/Home/HeaderHot";
import Navbar from "@/components/Home/Navbar";
import BreadCrumbs from "@/components/Home/Navbar/BreadCrumbs";

import Footer from "@/components/Footer";
export default {
  head() {
    return {
      title: "News | Community",
    };
  },
  components: {
    HeaderHot,
    Navbar,
    Footer,
    BreadCrumbs,
  },
  data: () => ({
    news: [],
    popular: [],
    pagination: "",
  }),
  methods: {
    async showMore() {
      this.isLoading = true;
      if (this.pagination.next) {
        try {
          let link = this.pagination.next;
          if (this.pagination.next.substring(0, 5) === "http:") {
            link = "https" + this.pagination.next.substring(4);
          }
          const response = await this.$axios.get(link);
          this.pagination = response.data;
          let data = this.news.concat(this.pagination.results);
          this.news = data;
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
  },
  async beforeMount() {
    this.$store.commit("set", true);
    try {
      const responseNews = await this.$axios.get(
        "/commerce/news/allpublishnews/doyanrebahan"
      );
      const responsePopular = await this.$axios.get(
        "/commerce/news/popular/doyanrebahan"
      );

      this.news = responseNews.data.results;
      this.popular = responsePopular.data;
      this.pagination = responseNews.data;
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
.container-news {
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
  width: 240px !important;
  height: 48px;
  margin-left: auto;
  margin-right: auto;
}

@media only screen and (max-width: 640px) {
  .button {
    width: auto;
    margin: 0 25px;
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
.card {
  flex-direction: column;
  width: 280px;
  height: 322px;
  overflow: hidden;
  position: relative;
}

.card .effect {
  position: absolute;
  width: 280px;
  height: 190px;
  border-radius: 20px;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
  opacity: 0.35;
}

.card img {
  width: 280px;
  height: 210px;
  object-fit: cover;
  margin-bottom: 20px;
  border-radius: 20px;
}

.card .title {
  font-family: "Poppins", sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.03em;
  max-height: 65px;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-top: 5px;
}

.body {
  display: flex;
  flex-direction: column;
}

.m-divider {
  display: none;
}

.badge-wrapper {
  display: flex !important;
}

.badge {
  padding: 5px 15px !important;
  font-weight: 600 !important;
  font-size: 8px !important;
  line-height: 12px !important;
  letter-spacing: 0.2em !important;
  border-radius: 50px !important;
  max-height: 22px;
  color: white;
  display: flex;
}

/* news */
.container-terpopuler {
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
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.03em;
  color: #a692ed;
}

.top-section p:hover {
  opacity: 0.7;
}

.card-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media only screen and (max-width: 640px) {
  .breadcrumbs {
    display: flex;
  }
  .container-news {
    gap: 25px;
  }

  .container-terpopuler {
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

  .card-list {
    grid-template-columns: repeat(1, 1fr);
    background: #27303f;
    border-radius: 12px;
    padding: 15px;
  }

  .card {
    flex-direction: row;
    gap: 15px;
    width: auto;
    height: auto;
  }

  .card .content {
    display: flex;
    flex-direction: row;
  }

  .card .effect {
    display: none;
  }

  .card img {
    width: 70px;
    height: 70px;
    object-fit: cover;
    object-position: center;
    margin: 0px;
    margin-right: 15px;
    margin-bottom: 15px;
    border-radius: 8px;
  }

  .body {
    flex-grow: 1;
    gap: 5px;
  }

  .card .title {
    font-weight: 500;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.2px;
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
}
</style>
