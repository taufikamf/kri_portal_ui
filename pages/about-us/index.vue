<i18n>
{
  "en": {
    "Selamat datang di website community.kuncicoin.com yang dimiliki oleh PT. Famindo Kunci Sukses (FKS). Community hadir sebagai situs komunitas cryptocurrency enthusiast dan portal menuju produk-produk lainnya dari PT. Famindo Kunci Sukses, yang didasarkan pada prinsip kebebasan berekspresi yang bertanggung jawab.": "Welcome to the website community.kuncicoin.com owned by PT. Famindo Kunci Sukses (FKS). The Community as an online cryptocurrency enthusiast community site and portal in Indonesia is a site based on the principle of freedom of responsible expression.",
    "Dengan kehadiran Community ini, memungkinkan kita untuk mendapatkan informasi terbaru seputar cryptocurrency, mengikuti Community, sampai dengan melakukan penerimaan serta pengiriman KUNCI.":"The Community allows us to get the latest information on cryptocurrencies, follow and join the activities of the Community, to receive, and send KUNCI."
  },
  "id": {
    "Selamat datang di website community.kuncicoin.com yang dimiliki oleh PT. Famindo Kunci Sukses (FKS). Community hadir sebagai situs komunitas cryptocurrency enthusiast dan portal menuju produk-produk lainnya dari PT. Famindo Kunci Sukses, yang didasarkan pada prinsip kebebasan berekspresi yang bertanggung jawab.": "Selamat datang di website community.kuncicoin.com yang dimiliki oleh PT. Famindo Kunci Sukses (FKS). Community hadir sebagai situs komunitas cryptocurrency enthusiast dan portal menuju produk-produk lainnya dari PT. Famindo Kunci Sukses, yang didasarkan pada prinsip kebebasan berekspresi yang bertanggung jawab.",
    "Dengan kehadiran Community ini, memungkinkan kita untuk mendapatkan informasi terbaru seputar cryptocurrency, mengikuti Community, sampai dengan melakukan penerimaan serta pengiriman KUNCI.": "Dengan kehadiran Community ini, memungkinkan kita untuk mendapatkan informasi terbaru seputar cryptocurrency, mengikuti Community, sampai dengan melakukan penerimaan serta pengiriman KUNCI."
  }
}
</i18n>

<template>
  <div class="container">
    <MobileHeader
      title="About Us"
      :onBack="() => $router.push({ path: '/' })"
    />

    <img
      src="/img/polygon-about-us-1.png"
      alt="DoyanRebahan"
      class="polygon-1"
      draggable="false"
    />
    <Navbar />
    <div class="content">
      <Sidebar />
      <article class="article">
        <section>
          <img src="/img/kri.png" alt="doyanrebahan.com" class="kri-brand" />
          <section>
            <p>
              {{
                $t(
                  "Selamat datang di website community.kuncicoin.com yang dimiliki oleh PT. Famindo Kunci Sukses (FKS). Community hadir sebagai situs komunitas cryptocurrency enthusiast dan portal menuju produk-produk lainnya dari PT. Famindo Kunci Sukses, yang didasarkan pada prinsip kebebasan berekspresi yang bertanggung jawab."
                )
              }}
            </p>

            <p>
              {{
                $t(
                  "Dengan kehadiran Community ini, memungkinkan kita untuk mendapatkan informasi terbaru seputar cryptocurrency, mengikuti Community, sampai dengan melakukan penerimaan serta pengiriman KUNCI."
                )
              }}
            </p>
          </section>
        </section>
      </article>
    </div>

    <section class="spacer" />
    <Footer />
  </div>
</template>

<script>
import Sidebar from "@/components/Company/Sidebar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Home/Navbar";

export default {
  components: {
    Sidebar,
    Footer,
    Navbar,
  },
};
</script>

<style scoped>
.container {
  background: #1a202c;
  height: 100vh;
  overflow: hidden;
  color: #fff;
  font-family: "Poppins", sans-serif;

  display: flex;
  flex-direction: column;
  position: relative;
}

.polygon-1 {
  width: 900px;
  height: 900px;
  position: absolute;

  top: 200px;
}

.content {
  position: relative;
  width: 1180px;
  margin: 0 auto;
  padding-top: 120px;
  overflow-x: hidden;
  display: flex;
  gap: 40px;
}

.article {
  flex-grow: 1;
  color: #ffffff;
}

.article > header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 30px;
}

.article > header > p {
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: white;
}

.article > header > p > span {
  font-weight: 600;
  color: #a692ed;
}

.article h1 {
  font-weight: 700;
  font-size: 30px;
  line-height: 45px;
  letter-spacing: 0.03em;
}

.article h2 {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.article p {
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.article > section {
  display: flex;
  gap: 30px;
}

/* .article > section > section {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
} */

.article > section > section p:first-child {
  margin-bottom: 20px;
}

.kri-brand {
  width: 200px;
  height: 200px;

  border-radius: 20px;
  object-fit: cover;
  object-position: center;
}

.spacer {
  flex-grow: 1;
}

@media only screen and (max-width: 640px) {
  .container {
    height: auto;
  }

  .polygon-1 {
    display: none;
  }

  .content {
    flex-direction: column;
    padding: 25px;
    width: auto;
    margin: 0;
  }

  .article > header {
    align-items: flex-start;
    flex-direction: column;
  }

  .article > section {
    flex-direction: column;
    align-items: center;
  }

  .article > section > section {
    gap: 20px;
  }

  .article h1 {
    font-size: 18px;
    font-weight: 500;
  }

  .article p {
    font-size: 14px;
    font-weight: 300;
    color: #cecece;
  }

  .article > header {
    margin-bottom: 0;
  }

  .kri-brand {
    margin-top: -20px;
  }
}
</style>
