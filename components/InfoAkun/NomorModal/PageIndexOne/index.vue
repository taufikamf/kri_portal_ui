<i18n>
{
  "en": {
    "Verifikasi No. Hp": "Verify Mobile Number",
    "Masukkan kode verifikasi": "Fill in the One Time Password",
    "Belum terima Email verifikasi?": "Not receive the OTP yet?",
    "Kirim Ulang": "Resend OTP"
  },
  "id": {
    "Verifikasi No. Hp": "Verifikasi No. Hp",
    "Masukkan kode verifikasi": "Masukkan kode verifikasi",
    "Belum terima Email verifikasi?": "Belum terima Email verifikasi?",
    "Kirim Ulang": "Kirim Ulang"
  }
}
</i18n>

<template>
  <Fragment>
    <section class="card-title-wrapper">
      <section>
        <nuxt-img
          src="/icon/arrow-left.svg"
          alt="back"
          class="back"
          @click="() => setPageIndex(0)"
        />
      </section>
      <section>
        <h1 class="card-title">{{ $t("Verifikasi No. Hp") }}</h1>
        <h3 class="card-subtitle">{{ $t("Masukkan kode verifikasi") }}</h3>
      </section>
    </section>

    <form action="" @submit.prevent="onSubmit" class="form">
      <section class="input-wrapper">
        <div class="input">
          <input
            type="text"
            id="otp0"
            required
            oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
            maxlength="1"
            ref="otp0"
            v-model="otp[0]"
            @input="(e) => onChange(e.target.value, 0)"
          />
        </div>
        <div class="input">
          <input
            type="text"
            id="otp1"
            required
            oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
            maxlength="1"
            ref="otp1"
            v-model="otp[1]"
            @input="(e) => onChange(e.target.value, 1)"
          />
        </div>
        <div class="input">
          <input
            type="text"
            id="otp2"
            required
            oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
            maxlength="1"
            ref="otp2"
            v-model="otp[2]"
            @input="(e) => onChange(e.target.value, 2)"
          />
        </div>
        <div class="input">
          <input
            type="text"
            id="otp3"
            required
            oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
            maxlength="1"
            ref="otp3"
            v-model="otp[3]"
            @input="(e) => onChange(e.target.value, 3)"
          />
        </div>
      </section>

      <Button title="Verifikasi Nomor" />
    </form>

    <p class="footer-text">
      {{ $t("Belum terima Email verifikasi?") }} <u>{{ $t("Kirim Ulang") }}</u>
    </p>
  </Fragment>
</template>

<script>
import { Fragment } from "vue-fragment";
import Button from "@/components/Button";

export default {
  components: { Fragment, Button },
  data: () => ({
    otp: ["", "", "", ""],
  }),
  props: { setPageIndex: Function, onHide: Function },
  methods: {
    onChange: function (value, index) {
      switch (index) {
        case 0:
          if (value !== "") {
            this.$refs.otp1.focus();
          }
          break;
        case 1:
          if (value !== "") {
            this.$refs.otp2.focus();
          } else {
            this.$refs.otp0.focus();
          }
          break;
        case 2:
          if (value !== "") {
            this.$refs.otp3.focus();
          } else {
            this.$refs.otp1.focus();
          }
          break;
        case 3:
          if (value === "") {
            this.$refs.otp2.focus();
          }
          break;
        default:
          break;
      }
    },
    onSubmit: function (e) {
      const stringOtp = this.$data.otp.reduce((a, b) => a + b);

      this.onHide();
    },
  },
};
</script>

<style scoped>
.card-title-wrapper {
  display: flex;

  gap: 27.8px;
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
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  /* identical to box height, or 36px */

  letter-spacing: 0.03em;
}

.card-subtitle {
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.03em;

  margin-bottom: 40px;
}

.button-submit {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;

  color: #fff;
  text-align: center;

  width: 100%;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;

  /* Inside Auto Layout */

  flex: none;
  order: 3;
  flex-grow: 0;

  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
}

.input-wrapper {
  display: flex;
  gap: 25px;

  width: 340px;
  justify-content: center;

  margin: 0 auto;
}

.footer-text {
  margin-top: 20px;
  color: #fff;
  cursor: pointer;
  text-decoration: none;

  text-align: center;
}

.footer-text u {
  color: #532bdc;
  transition: all 300ms;
}

.footer-text u:hover {
  opacity: 0.7;
}

.input {
  position: relative;
}

.input input {
  width: 48px;
  height: 48px;

  padding: 15px 16px;

  margin-bottom: 20px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;

  border-radius: 8px;

  color: #333333;
  outline: none;
  border: none;
}

.input input:focus {
  box-shadow: 0px 10px 90px rgba(83, 43, 220, 0.9);
  border: 1px solid #532bdc;
}

@media only screen and (max-width: 640px) {
  .input input {
    background: rgba(255, 255, 255, 0.05);
    border: none;
    color: #ffffff;
  }

  .input input:focus {
    background: #1a202c;
    border: 1px solid #532bdc;
    box-sizing: border-box;
    box-shadow: 0px 4px 40px rgba(83, 43, 220, 0.5);
    border-radius: 12px;
  }
}
</style>
