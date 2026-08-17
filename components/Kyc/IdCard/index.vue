<i18n>
{
  "en":{
    "Upload Identity Document": "Upload Identity Document",
    "Identity Document Verification": "Identity Document Verification",
    "Right": "Right",
    "Wrong": "Wrong",
    "National ID Card  Photo Guide": "National ID Card  Photo Guide",
    "Photo of original national identity card": "Photo of original national identity card/passport",
    "Photos look clear and easy to read": "Photos look clear and easy to read",
    "Max file size 5 MB": "Max file size 5 MB",
    "Upload Photo": "Upload Photo",
    "Change Photo": "Change Photo",
    "Continue": "Continue"
  },
  "id":{
    "Upload Identity Document": "Unggah Foto Identitas",
    "Identity Document Verification": "Verifikasi Kartu Identitas",
    "Right": "Benar",
    "Wrong": "Salah",
    "National ID Card  Photo Guide": "Foto Kartu Tanda Penduduk asli",
    "Photo of original national identity card": "Foto Kartu Tanda Penduduk asli",
    "Photos look clear and easy to read": "Foto terlihat jelas dan mudah dibaca",
    "Max file size 5 MB": "Ukuran maksimal file 5 MB",
    "Upload Photo": "Unggah Foto",
    "Change Photo": "Ubah Foto",
    "Continue": "Lanjut"
  }
}
</i18n>

<template>
  <section class="card-wrapper">
    <MobileHeader
      :title="
        isUpload
          ? $t('Identity Document Verification')
          : $t('Upload Identity Document')
      "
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
          {{
            isUpload
              ? $t("Identity Document Verification")
              : $t("Upload Identity Document")
          }}
        </h1>
      </section>

      <section class="progress-bar">
        <section class="fill-bar" />
        <section class="fill-bar" />
        <section class="bar" />
        <section class="bar" />
      </section>

      <section v-if="!isUpload">
        <section class="img-example">
          <section>
            <img
              src="/illustration/id-card-right.png"
              alt="Identity Card Verification"
              class="verification-image"
            />
            <section class="verification-image-icon">
              <img
                src="/icon/radio-green-fill.png"
                class="verification-image"
              />
              <label>{{ $t("Right") }}</label>
            </section>
          </section>
          <section>
            <img
              src="/illustration/id-card-wrong.png"
              alt="Identity Card Verification"
              class="verification-image"
            />
            <section class="verification-image-icon">
              <img src="/icon/wrong-button.png" class="verification-image" />
              <label>{{ $t("Wrong") }}</label>
            </section>
          </section>
        </section>
        <section class="verification-desc-box">
          <h5>{{ $t("National ID Card  Photo Guide") }}</h5>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text">{{
              $t("Photo of original national identity card")
            }}</label>
          </section>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text">{{
              $t("Photos look clear and easy to read")
            }}</label>
          </section>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text">{{
              $t("Max file size 5 MB")
            }}</label>
          </section>
        </section>

        <label class="primary-button" for="id-card">
          {{ $t("Upload Photo") }}
        </label>
        <input
          type="file"
          id="id-card"
          ref="idCard"
          accept="image/*"
          style="display: none"
          @change="selectIdCard"
        />
      </section>

      <section v-if="isUpload">
        <section class="img-example">
          <img
            :src="pathIdCard"
            draggable="false"
            alt="ID Card"
            class="verification-image-upload"
          />
        </section>
        <section class="buttons">
          <label class="secondary-button" for="idCard2">
            {{ $t("Change Photo") }}
          </label>
          <input
            type="file"
            id="idCard2"
            ref="idCard"
            accept="image/*"
            style="display: none"
            @change="selectIdCard"
          />
          <form action="" @submit.prevent="onSubmit">
            <Button :title="$t('Continue')" />
          </form>
        </section>
      </section>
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
  name: "IDCardVerificationPage",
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
      // isUpload: this.$auth.$storage.getLocalStorage("idCard") ? true : false,
      // selectedIdCard:
      //   this.$auth.$storage.getLocalStorage("idCard")?.image || undefined,
      // pathIdCard:
      //   this.$auth.$storage.getLocalStorage("idCard")?.path_id_card || "",
      isUpload: this.$store.state.verification.id_card?.image ? true : false,
      selectedIdCard:
        this.$store.state.verification.id_card?.image || undefined,
      pathIdCard: this.$store.state.verification.id_card?.path || "",
    };
  },
  methods: {
    async uploadPhoto() {
      this.isUpload = true;
    },
    async changePhoto() {
      this.isUpload = false;
    },
    async onSubmit() {
      let data = {
        path: this.pathIdCard,
        image: this.selectedIdCard,
      };
      this.$store.commit("verification/setIdCard", data);
      this.$emit("next");
    },
    selectIdCard: function () {
      if (!this.$refs.idCard.files.length) {
        return;
      }

      if (this.$refs.idCard.files[0].size > 1024 * 5120) {
        this.$refs.idCard.value = null;

        return this.$toasted
          .show("Ukuran file terlalu besar, coba dengan file lain.", {
            className: "toast-error",
          })
          .goAway(5000);
      }

      this.selectedIdCard = this.$refs.idCard.files[0];
      this.pathIdCard = URL.createObjectURL(this.selectedIdCard);
      this.isUpload = true;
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

.img-example {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.img-example label {
  display: flex;
  justify-content: center;
  font-size: 14px;
}

.img-example img {
  width: 162px;
  height: 106px;
  margin: 0 10px;
}

.verification-image-upload {
  max-width: 325px !important;
  max-height: 199px !important;
}

.verification-image-icon {
  display: flex;
  justify-content: center;
  align-items: center;
}

.verification-image-icon img {
  width: 16px;
  height: 16px;
}

.verification-desc-box {
  margin-bottom: 30px;
}

.verification-desc {
  display: flex;
  padding: 10px 0;
  align-items: center;
}

.verification-desc img {
  width: 16px;
  height: 12px;
  margin-right: 10px;
}

.verification-desc-text {
  font-size: 14px;
}

.buttons {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  justify-content: space-between;
}

.buttons button {
  height: 48px;
  border-radius: 8px;
  outline: none;

  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  width: 100%;
}

.primary-button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  width: 100%;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;

  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  height: 48px;
}

.secondary-button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  color: #fff;
  text-align: center;

  width: 100%;
  background: transparent;
  border: 1px solid #fff !important;
  border-radius: 8px;
  cursor: pointer;
  border: none;

  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;

  height: 48px;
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
