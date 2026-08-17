<template>
  <div class="container-home">
    <HeaderHot />
    <Navbar />
    <BreadCrumbs />
    <!-- <HeroBanner /> -->
    <Banners />
    <BenefitMobile />
    <Events />
    <NewsCard />
    <HobbyZone />
    <!-- <IntroductionCard /> -->
    <!-- <MitraKami /> -->
    <Telegram />
    <div>
      <!-- <Hiring /> -->
      <ContractAddress />
      <Footer />
    </div>
  </div>
</template>

<script>
import Footer from "@/components/Footer";
import Navbar from "@/components/Home/Navbar";
import Telegram from "@/components/Home/Telegram";
import HeaderHot from "@/components/Home/HeaderHot";
// import MitraKami from "@/components/Home/MitraKami";
import NewsCard from "@/components/Home/NewsCard";
import IntroductionCard from "@/components/Home/IntroductionCard";
import Events from "@/components/Home/Events";
import HobbyZone from "@/components/Home/HobbyZone";
import HeroBanner from "@/components/Home/HeroBanner";
import Hiring from "@/components/Home/Hiring";
import BenefitMobile from "@/components/Home/BenefitMobile";
import Banners from "@/components/Home/Banners/index.vue";
import ContractAddress from "../components/Home/ContractAddress/index.vue";
import BreadCrumbs from "@/components/Home/Navbar/BreadCrumbs";
import { getUid } from "@/utils/auth.js";

export default {
  components: {
    Navbar,
    Footer,
    Telegram,
    HeaderHot,
    // MitraKami,
    IntroductionCard,
    NewsCard,
    Events,
    HobbyZone,
    HeroBanner,
    Hiring,
    BenefitMobile,
    Banners,
    ContractAddress,
    getUid,
    BreadCrumbs,
  },
  methods: {
    async getJwt() {
      const response = await this.$axios.$get(
        `${process.env.API_KUNCI_ID_URL}/user/auth/jwt`,
        {
          params: {
            redirect_key: this.$route.query.redirect_key,
            browser_id: `${getUid()}`,
          },
        }
      );
      this.$auth.strategy.token.set(response.token);
      this.$router.replace({ query: null });
      this.getUser();
      if (this.$auth.$storage.getLocalStorage("download_ticket")) {
        this.$router.push(
          this.$auth.$storage.getLocalStorage("download_ticket")
        );
        this.$auth.$storage.removeLocalStorage("download_ticket");
      }
    },
    async getUser() {
      const response = await this.$axios.get("/user/profile");
      this.$auth.setUser(response.data);
    },
  },
  beforeMount() {
    if (this.$route.query.redirect_key) {
      this.getJwt();
    }
    console.log("%c SOFTWARE ENGINEER", "font-size: 24px; color: yellow");
    console.log(
      "%cDevelop and maintain applications and API services from end to end\nMaking sure code quality over quality, responsible to implement the most efficient algorithm to make sure system scalability\nStrictly and consistently practicing Test-Driven Development\nKeeping clear and concise documentation across all functions and classes written and making sure codes readability\nCoordinate with co-developers, UI/UX, and product owner to make sure sprint deliverability",
      "font-size: 18px; color: green"
    );
    console.log(
      "%cDrop your best resume & Github here: career@kuncicoin.com ",
      "font-size: 18px; color: yellow"
    );
  },
};
</script>

<style scoped>
.container-home {
  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  grid-gap: 60px;
  gap: 60px;
  position: relative;
  overflow: hidden;
  background: url("~/static/illustration/bg-homepage.svg"), #1a202c;
  background-repeat: no-repeat;
  background-position: left bottom;
  background-size: 641px 1407px;
}

hr {
  margin: 40px 0;
  width: 80%;
}

@media only screen and (max-width: 640px) {
  .container-home {
    background: #1a202c;
  }

  hr {
    display: none;
    margin: 20px 0;
    width: 85%;
  }
}

@media (min-width: 680px) and (max-width: 1024px) {
  .container-home {
    overflow: scroll;
  }
}
</style>
