<template>
  <client-only>
    <section class="container-carousel">
      <section class="magic-carousel">
        <section class="hide-carousel" />
      </section>
      <VueSlickCarousel
        v-bind="settings"
        ref="carousel"
        v-if="this.events.length > 0"
      >
        <section
          v-for="(event, index) in events"
          :key="index"
          class="card-wrapper-banner"
          @click="openNewTab(event)"
          id="ga-carousel-event"
        >
          <article class="card-banner">
            <section class="thumbnail">
              <img
                :src="event.banner_image_path"
                :alt="event.banner_image_path"
              />
            </section>
          </article>
        </section>
      </VueSlickCarousel>
      <section class="arrows">
        <button class="carousel-prev" @click="showPrev">
          <nuxt-img src="/icon/arrow-left-carousel.svg" alt="Back" />
        </button>
        <button class="carousel-next" @click="showNext">
          <nuxt-img src="/icon/arrow-right-carousel.svg" alt="Back" />
        </button>
      </section>
    </section>
  </client-only>
</template>
<script>
import VueSlickCarousel from "vue-slick-carousel";
import "vue-slick-carousel/dist/vue-slick-carousel.css";
// optional style for arrows & dots
import "vue-slick-carousel/dist/vue-slick-carousel-theme.css";
import { getDate, getMonthName2 } from "@/utils/dateUtils.js";
export default {
  name: "Banners",
  components: { VueSlickCarousel },
  methods: {
    getDate,
    getMonthName2,
    showNext() {
      this.$refs.carousel.next();
    },
    showPrev() {
      this.$refs.carousel.prev();
    },
    openNewTab(event) {
      // if (event.url != "") {
      //   if (event.url.includes("https://doyanrebahan.com/")) {
      //     location.href = event.url;
      //   } else {
      //     window.open(event.url, "_blank");
      //   }
      // } else {
      //   this.$router.push({
      //     path:
      //       `${event.is_events ? "/events/detail/" : "/news/detail/"}` +
      //       event.slug,
      //   });
      // }

      window.open(event.url_redirect, "_blank");
    },
    async loadBanner() {
      try {
        this.isLoading = true;
        let response = await this.$axios.get("/commerce/shuffle-banner");
        // console.log("res..", response);
        this.events = response.data;
        this.isLoading = false;
      } catch (error) {
        this.isLoading = false;
      }
    },
  },
  data: () => ({
    // events: [
    //   {
    //     thumbnail_image_path:
    //       "https://kriprod.s3.ap-southeast-1.amazonaws.com/assets/BANNER_DOREB_MONGOL_PHASE2-05.jpg",
    //     slug: "",
    //     is_events: false,
    //     url: "https://www.kuncinft.com/kuncicomedy",
    //   },
    //   {
    //     thumbnail_image_path:
    //       "https://kriprod.s3.ap-southeast-1.amazonaws.com/assets/Hammersonic_BANNER_DOREB.jpg",
    //     slug: "",
    //     is_events: false,
    //     url: "https://otaqu.id/experience/hammersonic-2023/138",
    //   },
    //   {
    //     thumbnail_image_path:
    //       "https://kriprod.s3.ap-southeast-1.amazonaws.com/assets/Staking_New_A-DOREB.jpg",
    //     slug: "",
    //     is_events: false,
    //     url: "https://doyanrebahan.com/staking-education",
    //   },
    // ],
    events: [],
    settings: {
      dots: true,
      focusOnSelect: true,
      infinite: true,
      speed: 100,
      slidesToShow: 1,
      slidesToScroll: 1,
      centerMode: true,
      autoplay: true,
      speed: 2000,
      autoplaySpeed: 500000,
      arrows: false,
      responsive: [
        {
          breakpoint: 4010,
          settings: {
            centerPadding: "1478px",
          },
        },
        {
          breakpoint: 3970,
          settings: {
            centerPadding: "1468px",
          },
        },
        {
          breakpoint: 3950,
          settings: {
            centerPadding: "1458px",
          },
        },
        {
          breakpoint: 3930,
          settings: {
            centerPadding: "1448px",
          },
        },
        {
          breakpoint: 3910,
          settings: {
            centerPadding: "1438px",
          },
        },
        {
          breakpoint: 3890,
          settings: {
            centerPadding: "1428px",
          },
        },
        {
          breakpoint: 3870,
          settings: {
            centerPadding: "1418px",
          },
        },
        {
          breakpoint: 3850,
          settings: {
            centerPadding: "1408px",
          },
        },
        {
          breakpoint: 3830,
          settings: {
            centerPadding: "1398px",
          },
        },
        {
          breakpoint: 3810,
          settings: {
            centerPadding: "1388px",
          },
        },
        {
          breakpoint: 3790,
          settings: {
            centerPadding: "1378px",
          },
        },
        {
          breakpoint: 3770,
          settings: {
            centerPadding: "1368px",
          },
        },
        {
          breakpoint: 3750,
          settings: {
            centerPadding: "1358px",
          },
        },
        {
          breakpoint: 3730,
          settings: {
            centerPadding: "1348px",
          },
        },
        {
          breakpoint: 3710,
          settings: {
            centerPadding: "1338px",
          },
        },
        {
          breakpoint: 3690,
          settings: {
            centerPadding: "1328px",
          },
        },
        {
          breakpoint: 3670,
          settings: {
            centerPadding: "1318px",
          },
        },
        {
          breakpoint: 3650,
          settings: {
            centerPadding: "1308px",
          },
        },
        {
          breakpoint: 3630,
          settings: {
            centerPadding: "1298px",
          },
        },
        {
          breakpoint: 3610,
          settings: {
            centerPadding: "1288px",
          },
        },
        {
          breakpoint: 3590,
          settings: {
            centerPadding: "1278px",
          },
        },
        {
          breakpoint: 3570,
          settings: {
            centerPadding: "1268px",
          },
        },
        {
          breakpoint: 3550,
          settings: {
            centerPadding: "1258px",
          },
        },
        {
          breakpoint: 3530,
          settings: {
            centerPadding: "1248px",
          },
        },
        {
          breakpoint: 3510,
          settings: {
            centerPadding: "1238px",
          },
        },
        {
          breakpoint: 3490,
          settings: {
            centerPadding: "1228px",
          },
        },
        {
          breakpoint: 3470,
          settings: {
            centerPadding: "1218px",
          },
        },
        {
          breakpoint: 3450,
          settings: {
            centerPadding: "1208px",
          },
        },
        {
          breakpoint: 3430,
          settings: {
            centerPadding: "1198px",
          },
        },
        {
          breakpoint: 3410,
          settings: {
            centerPadding: "1188px",
          },
        },
        {
          breakpoint: 3390,
          settings: {
            centerPadding: "1178px",
          },
        },
        {
          breakpoint: 3370,
          settings: {
            centerPadding: "1168px",
          },
        },
        {
          breakpoint: 3350,
          settings: {
            centerPadding: "1158px",
          },
        },
        {
          breakpoint: 3330,
          settings: {
            centerPadding: "1148px",
          },
        },
        {
          breakpoint: 3310,
          settings: {
            centerPadding: "1138px",
          },
        },
        {
          breakpoint: 3290,
          settings: {
            centerPadding: "1128px",
          },
        },
        {
          breakpoint: 3270,
          settings: {
            centerPadding: "1118px",
          },
        },
        {
          breakpoint: 3250,
          settings: {
            centerPadding: "1108px",
          },
        },
        {
          breakpoint: 3230,
          settings: {
            centerPadding: "1098px",
          },
        },
        {
          breakpoint: 3210,
          settings: {
            centerPadding: "1088px",
          },
        },
        {
          breakpoint: 3190,
          settings: {
            centerPadding: "1078px",
          },
        },
        {
          breakpoint: 3170,
          settings: {
            centerPadding: "1068px",
          },
        },
        {
          breakpoint: 3150,
          settings: {
            centerPadding: "1058px",
          },
        },
        {
          breakpoint: 3130,
          settings: {
            centerPadding: "1048px",
          },
        },
        {
          breakpoint: 3110,
          settings: {
            centerPadding: "1038px",
          },
        },
        {
          breakpoint: 3090,
          settings: {
            centerPadding: "1028px",
          },
        },
        {
          breakpoint: 3070,
          settings: {
            centerPadding: "1022px",
          },
        },
        {
          breakpoint: 3056,
          settings: {
            centerPadding: "1010px",
          },
        },
        {
          breakpoint: 3050,
          settings: {
            centerPadding: "1005px",
          },
        },
        {
          breakpoint: 3023,
          settings: {
            centerPadding: "990px",
          },
        },
        {
          breakpoint: 3020,
          settings: {
            centerPadding: "990px",
          },
        },
        {
          breakpoint: 3000,
          settings: {
            centerPadding: "980px",
          },
        },
        {
          breakpoint: 2974,
          settings: {
            centerPadding: "970px",
          },
        },
        {
          breakpoint: 2955,
          settings: {
            centerPadding: "965px",
          },
        },
        {
          breakpoint: 2950,
          settings: {
            centerPadding: "958px",
          },
        },
        {
          breakpoint: 2930,
          settings: {
            centerPadding: "948px",
          },
        },
        {
          breakpoint: 2907,
          settings: {
            centerPadding: "938px",
          },
        },
        {
          breakpoint: 2887,
          settings: {
            centerPadding: "925px",
          },
        },
        {
          breakpoint: 2880,
          settings: {
            centerPadding: "925px",
          },
        },
        {
          breakpoint: 2859,
          settings: {
            centerPadding: "910px",
          },
        },
        {
          breakpoint: 2844,
          settings: {
            centerPadding: "910px",
          },
        },
        {
          breakpoint: 2829,
          settings: {
            centerPadding: "900px",
          },
        },
        {
          breakpoint: 2820,
          settings: {
            centerPadding: "895px",
          },
        },
        {
          breakpoint: 2803,
          settings: {
            centerPadding: "890px",
          },
        },
        {
          breakpoint: 2788,
          settings: {
            centerPadding: "880px",
          },
        },
        {
          breakpoint: 2770,
          settings: {
            centerPadding: "870px",
          },
        },
        {
          breakpoint: 2765,
          settings: {
            centerPadding: "870px",
          },
        },
        {
          breakpoint: 2755,
          settings: {
            centerPadding: "860px",
          },
        },
        {
          breakpoint: 2734,
          settings: {
            centerPadding: "850px",
          },
        },
        {
          breakpoint: 2715,
          settings: {
            centerPadding: "845px",
          },
        },
        {
          breakpoint: 2701,
          settings: {
            centerPadding: "835px",
          },
        },
        {
          breakpoint: 2679,
          settings: {
            centerPadding: "827px",
          },
        },
        {
          breakpoint: 2663,
          settings: {
            centerPadding: "815px",
          },
        },
        {
          breakpoint: 2651,
          settings: {
            centerPadding: "812px",
          },
        },
        {
          breakpoint: 2639,
          settings: {
            centerPadding: "805px",
          },
        },
        {
          breakpoint: 2619,
          settings: {
            centerPadding: "795px",
          },
        },
        {
          breakpoint: 2607,
          settings: {
            centerPadding: "790px",
          },
        },
        {
          breakpoint: 2586,
          settings: {
            centerPadding: "780px",
          },
        },
        {
          breakpoint: 2580,
          settings: {
            centerPadding: "775px",
          },
        },
        {
          breakpoint: 2559,
          settings: {
            centerPadding: "765px",
          },
        },
        {
          breakpoint: 2544,
          settings: {
            centerPadding: "760px",
          },
        },
        {
          breakpoint: 2535,
          settings: {
            centerPadding: "753px",
          },
        },
        {
          breakpoint: 2517,
          settings: {
            centerPadding: "740px",
          },
        },
        {
          breakpoint: 2514,
          settings: {
            centerPadding: "740px",
          },
        },
        {
          breakpoint: 2508,
          settings: {
            centerPadding: "740px",
          },
        },
        {
          breakpoint: 2489,
          settings: {
            centerPadding: "730px",
          },
        },
        {
          breakpoint: 2469,
          settings: {
            centerPadding: "720px",
          },
        },
        {
          breakpoint: 2454,
          settings: {
            centerPadding: "715px",
          },
        },
        {
          breakpoint: 2439,
          settings: {
            centerPadding: "708px",
          },
        },
        {
          breakpoint: 2425,
          settings: {
            centerPadding: "698px",
          },
        },
        {
          breakpoint: 2412,
          settings: {
            centerPadding: "690px",
          },
        },
        {
          breakpoint: 2393,
          settings: {
            centerPadding: "683px",
          },
        },
        {
          breakpoint: 2388,
          settings: {
            centerPadding: "680px",
          },
        },
        {
          breakpoint: 2385,
          settings: {
            centerPadding: "680px",
          },
        },
        {
          breakpoint: 2369,
          settings: {
            centerPadding: "670px",
          },
        },
        {
          breakpoint: 2361,
          settings: {
            centerPadding: "665px",
          },
        },
        {
          breakpoint: 2341,
          settings: {
            centerPadding: "655px",
          },
        },
        {
          breakpoint: 2328,
          settings: {
            centerPadding: "650px",
          },
        },
        {
          breakpoint: 2320,
          settings: {
            centerPadding: "645px",
          },
        },
        {
          breakpoint: 2317,
          settings: {
            centerPadding: "645px",
          },
        },
        {
          breakpoint: 2303,
          settings: {
            centerPadding: "635px",
          },
        },
        {
          breakpoint: 2292,
          settings: {
            centerPadding: "630px",
          },
        },
        {
          breakpoint: 2257,
          settings: {
            centerPadding: "615px",
          },
        },
        {
          breakpoint: 2252,
          settings: {
            centerPadding: "612px",
          },
        },
        {
          breakpoint: 2276,
          settings: {
            centerPadding: "622px",
          },
        },
        {
          breakpoint: 2242,
          settings: {
            centerPadding: "608px",
          },
        },
        {
          breakpoint: 2227,
          settings: {
            centerPadding: "600px",
          },
        },
        {
          breakpoint: 2217,
          settings: {
            centerPadding: "594px",
          },
        },
        {
          breakpoint: 2213,
          settings: {
            centerPadding: "594px",
          },
        },
        {
          breakpoint: 2202,
          settings: {
            centerPadding: "585px",
          },
        },
        {
          breakpoint: 2183,
          settings: {
            centerPadding: "580px",
          },
        },
        {
          breakpoint: 2175,
          settings: {
            centerPadding: "572px",
          },
        },
        {
          breakpoint: 2172,
          settings: {
            centerPadding: "572px",
          },
        },
        {
          breakpoint: 2160,
          settings: {
            centerPadding: "568px",
          },
        },
        {
          breakpoint: 2143,
          settings: {
            centerPadding: "555px",
          },
        },
        {
          breakpoint: 2142,
          settings: {
            centerPadding: "555px",
          },
        },
        {
          breakpoint: 2137,
          settings: {
            centerPadding: "555px",
          },
        },
        {
          breakpoint: 2135,
          settings: {
            centerPadding: "555px",
          },
        },
        {
          breakpoint: 2129,
          settings: {
            centerPadding: "550px",
          },
        },
        {
          breakpoint: 2126,
          settings: {
            centerPadding: "546px",
          },
        },
        {
          breakpoint: 2111,
          settings: {
            centerPadding: "543px",
          },
        },
        {
          breakpoint: 2091,
          settings: {
            centerPadding: "535px",
          },
        },
        {
          breakpoint: 2095,
          settings: {
            centerPadding: "532px",
          },
        },
        {
          breakpoint: 2086,
          settings: {
            centerPadding: "530px",
          },
        },
        {
          breakpoint: 2071,
          settings: {
            centerPadding: "522px",
          },
        },
        {
          breakpoint: 2063,
          settings: {
            centerPadding: "520px",
          },
        },
        {
          breakpoint: 2051,
          settings: {
            centerPadding: "510px",
          },
        },
        {
          breakpoint: 2043,
          settings: {
            centerPadding: "510px",
          },
        },
        {
          breakpoint: 2027,
          settings: {
            centerPadding: "500px",
          },
        },
        {
          breakpoint: 2025,
          settings: {
            centerPadding: "500px",
          },
        },
        {
          breakpoint: 2013,
          settings: {
            centerPadding: "490px",
          },
        },
        {
          breakpoint: 2001,
          settings: {
            centerPadding: "485px",
          },
        },
        {
          breakpoint: 1998,
          settings: {
            centerPadding: "485px",
          },
        },
        {
          breakpoint: 1988,
          settings: {
            centerPadding: "480px",
          },
        },
        {
          breakpoint: 1973,
          settings: {
            centerPadding: "470px",
          },
        },
        {
          breakpoint: 1966,
          settings: {
            centerPadding: "468px",
          },
        },
        {
          breakpoint: 1959,
          settings: {
            centerPadding: "468px",
          },
        },
        {
          breakpoint: 1947,
          settings: {
            centerPadding: "460px",
          },
        },
        {
          breakpoint: 1945,
          settings: {
            centerPadding: "460px",
          },
        },
        {
          breakpoint: 1934,
          settings: {
            centerPadding: "455px",
          },
        },
        {
          breakpoint: 1928,
          settings: {
            centerPadding: "445px",
          },
        },
        {
          breakpoint: 1920,
          settings: {
            centerPadding: "445px",
          },
        },
        {
          breakpoint: 1900,
          settings: {
            centerPadding: "435px",
          },
        },
        {
          breakpoint: 1893,
          settings: {
            centerPadding: "435px",
          },
        },
        {
          breakpoint: 1891,
          settings: {
            centerPadding: "435px",
          },
        },
        {
          breakpoint: 1889,
          settings: {
            centerPadding: "430px",
          },
        },
        {
          breakpoint: 1876,
          settings: {
            centerPadding: "425px",
          },
        },
        {
          breakpoint: 1865,
          settings: {
            centerPadding: "420px",
          },
        },
        {
          breakpoint: 1859,
          settings: {
            centerPadding: "415px",
          },
        },
        {
          breakpoint: 1839,
          settings: {
            centerPadding: "405px",
          },
        },
        {
          breakpoint: 1830,
          settings: {
            centerPadding: "400px",
          },
        },
        {
          breakpoint: 1819,
          settings: {
            centerPadding: "392px",
          },
        },
        {
          breakpoint: 1812,
          settings: {
            centerPadding: "392px",
          },
        },
        {
          breakpoint: 1800,
          settings: {
            centerPadding: "388px",
          },
        },
        {
          breakpoint: 1783,
          settings: {
            centerPadding: "375px",
          },
        },
        {
          breakpoint: 1776,
          settings: {
            centerPadding: "370px",
          },
        },
        {
          breakpoint: 1754,
          settings: {
            centerPadding: "365px",
          },
        },
        {
          breakpoint: 1751,
          settings: {
            centerPadding: "360px",
          },
        },
        {
          breakpoint: 1736,
          settings: {
            centerPadding: "355px",
          },
        },
        {
          breakpoint: 1725,
          settings: {
            centerPadding: "345px",
          },
        },
        {
          breakpoint: 1720,
          settings: {
            centerPadding: "345px",
          },
        },
        {
          breakpoint: 1710,
          settings: {
            centerPadding: "340px",
          },
        },
        {
          breakpoint: 1699,
          settings: {
            centerPadding: "335px",
          },
        },
        {
          breakpoint: 1686,
          settings: {
            centerPadding: "328px",
          },
        },
        {
          breakpoint: 1668,
          settings: {
            centerPadding: "315px",
          },
        },
        {
          breakpoint: 1666,
          settings: {
            centerPadding: "315px",
          },
        },
        {
          breakpoint: 1641,
          settings: {
            centerPadding: "305px",
          },
        },
        {
          breakpoint: 1631,
          settings: {
            centerPadding: "300px",
          },
        },
        {
          breakpoint: 1613,
          settings: {
            centerPadding: "292px",
          },
        },
        {
          breakpoint: 1600,
          settings: {
            centerPadding: "288px",
          },
        },
        {
          breakpoint: 1583,
          settings: {
            centerPadding: "278px",
          },
        },
        {
          breakpoint: 1577,
          settings: {
            centerPadding: "270px",
          },
        },
        {
          breakpoint: 1561,
          settings: {
            centerPadding: "265px",
          },
        },
        {
          breakpoint: 1545,
          settings: {
            centerPadding: "258px",
          },
        },
        {
          breakpoint: 1537,
          settings: {
            centerPadding: "255px",
          },
        },
        {
          breakpoint: 1523,
          settings: {
            centerPadding: "250px",
          },
        },
        {
          breakpoint: 1513,
          settings: {
            centerPadding: "245px",
          },
        },
        {
          breakpoint: 1500,
          settings: {
            centerPadding: "235px",
          },
        },
        {
          breakpoint: 1487,
          settings: {
            centerPadding: "225px",
          },
        },
        {
          breakpoint: 1484,
          settings: {
            centerPadding: "225px",
          },
        },
        {
          breakpoint: 1473,
          settings: {
            centerPadding: "220px",
          },
        },
        {
          breakpoint: 1463,
          settings: {
            centerPadding: "220px",
          },
        },
        {
          breakpoint: 1452,
          settings: {
            centerPadding: "210px",
          },
        },
        {
          breakpoint: 1444,
          settings: {
            centerPadding: "210px",
          },
        },
        {
          breakpoint: 1440,
          settings: {
            centerPadding: "205px",
          },
        },
        {
          breakpoint: 1426,
          settings: {
            centerPadding: "200px",
          },
        },
        {
          breakpoint: 1422,
          settings: {
            centerPadding: "190px",
          },
        },
        {
          breakpoint: 1405,
          settings: {
            centerPadding: "190px",
          },
        },
        {
          breakpoint: 1393,
          settings: {
            centerPadding: "185px",
          },
        },
        {
          breakpoint: 1387,
          settings: {
            centerPadding: "175px",
          },
        },
        {
          breakpoint: 1376,
          settings: {
            centerPadding: "175px",
          },
        },
        {
          breakpoint: 1359,
          settings: {
            centerPadding: "165px",
          },
        },
        {
          breakpoint: 1354,
          settings: {
            centerPadding: "158px",
          },
        },
        {
          breakpoint: 1345,
          settings: {
            centerPadding: "158px",
          },
        },
        {
          breakpoint: 1337,
          settings: {
            centerPadding: "155px",
          },
        },
        {
          breakpoint: 1331,
          settings: {
            centerPadding: "142px",
          },
        },
        {
          breakpoint: 1323,
          settings: {
            centerPadding: "142px",
          },
        },
        {
          breakpoint: 1310,
          settings: {
            centerPadding: "142px",
          },
        },
        {
          breakpoint: 1292,
          settings: {
            centerPadding: "125px",
          },
        },
        {
          breakpoint: 1287,
          settings: {
            centerPadding: "125px",
          },
        },
        {
          breakpoint: 1280,
          settings: {
            centerPadding: "125px",
          },
        },
        {
          breakpoint: 1266,
          settings: {
            centerPadding: "120px",
          },
        },
        {
          breakpoint: 1256,
          settings: {
            centerPadding: "115px",
          },
        },
        {
          breakpoint: 1253,
          settings: {
            centerPadding: "110px",
          },
        },
        {
          breakpoint: 1237,
          settings: {
            centerPadding: "102px",
          },
        },
        {
          breakpoint: 1235,
          settings: {
            centerPadding: "105px",
          },
        },
        {
          breakpoint: 1233,
          settings: {
            centerPadding: "105px",
          },
        },
        {
          breakpoint: 1223,
          settings: {
            centerPadding: "100px",
          },
        },
        {
          breakpoint: 1220,
          settings: {
            centerPadding: "90px",
          },
        },
        {
          breakpoint: 1209,
          settings: {
            centerPadding: "90px",
          },
        },
        {
          breakpoint: 1193,
          settings: {
            centerPadding: "85px",
          },
        },
        {
          breakpoint: 1187,
          settings: {
            centerPadding: "80px",
          },
        },
        {
          breakpoint: 1179,
          settings: {
            centerPadding: "77px",
          },
        },
        {
          breakpoint: 1177,
          settings: {
            centerPadding: "75px",
          },
        },
        {
          breakpoint: 1169,
          settings: {
            centerPadding: "70px",
          },
        },
        {
          breakpoint: 1164,
          settings: {
            centerPadding: "68px",
          },
        },
        {
          breakpoint: 1153,
          settings: {
            centerPadding: "64px",
          },
        },
        {
          breakpoint: 1147,
          settings: {
            centerPadding: "60px",
          },
        },
        {
          breakpoint: 1145,
          settings: {
            centerPadding: "60px",
          },
        },
        {
          breakpoint: 1139,
          settings: {
            centerPadding: "55px",
          },
        },
        {
          breakpoint: 1135,
          settings: {
            centerPadding: "45px",
          },
        },
        {
          breakpoint: 1119,
          settings: {
            centerPadding: "45px",
          },
        },
        {
          breakpoint: 1114,
          settings: {
            centerPadding: "45px",
          },
        },
        {
          breakpoint: 1109,
          settings: {
            centerPadding: "40px",
          },
        },
        {
          breakpoint: 1102,
          settings: {
            centerPadding: "30px",
          },
        },
        {
          breakpoint: 1079,
          settings: {
            centerPadding: "15px",
          },
        },
        {
          breakpoint: 1069,
          settings: {
            centerPadding: "15px",
          },
        },
        {
          breakpoint: 1063,
          settings: {
            centerPadding: "15px",
          },
        },
        {
          breakpoint: 1054,
          settings: {
            centerPadding: "10px",
          },
        },
        {
          breakpoint: 1039,
          settings: {
            centerPadding: "5px",
          },
        },
        {
          breakpoint: 1036,
          settings: {
            centerPadding: "5px",
          },
        },
        {
          breakpoint: 1034,
          settings: {
            centerPadding: "5px",
          },
        },
        {
          breakpoint: 1032,
          settings: {
            centerPadding: "5px",
          },
        },
        {
          breakpoint: 1030,
          settings: {
            centerPadding: "3px",
          },
        },
        {
          breakpoint: 1029,
          settings: {
            centerPadding: "2px",
          },
        },
        {
          breakpoint: 1026,
          settings: {
            centerPadding: "0px",
          },
        },

        {
          breakpoint: 1024,
          settings: {
            centerPadding: "40px",
          },
        },
        {
          breakpoint: 960,
          settings: {
            centerPadding: "10px",
          },
        },
        {
          breakpoint: 800,
          settings: {
            centerPadding: "12px",
          },
        },
      ],
    },
  }),
  // async beforeMount() {
  //   this.$store.commit("set", true);
  //   try {
  //     const responseNews = await this.$axios.get(
  //       "/commerce/event/upcoming_events"
  //     );
  //     // this.events = responseNews.data.results;
  //     console.log("events", responseNews.data.results);
  //   } catch (error) {
  //     console.log("error", error);
  //   }
  //   this.$store.commit("set", false);
  // },
  created() {
    this.loadBanner();
  },
};
</script>

<style>
.slick-initialized {
  margin-top: -400px;
  height: 400px;
}

.slick-list {
  padding: 0px 0px !important;
  margin-left: -80px !important;
}

.slick-dots {
  display: flex !important;
  width: 1180px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  position: static !important;
  margin-bottom: 20px !important;
  margin-top: 20px !important;
}

.slick-dots li {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 10px !important;
}

.slick-dots li button::before {
  color: #ffffff !important;
  content: unset !important;
}

.slick-dots li button {
  background: #ffffff !important;
  border-radius: 12px !important;
  opacity: 0.5 !important;
  width: 10px !important;
  height: 10px !important;
}

.slick-dots .slick-active {
  width: 20px !important;
  height: 10px !important;
  background: #ffffff !important;
  border-radius: 12px !important;
  opacity: 1 !important;
  transition: 300ms !important;
}

@media only screen and (max-width: 4010px) {
  .slick-list {
    padding: 0px 1375px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3990px) {
  .slick-list {
    padding: 0px 1365px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3970px) {
  .slick-list {
    padding: 0px 1355px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3930px) {
  .slick-list {
    padding: 0px 1345px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3910px) {
  .slick-list {
    padding: 0px 1335px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3890px) {
  .slick-list {
    padding: 0px 1325px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3870px) {
  .slick-list {
    padding: 0px 1315px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3850px) {
  .slick-list {
    padding: 0px 1305px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3830px) {
  .slick-list {
    padding: 0px 1295px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3810px) {
  .slick-list {
    padding: 0px 1285px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3790px) {
  .slick-list {
    padding: 0px 1275px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3750px) {
  .slick-list {
    padding: 0px 1265px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3730px) {
  .slick-list {
    padding: 0px 1255px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3710px) {
  .slick-list {
    padding: 0px 1245px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3690px) {
  .slick-list {
    padding: 0px 1235px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3670px) {
  .slick-list {
    padding: 0px 1225px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3650px) {
  .slick-list {
    padding: 0px 1215px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3630px) {
  .slick-list {
    padding: 0px 1205px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3610px) {
  .slick-list {
    padding: 0px 1195px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3590px) {
  .slick-list {
    padding: 0px 1185px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3570px) {
  .slick-list {
    padding: 0px 1175px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3550px) {
  .slick-list {
    padding: 0px 1165px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3530px) {
  .slick-list {
    padding: 0px 1155px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3510px) {
  .slick-list {
    padding: 0px 1145px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3490px) {
  .slick-list {
    padding: 0px 1135px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3470px) {
  .slick-list {
    padding: 0px 1125px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3450px) {
  .slick-list {
    padding: 0px 1115px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3430px) {
  .slick-list {
    padding: 0px 1105px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3410px) {
  .slick-list {
    padding: 0px 1095px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3390px) {
  .slick-list {
    padding: 0px 1085px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3370px) {
  .slick-list {
    padding: 0px 1075px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3350px) {
  .slick-list {
    padding: 0px 1065px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3330px) {
  .slick-list {
    padding: 0px 1055px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3310px) {
  .slick-list {
    padding: 0px 1045px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3290px) {
  .slick-list {
    padding: 0px 1035px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3270px) {
  .slick-list {
    padding: 0px 1025px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3250px) {
  .slick-list {
    padding: 0px 1015px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3230px) {
  .slick-list {
    padding: 0px 1005px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3210px) {
  .slick-list {
    padding: 0px 995px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3190px) {
  .slick-list {
    padding: 0px 985px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3170px) {
  .slick-list {
    padding: 0px 975px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3150px) {
  .slick-list {
    padding: 0px 965px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3130px) {
  .slick-list {
    padding: 0px 955px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3110px) {
  .slick-list {
    padding: 0px 945px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3090px) {
  .slick-list {
    padding: 0px 935px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3070px) {
  .slick-list {
    padding: 0px 930px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3056px) {
  .slick-list {
    padding: 0px 920px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3050px) {
  .slick-list {
    padding: 0px 915px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3023px) {
  .slick-list {
    padding: 0px 900px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3020px) {
  .slick-list {
    padding: 0px 900px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 3000px) {
  .slick-list {
    padding: 0px 890px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2974px) {
  .slick-list {
    padding: 0px 878px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2955px) {
  .slick-list {
    padding: 0px 871px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2950px) {
  .slick-list {
    padding: 0px 870px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2930px) {
  .slick-list {
    padding: 0px 855px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2907px) {
  .slick-list {
    padding: 0px 845px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2887px) {
  .slick-list {
    padding: 0px 835px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2880px) {
  .slick-list {
    padding: 0px 830px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2859px) {
  .slick-list {
    padding: 0px 820px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2844px) {
  .slick-list {
    padding: 0px 815px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2829px) {
  .slick-list {
    padding: 0px 805px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2820px) {
  .slick-list {
    padding: 0px 805px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2803px) {
  .slick-list {
    padding: 0px 792px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2788px) {
  .slick-list {
    padding: 0px 782px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2770px) {
  .slick-list {
    padding: 0px 780px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2765px) {
  .slick-list {
    padding: 0px 772px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2755px) {
  .slick-list {
    padding: 0px 772px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2734px) {
  .slick-list {
    padding: 0px 755px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2715px) {
  .slick-list {
    padding: 0px 752px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2701px) {
  .slick-list {
    padding: 0px 740px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2679px) {
  .slick-list {
    padding: 0px 732px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2663px) {
  .slick-list {
    padding: 0px 722px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2651px) {
  .slick-list {
    padding: 0px 716px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2639px) {
  .slick-list {
    padding: 0px 710px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2619px) {
  .slick-list {
    padding: 0px 699px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2607px) {
  .slick-list {
    padding: 0px 690px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2586px) {
  .slick-list {
    padding: 0px 685px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2580px) {
  .slick-list {
    padding: 0px 680px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2559px) {
  .slick-list {
    padding: 0px 670px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2544px) {
  .slick-list {
    padding: 0px 665px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2535px) {
  .slick-list {
    padding: 0px 660px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2517px) {
  .slick-list {
    padding: 0px 649px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2514px) {
  .slick-list {
    padding: 0px 645px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2508px) {
  .slick-list {
    padding: 0px 645px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2489px) {
  .slick-list {
    padding: 0px 635px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2469px) {
  .slick-list {
    padding: 0px 625px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2454px) {
  .slick-list {
    padding: 0px 620px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2439px) {
  .slick-list {
    padding: 0px 610px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2425px) {
  .slick-list {
    padding: 0px 605px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2412px) {
  .slick-list {
    padding: 0px 600px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2393px) {
  .slick-list {
    padding: 0px 590px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2388px) {
  .slick-list {
    padding: 0px 585px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2385px) {
  .slick-list {
    padding: 0px 585px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2369px) {
  .slick-list {
    padding: 0px 576px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2361px) {
  .slick-list {
    padding: 0px 572px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2341px) {
  .slick-list {
    padding: 0px 560px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2328px) {
  .slick-list {
    padding: 0px 555px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2320px) {
  .slick-list {
    padding: 0px 555px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2317px) {
  .slick-list {
    padding: 0px 555px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2303px) {
  .slick-list {
    padding: 0px 540px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2292px) {
  .slick-list {
    padding: 0px 540px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2276px) {
  .slick-list {
    padding: 0px 532px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2257px) {
  .slick-list {
    padding: 0px 520px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2252px) {
  .slick-list {
    padding: 0px 515px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2242px) {
  .slick-list {
    padding: 0px 515px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2227px) {
  .slick-list {
    padding: 0px 505px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2217px) {
  .slick-list {
    padding: 0px 500px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2213px) {
  .slick-list {
    padding: 0px 495px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2202px) {
  .slick-list {
    padding: 0px 495px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2183px) {
  .slick-list {
    padding: 0px 480px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2175px) {
  .slick-list {
    padding: 0px 480px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2172px) {
  .slick-list {
    padding: 0px 480px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2160px) {
  .slick-list {
    padding: 0px 470px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2135px) {
  .slick-list {
    padding: 0px 457px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2129px) {
  .slick-list {
    padding: 0px 457px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2126px) {
  .slick-list {
    padding: 0px 466px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2119px) {
  .slick-list {
    padding: 0px 448px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2111px) {
  .slick-list {
    padding: 0px 448px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2095px) {
  .slick-list {
    padding: 0px 438px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2091px) {
  .slick-list {
    padding: 0px 438px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2086px) {
  .slick-list {
    padding: 0px 438px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2071px) {
  .slick-list {
    padding: 0px 427px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2063px) {
  .slick-list {
    padding: 0px 427px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2051px) {
  .slick-list {
    padding: 0px 418px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2043px) {
  .slick-list {
    padding: 0px 412px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2025px) {
  .slick-list {
    padding: 0px 410px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2013px) {
  .slick-list {
    padding: 0px 398px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 2001px) {
  .slick-list {
    padding: 0px 390px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1998px) {
  .slick-list {
    padding: 0px 390px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1991px) {
  .slick-list {
    padding: 0px 390px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1973px) {
  .slick-list {
    padding: 0px 380px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1957px) {
  .slick-list {
    padding: 0px 370px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1947px) {
  .slick-list {
    padding: 0px 360px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1945px) {
  .slick-list {
    padding: 0px 360px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1934px) {
  .slick-list {
    padding: 0px 360px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1920px) {
  .slick-list {
    padding: 0px 350px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1893px) {
  .slick-list {
    padding: 0px 335px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1891px) {
  .slick-list {
    padding: 0px 335px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1889px) {
  .slick-list {
    padding: 0px 335px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1876px) {
  .slick-list {
    padding: 0px 335px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1865px) {
  .slick-list {
    padding: 0px 335px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1859px) {
  .slick-list {
    padding: 0px 320px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1839px) {
  .slick-list {
    padding: 0px 310px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1830px) {
  .slick-list {
    padding: 0px 305px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1800px) {
  .slick-list {
    padding: 0px 290px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1776px) {
  .slick-list {
    padding: 0px 282px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1754px) {
  .slick-list {
    padding: 0px 272px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1751px) {
  .slick-list {
    padding: 0px 272px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1736px) {
  .slick-list {
    padding: 0px 260px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1725px) {
  .slick-list {
    padding: 0px 250px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1720px) {
  .slick-list {
    padding: 0px 250px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1699px) {
  .slick-list {
    padding: 0px 245px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1686px) {
  .slick-list {
    padding: 0px 232px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1668px) {
  .slick-list {
    padding: 0px 223px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1666px) {
  .slick-list {
    padding: 0px 223px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1641px) {
  .slick-list {
    padding: 0px 210px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1621px) {
  .slick-list {
    padding: 0px 200px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1613px) {
  .slick-list {
    padding: 0px 200px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1600px) {
  .slick-list {
    padding: 0px 190px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1577px) {
  .slick-list {
    padding: 0px 178px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1561px) {
  .slick-list {
    padding: 0px 178px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1545px) {
  .slick-list {
    padding: 0px 162px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1537px) {
  .slick-list {
    padding: 0px 162px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1523px) {
  .slick-list {
    padding: 0px 160px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1513px) {
  .slick-list {
    padding: 0px 145px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1500px) {
  .slick-list {
    padding: 0px 145px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1487px) {
  .slick-list {
    padding: 0px 135px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1484px) {
  .slick-list {
    padding: 0px 135px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1473px) {
  .slick-list {
    padding: 0px 145px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1463px) {
  .slick-list {
    padding: 0px 125px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1452px) {
  .slick-list {
    padding: 0px 116px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1444px) {
  .slick-list {
    padding: 0px 116px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1440px) {
  .slick-list {
    padding: 0px 110px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1405px) {
  .slick-list {
    padding: 0px 100px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1393px) {
  .slick-list {
    padding: 0px 90px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1387px) {
  .slick-list {
    padding: 0px 90px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1376px) {
  .slick-list {
    padding: 0px 80px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1359px) {
  .slick-list {
    padding: 0px 64px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1337px) {
  .slick-list {
    padding: 0px 60px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1328px) {
  .slick-list {
    padding: 0px 60px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1325px) {
  .slick-list {
    padding: 0px 60px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1310px) {
  .slick-list {
    padding: 0px 45px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1280px) {
  .slick-list {
    padding: 0px 40px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1266px) {
  .slick-list {
    padding: 0px 20px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1253px) {
  .slick-list {
    padding: 0px 20px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1235px) {
  .slick-list {
    padding: 0px 15px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1233px) {
  .slick-list {
    padding: 0px 15px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1220px) {
  .slick-list {
    padding: 0px 0px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1190px) {
  .slick-list {
    padding: 0px 0px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1153px) {
  .slick-list {
    padding: 0px 0px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 1029px) {
  .slick-list {
    padding: 0px 0px !important;
    margin-left: unset !important;
  }
}

@media only screen and (max-width: 823px) {
  .slick-dots {
    margin-bottom: unset !important;
    margin-top: 5px !important;
    margin-left: 70px !important;
    justify-content: center !important;
    width: 100% !important;
    height: 10px;
  }

  .slick-initialized {
    margin-top: 70px !important;
    padding-left: 10px;
    height: auto !important;
  }

  .magic-carousel {
    display: none !important;
  }

  .slick-dots li button {
    width: 5px !important;
    height: 5px !important;
  }
}

@media only screen and (max-width: 640px) {
  .slick-dots {
    margin-bottom: unset !important;
    margin-top: 5px !important;
    margin-left: 80px !important;
    justify-content: center !important;
    width: 100% !important;
  }

  .slick-initialized {
    margin-top: unset !important;
    height: unset;
    padding-left: 15px;
  }

  .magic-carousel {
    display: none !important;
  }

  .arrows {
    display: none !important;
  }

  .slick-dots > li > button {
    padding: 4px !important;
  }

  .slick-dots li {
    width: 10px !important;
    height: 10px !important;
  }

  .slick-dots .slick-active {
    width: 18px !important;
    height: 10px !important;
  }
}

.arrows {
  width: 1180px;
  margin-left: auto;
  margin-right: auto;
  display: flex;
  justify-content: flex-end;
  padding-right: 206px;
  margin-top: 20px;
}

.arrows .carousel-prev {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.25);
  z-index: 99;
  padding: 5px;
  border: none;
}

.arrows .carousel-prev:hover {
  cursor: pointer;
}

.arrows .carousel-next {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.25);
  z-index: 99;
  padding: 5px;
  margin-left: 15px;
  border: none;
}

.arrows .carousel-next:hover {
  cursor: pointer;
}

.magic-carousel {
  height: 410px;
  display: grid;
  grid-template-columns: auto 1180px auto;
  align-items: center;
}

.hide-carousel {
  background: #1a202c;
  z-index: 99;
  height: 420px;
}

.container-carousel {
  font-family: "Poppins", sans-serif;
  width: 100vw;
  z-index: 10;
  background: transparent !important;
}

.card-wrapper-banner {
  padding: 0 20px;
}

.card-banner {
  width: 1000px;
  height: 400px;
  border-radius: 20px;
  position: relative;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.card-banner:hover {
  opacity: 0.7;
}

.card-banner .thumbnail {
  width: 1000px;
  height: 400px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.card-banner .thumbnail img {
  width: 1000px;
  height: 400px;
  object-fit: cover;
  object-position: center;
}

@media only screen and (max-width: 1024px) {
  .container-carousel {
    margin: 0;
    margin-top: 90px;
  }
  .card-wrapper-banner {
    padding: 0 25px 0 10px;
  }
  .card-banner {
    width: 83.3333333vw;
    height: calc(83.3333333vw * 0.4);
    border-radius: 16px;
    overflow: hidden;
    background: #27303f;
  }

  .card-banner .thumbnail {
    width: 100%;
    /* height: calc(calc(100vw - 50px) * 0.4646); */
    height: 100%;
  }

  .card-banner .thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .arrows {
    margin-top: -55px !important;
    padding-right: 380px !important;
  }

  .slick-dots {
    margin-left: 0px !important;
  }
}

@media only screen and (max-width: 960px) {
  .arrows {
    margin-top: -40px !important;
    padding-right: 340px !important;
  }

  .card-banner {
    width: 93.3333333vw;
    height: calc(93.3333333vw * 0.4);
    border-radius: 12px;
    overflow: hidden;
    background: #27303f;
  }
}

@media only screen and (max-width: 873px) {
  .arrows {
    margin-top: -60px !important;
    padding-right: 450px !important;
  }
}

@media only screen and (max-width: 823px) {
  .arrows {
    display: none !important;
  }

  .container-carousel {
    margin: 0;
    margin-top: 60px;
  }
  .card-wrapper-banner {
    padding: 0 25px 0 10px;
  }

  .card-banner {
    width: 90.3333333vw;
    height: calc(90.3333333vw * 0.4);
    border-radius: 12px;
    overflow: hidden;
    background: #27303f;
  }

  .card-banner .thumbnail {
    width: 100%;
    /* height: calc(calc(100vw - 50px) * 0.4646); */
    height: 100%;
    border-radius: 12px;
  }

  .card-banner .thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
}

@media only screen and (max-width: 640px) {
  .container-carousel {
    margin: 0;
    margin-top: 80px;
  }
  .card-wrapper-banner {
    padding: 0 0 0 10px;
  }

  .card-banner {
    width: 87.3333333vw;
    height: calc(87.3333333vw * 0.4);
    border-radius: 12px;
    overflow: hidden;
    background: #27303f;
  }

  .card-banner .thumbnail {
    width: 100%;
    /* height: calc(calc(100vw - 50px) * 0.4646); */
    height: 100%;
    border-radius: 12px;
  }

  .card-banner .thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
}
</style>
