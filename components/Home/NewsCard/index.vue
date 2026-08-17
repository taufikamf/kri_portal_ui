<i18n>
{
  "en": {
    "Berita Terbaru": "Latest News",
    "Lihat semua": "See more"
  },
  "id": {
    "Berita Terbaru": "Berita Terbaru",
    "Lihat semua": "Lihat semua"
  }
}
</i18n>

<template>
  <section v-if="news.length > 0" class="container">
    <section class="top-section">
      <h1 class="title">{{ $t("Berita Terbaru") }}</h1>
      <!-- <Link to="/news"> -->
      <p v-if="news.length >= 4" @click="$router.push({ path: '/news' })">
        {{ $t("Lihat semua") }}
      </p>
      <!-- </Link> -->
    </section>

    <section class="card-list">
      <article
        v-for="(newsData, index) in news.slice(0, 4)"
        :key="index"
        class="card"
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
        <span v-if="index !== news.slice(0, 4).length - 1" class="m-divider" />
      </article>
    </section>
  </section>
</template>

<script>
export default {
  name: "NewsCard",
  data: () => ({
    news: [],
  }),
  async beforeMount() {
    this.$store.commit("set", true);
    try {
      const responseNews = await this.$axios.get(
        "/commerce/news/allpublishnews/doyanrebahan"
      );
      this.news = responseNews.data.results;
    } catch (error) {
      console.log(error);
    }
    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
.card {
  flex-direction: column;
  width: 280px;
  height: 322px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
}

.card:hover {
  opacity: 0.7;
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
  margin-top: 10px;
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
.container {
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
  font-weight: 400;
  font-size: 14px;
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

.divider {
  display: none;
}

@media only screen and (max-width: 640px) {
  .container {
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

  .card img {
    border-radius: 8px;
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
    min-width: 70px;
    width: 70px;
    height: 70px;
    object-fit: cover;
    object-position: center;
    margin: 0px;
    margin-right: 15px;
    margin-bottom: 15px;
  }

  .body {
    flex-grow: 1;
    gap: 5px;
  }

  .card .title {
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.2px;
    margin-top: 5px;
  }

  .m-divider {
    display: block;
    width: 100%;
    border: 0.5px solid #ffffff;
    opacity: 0.3;
    margin: 0 auto;
  }
}
</style>
