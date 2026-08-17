import axios from "axios";

export default {
  generate: {
    routes() {
      return axios
        .get(process.env.API_URL + "/commerce/news/allslugnews")
        .then((newsRes) => {
          const newsRoute = newsRes.data.map((slug) => `/news/detail/${slug}`);

          return axios
            .get(process.env.API_URL + "/commerce/event/allslugevent")
            .then((eventRes) => {
              const eventsRoute = eventRes.data.map(
                (slug) => `/events/detail/${slug}`
              );

              return [...newsRoute, ...eventsRoute];
            });
        });
    },
  },
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: true,
  target: "static",

  publicRuntimeConfig: {
    captchaUrl: process.env.CAPTCHA_URL,
  },

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: "Community | KunciCoin",
    htmlAttrs: {
      lang: "en",
    },
    meta: [
      { charset: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1.0",
      },
      {
        hid: "description",
        name: "description",
        content:
          "Situs Crypto-enthusiast Indonesia persembahan PT. Famindo Kunci Sukses! Saatnya cuan sambil rebahan. Gabung sekarang!",
      },
      { name: "format-detection", content: "telephone=no" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1.0, maximum-scale=1.0",
      },
      {
        name: "facebook-domain-verification",
        content: "3nplmh7mdthdt5jrkyl2t6l69l3lur",
      },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/kuncicoin.ico" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap",
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ["~css/global.css"],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: ["@/modules/sitemapRouteGenerator"],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    "@nuxtjs/axios",
    "@nuxtjs/auth-next",
    "@nuxtjs/toast",
    // "@nuxtjs/robots",
    ["@nuxtjs/sentry"],
    "@nuxt/image",
    "@nuxtjs/i18n",
    "@nuxtjs/sitemap",
  ],

  env: {
    KUNCI_COMMNUNITY_URL: process.env.DOYAN_REBAHAN_URL,
    KUNCI_ID_URL: process.env.KUNCI_ID_URL,
    API_KUNCI_ID_URL: process.env.API_KUNCI_ID_URL,
    KUNCI_NFT_URL: process.env.KUNCI_NFT_FRONTEND,
    KUNCI_STORE: process.env.KUNCI_STORE_FRONTEND,
    KUNCI_STORE_DEV: process.env.KUNCI_STORE_DEV_FRONTEND,
    KUNCI_PLAY: process.env.KUNCI_PLAY_FRONTEND,
    KUNCI_STORE: process.env.KUNCI_STORE_FRONTEND,
    KUNCI_COIN: process.env.KUNCICOIN_FRONTEND,
  },

  i18n: {
    locales: [
      {
        code: "en",
        name: "English",
      },
      {
        code: "id",
        name: "Indonesia",
      },
    ],
    defaultLocale: "en",
    vueI18nLoader: true,
  },

  sentry: {
    dsn: "https://05c7b02f42224d2cb3f92be342ae21ec@o1118554.ingest.sentry.io/6160602", // Enter your project's DSN here
    publishRelease: true,
    sourceMapStyle: "hidden-source-map",
    config: {
      // addtional config
    },
  },

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    baseURL: process.env.API_URL,
  },

  sitemap: {
    path: "/sitemap.xml",
    hostname: process.env.WEB_URL,
  },

  // router: {
  //   middleware: ["auth"],
  // },

  auth: {
    strategies: {
      local: {
        token: {
          property: "token",
          global: true,
          // required: true,
          type: "KRI",
        },
        user: {
          property: false,
          autoFetch: false,
        },
        endpoints: {
          login: { url: "/user/login", method: "post" },
          logout: false,
          user: { url: "/user/profile", method: "get" },
        },
      },
    },
    redirect: {
      home: "/",
      login: "/login",
      logout: false,
    },
    plugins: ["@/plugins/auth-lang.js"],
  },

  toast: {
    position: "top-center",
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    extend(config, ctx) {
      config.performance.maxAssetSize = 700 * 1024;
    },
  },

  // prettier-ignore
  loadingIndicator: {
    name: "three-bounce",
    color: "#3F40D9",
    background: "#1A202C"
  },

  // robots: {
  //   UserAgent: "*",
  //   Disallow: "/",
  // },
};
