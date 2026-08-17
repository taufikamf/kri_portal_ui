<i18n>
{
  "en":{
    "Citizenship": "Citizenship",
    "Nationality": "Nationality",
    "Foreigners (Besides Indonesian Citizen)": "Foreigners (Besides Indonesian Citizen)",
    "Continue": "Continue"
  },
  "id":{
    "Citizenship": "Kewarganegaraan",
    "Nationality": "Nationality",
    "Foreigners (Besides Indonesian Citizen)": "Warga Negara Asing (WNA)",
    "Continue": "Lanjut"
  }
}
</i18n>

<template>
  <section class="card-wrapper">
    <MobileHeader
      :title="$t('Citizenship')"
      :onBack="() => this.$emit('back')"
    />

    <section class="card">
      <section class="card-title-wrapper">
        <section class="back-icon">
          <nuxt-img
            src="/icon/m-arrow-left.svg"
            alt="Back"
            @click="() => this.$emit('back')"
          />
        </section>
        <h1 class="card-title" style="text-align: center">
          {{ $t("Citizenship") }}
        </h1>
      </section>

      <section class="progress-bar">
        <section class="fill-bar" />
        <section class="bar" />
        <section class="bar" />
        <section class="bar" />
      </section>

      <!-- <section class="choice-box">
        <label>Warga Negara Indonesia (WNI)</label>
        <img
          src="/icon/radio-blank.png"
          alt="method"
          class="radio"
          @click="() => (this.citizen = 'ID')"
          v-if="this.citizen === 'WNA'"
        />
        <img
          src="/icon/radio-green-fill.png"
          alt="method"
          class="radio"
          v-if="this.citizen === 'ID'"
        />
      </section>
      <section class="choice-box" style="margin-bottom: 40px">
        <label>{{ $t("Foreigners (Besides Indonesian Citizen)") }}</label
        ><img
          src="/icon/radio-blank.png"
          alt="method"
          class="radio"
          @click="() => (this.citizen = 'WNA')"
          v-if="this.citizen === 'ID'"
        />
        <img
          src="/icon/radio-green-fill.png"
          alt="method"
          class="radio"
          v-if="this.citizen === 'WNA'"
        />
      </section> -->

      <section class="nationality">
        <label>{{ $t("Nationality") }}</label>
        <model-select
          :options="options"
          v-model="citizen"
          placeholder="select item2"
        >
        </model-select>
      </section>

      <form action="" @submit.prevent="onSubmit">
        <Button :title="$t('Continue')" />
      </form>
    </section>
  </section>
</template>

<script>
import { ModelSelect } from "vue-search-select";
import "vue-search-select/dist/VueSearchSelect.css";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";

export default {
  name: "CitizenshipPage",
  components: {
    ModelSelect,
    Navbar,
    Button,
    MobileHeader,
    Spinner,
    MobileFooter,
    Spacer,
  },
  middleware: "auth",
  head() {
    return {
      title: "Account Verification | Community",
    };
  },
  data() {
    return {
      citizen: this.$store.state.verification.citizen || "ID",
      // citizen: this.$auth.$storage.getLocalStorage("citizen") || "ID",
      options: [],
    };
  },
  methods: {
    async onSubmit() {
      this.$store.commit("verification/setCitizen", this.citizen);
      this.$emit("next");
    },
  },
  async beforeMount() {
    this.$store.commit("set", true);
    try {
      const response = await this.$axios.get("/user/countries");
      const countries = [];
      response.data.countries.map((data) => {
        const obj = {};
        obj["text"] = data.name;
        obj["value"] = data.code;
        countries.push(obj);
      });
      this.options = countries;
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
  margin-top: 100px;
  display: flex;
  flex-direction: column-reverse;
  position: relative;
  overflow-y: hidden;
  min-height: 470px;
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 480px;

  background: #27303f;
  backdrop-filter: blur(20.3526px);
  padding: 40px;
  border-radius: 20px;
}

.card-title-wrapper {
  display: flex;
  flex-direction: column;
  gap: 27.8px;
}

.card-img {
  display: flex;
  justify-content: center;
  align-items: center;
}

.back {
  margin-top: 10px;
  cursor: pointer;
  transition: all 300ms;
}

.back:hover {
  opacity: 0.7;
}

.card-title {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  text-align: center;
}

.card-subtitle {
  font-size: 14px;
  font-style: normal;
  font-weight: 350;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-top: 10px;
  margin-bottom: 40px;
  text-align: center;
}

.m-content,
.m-left-icon,
.m-subtitle {
  display: none;
}

.back-icon {
  position: absolute;
}

.back-icon img {
  margin-top: 5px;
}

.progress-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
  justify-content: space-between;
  height: 4px;
  margin: 10px 0 30px 0;
}

.fill-bar {
  width: 100%;
  height: 4px;
  background-color: #04b200;
}

.bar {
  width: 100%;
  height: 4px;
  background-color: #1a202c;
}

.choice-box {
  background-color: #1a202c;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  margin-bottom: 10px;
}

.choice-box img {
  width: 24px;
  height: 24px;
}

.radio {
  margin-left: auto;
}

.nationality {
  margin-bottom: 40px;
}

@media only screen and (max-width: 640px) {
  .container {
    background: #1a202c;
  }

  .card-title-wrapper,
  .card-title-back,
  .label {
    display: none;
  }

  .card-wrapper {
    all: unset;
  }

  .card {
    position: unset;
    top: unset;
    left: unset;
    transform: unset;

    width: 100%;

    background: #1a202c;
    box-shadow: unset;
    backdrop-filter: unset;
    padding: unset;

    /* border  */
    background: unset;
    border: unset;
    border-radius: unset;
    padding: 0 25px;
    margin-top: 20px;
  }

  .card-img {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .card-title {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #fafafa;
  }

  .card-subtitle {
    font-size: 12px;
    line-height: 150%;
    display: flex;
    align-items: center;
    letter-spacing: 0.3px;

    color: #bdbdbd;
    margin-bottom: 25px;
  }

  .m-subtitle {
    display: block;
    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.3px;
    color: #bdbdbd;

    margin-top: 40px;
  }

  .m-left-icon {
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
    left: 16px;
    display: block;
  }
}
</style>
<style>
.ui.search.dropdown > input.search {
  color: #fff !important;
  background: #323d4d !important;
  border: none !important;
  border-radius: 8px !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
  cursor: text;
  top: 0;
  left: 0 !important;
  width: 100%;
  outline: none;
  -webkit-tap-highlight-color: rgba(255, 255, 255, 0);
  padding: inherit;
  position: absolute;
  z-index: 2;
}

.ui.search.dropdown > input:focus.search {
  border: 1px solid #858585 !important;
}

.ui.search.dropdown > input:focus.search {
  border: 1px solid #fff;
}

.ui.search.dropdown > .text {
  color: #fff;
}
.ui.dropdown > .dropdown.icon:before {
  color: #fff;
}
.ui.selection.dropdown .menu {
  background: #323d4d !important;
}
.ui.selection.dropdown .menu > .item {
  color: #fff;
}
.ui.selection.active.dropdown,
.ui.selection.active.dropdown .menu {
  border-color: #fff !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
}

.ui.selection.dropdown:focus {
  border-color: #fff !important;
  -webkit-box-shadow: none;
  box-shadow: none;
}

.ui.selection.dropdown:focus .menu {
  border-color: #fff !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
}

.ui.selection.visible.dropdown > .text:not(.default) {
  font-weight: 400;
  color: rgba(0, 0, 0, 0.8);
}

.ui.selection.active.dropdown:hover,
.ui.selection.active.dropdown:hover .menu {
  border-color: #fff !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
}

.ui.selection.dropdown {
  border: 1px solid #858585 !important;
  border-radius: 8px !important;
  margin-top: 10px;
}
</style>
