<i18n>
{
  "en":{
    "Personal Data Verification": "Personal Data Verification",
    "Full Name (according to ID Card)": "Full Name (according to ID Card)",
    "Your full name": "Your full name",
    "First Name (according to ID Card)": "First Name (according to ID Card)",
    "Your first name": "Your first name",
    "Last Name (according to ID Card)": "Last Name (according to ID Card)",
    "Your last name": "Your last name",
    "KTP/ID Card Number": "KTP/ID Card Number",
    "Your ID Card number": "Your ID Card number",
    "Mobile Number": "Mobile Number",
    "Your mobile number": "Your mobile number",
    "Continue": "Continue"
  },
  "id":{
    "Personal Data Verification": "Verifikasi Data Diri",
    "Full Name (according to ID Card)": "Nama Lengkap (sesuai kartu identitas)",
    "Your full name": "Tuliskan di sini",
    "First Name (according to ID Card)": "Nama Depan (sesuai kartu identitas)",
    "Your first name": "Tuliskan di sini",
    "Last Name (according to ID Card)": "Nama Belakang (sesuai kartu identitas)",
    "Your last name": "Tuliskan di sini",
    "KTP/ID Card Number": "KTP/ID Card Number",
    "Your ID Card number": "Tuliskan di sini",
    "Mobile Number": "Nomor HP",
    "Your mobile number": "Tuliskan di sini",
    "Continue": "Lanjut"
  }
}
</i18n>

<template>
  <section class="card-wrapper">
    <MobileHeader
      :title="$t('Personal Data Verification')"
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
          {{ $t("Personal Data Verification") }}
        </h1>
      </section>

      <section class="progress-bar">
        <section class="fill-bar" />
        <section class="fill-bar" />
        <section class="fill-bar" />
        <section class="bar" />
      </section>

      <section style="margin-bottom: 30px">
        <form @submit.prevent="onLogin">
          <div class="input">
            <label for="fullname">{{
              $t("Full Name (according to ID Card)")
            }}</label>
            <input
              type="text"
              :placeholder="$t('Your full name')"
              id="fullname"
              v-model="full_name"
              required
            />
          </div>
          <div class="input">
            <label for="id_card_number">{{ $t("KTP/ID Card Number") }}</label>
            <input
              type="text"
              :placeholder="$t('Your ID Card number')"
              id="id_card_number"
              :value="id_card_number"
              @input="onChangeIdCard"
              required
            />
          </div>
          <div class="input">
            <label for="phone_number">{{ $t("Mobile Number") }}</label>
            <input
              type="text"
              :placeholder="$t('Your mobile number')"
              id="phone_number"
              :value="phone_number"
              @input="onChangeNomorHp"
              required
            />
          </div>
        </form>
      </section>

      <form action="" @submit.prevent="onSubmit">
        <Button :title="$t('Continue')" :isDisabled="toValidate()" />
      </form>
    </section>
  </section>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";

export default {
  name: "PersonalDataVerificationPage",
  components: {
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
      // first_name:
      //   this.$auth.$storage.getLocalStorage("personalData")?.first_name || "",
      // last_name:
      //   this.$auth.$storage.getLocalStorage("personalData")?.last_name || "",
      // id_card_number:
      //   this.$auth.$storage.getLocalStorage("personalData")?.id_card_number ||
      //   "",
      // phone_number:
      //   this.$auth.$storage.getLocalStorage("personalData")?.phone_number || "",
      full_name: this.$store.state.verification.personal_data?.full_name || "",
      id_card_number:
        this.$store.state.verification.personal_data?.id_card_number || "",
      phone_number:
        this.$store.state.verification.personal_data?.phone_number || "",
    };
  },
  methods: {
    toValidate() {
      if (!(this.full_name && this.id_card_number && this.phone_number)) {
        return true;
      } else if (
        this.$store.state.verification.citizen == "ID" &&
        this.id_card_number.length < 16
      ) {
        return true;
      } else return false;
    },
    onChangeIdCard: function (event) {
      let val = event.target.value;
      if (
        this.$store.state.verification.citizen == "ID" &&
        val.length <= 16 &&
        /^[0-9]\d*$|^$/.test(val)
      )
        this.id_card_number = val;
      else if (
        this.$store.state.verification.citizen != "ID" &&
        val.length <= 30
      )
        this.id_card_number = val;
      else event.target.value = this.id_card_number;
    },
    onChangeNomorHp: function (event) {
      let val = event.target.value;
      // It can only be positive integer or empty, and the rule can be modified according to the requirement.
      if (/^[0-9]\d*$|^$/.test(val) && val.length <= 15) {
        this.phone_number = val;
      } else {
        event.target.value = this.phone_number;
      }
    },
    async onSubmit() {
      let data = {
        full_name: this.full_name,
        id_card_number: this.id_card_number,
        phone_number: this.phone_number,
      };
      this.$store.commit("verification/setPersonalData", data);
      this.$emit("next");
    },
  },
  async beforeMount() {
    this.$store.commit("set", true);
    try {
      const response = await this.$axios.get("/user/profile");
      this.full_name = response.data.last_name
        ? response.data.first_name + " " + response.data.last_name
        : response.data.first_name;
      this.phone_number = response.data.phone_number;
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
  min-height: 600px;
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

.input {
  position: relative;
}

.input input {
  width: 100%;
  height: 48px;
  background: #323d4d;
  border: 1px solid #858585;
  color: #fff;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 15px 16px;
  outline: none;
  margin-top: 8px;
  margin-bottom: 10px;
  font-family: "Poppins", sans-serif;
}

.input label {
  font-weight: 350;
  font-size: 14px;
}

.input input:focus {
  border: 1px solid #fff;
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
