<i18n>
{
  "en": {
    "Siapa Kaum Rebahan?": "Who is Kaum Rebahan?",
    "Kaum Rebahan Indonesia atau KRI merupakan sebuah komunitas yang terbentuk pada Oktober 2021. KRI lahir karena keinginan para penggemar kripto dan teknologi blockchain untuk memiliki tempat sendiri bagi mereka untuk berdiskusi dan mendapatkan segala informasi mengenai dunia crypto dan teknologi blockchain.": "Kaum Rebahan Indonesia or KRI is a crypto and blockchain community that was born in October 2021. KRI is inherent due to the  wishes of every crypto and blockchain technology enthusiast, to have a sanctum for them to discuss and get every newest information.",
    "Saat ini, KRI telah berkembang menjadi sebuah website yang menyediakan segala kebutuhan bagi yang ingin belajar kripto. Layanan yang tersedia yakni seminar, webinar, berita dan konten dan fitur lainya.":"Right now, KRI is evolving to become a website that provides needs for everyone that want to learn about crypto. The website provides services such as seminars, webinars, news and much more features."
  },
  "id": {
    "Siapa Kaum Rebahan?": "Siapa Kaum Rebahan?",
    "Kaum Rebahan Indonesia atau KRI merupakan sebuah komunitas yang terbentuk pada Oktober 2021. KRI lahir karena keinginan para penggemar kripto dan teknologi blockchain untuk memiliki tempat sendiri bagi mereka untuk berdiskusi dan mendapatkan segala informasi mengenai dunia crypto dan teknologi blockchain.": "Kaum Rebahan Indonesia atau KRI merupakan sebuah komunitas yang terbentuk pada Oktober 2021. KRI lahir karena keinginan para penggemar kripto dan teknologi blockchain untuk memiliki tempat sendiri bagi mereka untuk berdiskusi dan mendapatkan segala informasi mengenai dunia crypto dan teknologi blockchain.",
    "Saat ini, KRI telah berkembang menjadi sebuah website yang menyediakan segala kebutuhan bagi yang ingin belajar kripto. Layanan yang tersedia yakni seminar, webinar, berita dan konten dan fitur lainya.":"Saat ini, KRI telah berkembang menjadi sebuah website yang menyediakan segala kebutuhan bagi yang ingin belajar kripto. Layanan yang tersedia yakni seminar, webinar, berita dan konten dan fitur lainya."
  }
}
</i18n>

<template>
  <section class="card" id="card">
    <section class="card-copy"></section>
    <section class="card-data">
      <h1 class="h1-mobile">{{ $t("Siapa Kaum Rebahan?") }}</h1>
      <section class="bottom">
        <nuxt-img src="/favicon-KRI.svg" alt="banner img" />
        <section class="wording">
          <h1 class="h1-desktop">{{ $t("Siapa Kaum Rebahan?") }}</h1>
          <p class="wording-1">
            {{
              $t(
                "Kaum Rebahan Indonesia atau KRI merupakan sebuah komunitas yang terbentuk pada Oktober 2021. KRI lahir karena keinginan para penggemar kripto dan teknologi blockchain untuk memiliki tempat sendiri bagi mereka untuk berdiskusi dan mendapatkan segala informasi mengenai dunia crypto dan teknologi blockchain."
              )
            }}
            <br />
          </p>
          <p class="wording-2">
            {{
              $t(
                "Saat ini, KRI telah berkembang menjadi sebuah website yang menyediakan segala kebutuhan bagi yang ingin belajar kripto. Layanan yang tersedia yakni seminar, webinar, berita dan konten dan fitur lainya."
              )
            }}
          </p>
        </section>
      </section>
    </section>
  </section>
</template>

<style scoped>
.card {
  position: relative;
  justify-content: center;
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;
  overflow-x: hidden;
  border-radius: 12px;
  display: flex;
  overflow: hidden;
}

.card .card-copy {
  position: absolute;
  justify-content: center;
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin: 0 auto;

  overflow-x: hidden;

  background: #27303f;

  backdrop-filter: blur(20.3526px);
  border-radius: 20px;

  display: flex;
  overflow: hidden;

  opacity: 0.3;
  height: 100%;
}

.card .card-data {
  z-index: 98;
  padding: 50px;
}

.card-content .card h1 {
  text-align: left;
}

.card .card-data .bottom {
  display: flex;
  flex-direction: row;
}

.card .card-data .bottom img {
  width: 200px;
  height: 200px;
  margin-right: 30px;
}

.card .card-data .bottom .wording p {
  font-weight: 300;
  font-size: 16px;
  text-align: justify;
  color: #cecece;
}
.card .card-data .bottom .wording .wording-1 {
  margin-bottom: 10px;
}
.card-data .h1-desktop {
  font-style: normal;
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  margin-bottom: 10px;
  /* display: none; */
}

.card-data .h1-mobile {
  display: none;
}

@media only screen and (max-width: 640px) {
  .card {
    width: auto;
    margin: 0 25px 0px 25px;
  }

  .card .card-data {
    padding: 25px;
  }

  .card .card-data .bottom {
    flex-direction: column;
  }

  .card .card-data .h1-desktop {
    display: none;
  }

  .card .card-data .h1-mobile {
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
    letter-spacing: 0.03em;
    font-size: 18px;
    text-align: center;
    display: block;
    margin-bottom: 20px;
  }
  .card .card-data .bottom {
    align-items: center;
  }

  .card .card-data .bottom img {
    margin-right: 0;
    margin-bottom: 30px;
  }

  .card .card-data .bottom .wording p {
    font-weight: 300;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    color: #cecece;
    text-align: left;
  }
}
</style>
