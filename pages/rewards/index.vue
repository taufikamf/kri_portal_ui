<template>
  <div class="container">
    <MobileHeader title="Claim Your Reward" :onBack="() => $router.go(-1)" />
    <Navbar />
    <section class="card-wrapper">
      <section class="card">
        <h1 class="title">Claim Your Reward</h1>

        <img src="/img/rewards-banner.png" alt="Rewards" />

        <p>
          Hi! Welcome to The Community,
          <span style="color: #a692ed">{{ $route.query["email"] }}</span>
        </p>
        <br />

        <p>How do you claim your Hammersonic KUNCI reward?</p>
        <ol>
          <li>Start set up a KunciID account.</li>
          <li>After that, Log in to your KunciID Account.</li>
          <li>Voila! All done.</li>
        </ol>

        <br />
        <p>
          <i>Disclaimer</i>: we retrieve your email from Otaqu, our official
          partner for Hammersonic ticket sales
        </p>

        <button @click="onSetup">Set up Account</button>
      </section>
    </section>
    <Spinner v-if="isLoading" />
    <Spacer />
    <MobileFooter />
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";
import { Fragment } from "vue-fragment";

export default {
  name: "RewardsLandingPage",
  middleware: "auth",
  auth: "guest",
  components: {
    Navbar,
    Spacer,
    Spinner,
    Fragment,
    MobileHeader,
    MobileFooter,
  },
  head() {
    return {
      title: "Rewards | Community",
    };
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  beforeMount() {
    if (!(this.$route.query["token"] && this.$route.query["email"])) {
      this.$router.push(this.localePath("/login"));
    }
  },
  methods: {
    async onSetup() {
      if (this.$route.query["token"] && this.$route.query["email"]) {
        this.$router.push(
          this.localePath({
            path: "/setup-password",
            query: this.$route.query,
          })
        );
      }
    },
  },
};
</script>

<style scoped>
.container {
  background: #1a202c;
  min-height: 100vh;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
}

.card-wrapper {
  flex-grow: 1;
  position: relative;
  overflow-y: hidden;
  min-height: 470px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 90px;
}

.card {
  margin: 40px 0;
  width: 580px;
  padding: 40px;
  border-radius: 20px;
  background-color: #27303f;
  position: relative;
}

.title {
  font-weight: 600;
  font-size: 20px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card ol {
  padding-left: 20px;
  font-weight: 400;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
}

.card button {
  margin-top: 40px;
  width: 100%;
  padding: 12px 0;
  background: linear-gradient(90.83deg, #542cdd -1.26%, #7656e3 99.04%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  transition: 300ms;
  cursor: pointer;
}

.card button:hover {
  opacity: 0.7;
}

.card img {
  width: 100%;
  border-radius: 12px;
  margin: 40px 0;
}

@media only screen and (max-width: 640px) {
  .title {
    display: none;
  }

  .container {
    background: #1a202c;
  }

  .card-wrapper {
    all: unset;
  }

  .card {
    position: unset;
    top: unset;
    left: unset;
    transform: unset;
    box-shadow: unset;
    backdrop-filter: unset;
    padding: unset;
    background: unset;
    border: unset;
    border-radius: unset;
    margin: 0;
    width: 100%;
    padding: 40px 25px;
  }

  .card ol {
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.003em;
    text-shadow: none;
  }

  .card img {
    margin: 0;
    margin-bottom: 20px;
  }

  .card button {
    padding: 10px 16px;
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;
    margin-top: 20px;
  }
}
</style>
