<i18n>
{
  "en":{
    "Face Verification": "Face Verification",
    "Photo Guide": "Photo Guide",
    "The whole face is clearly visible towards the camera (no cropping, no flash, no sunglasses, hat, mask/veil)": "The whole face is clearly visible towards the camera (no cropping, no flash, no sunglasses, hat, mask/veil)",
    "Photo must be in color": "Photo must be in color",
    "Wear decent clothes": "Wear decent clothes",
    "Make sure you hold the paper that says": "Make sure you hold the paper that says",
    "Full Name": "Full Name",
    "and": "and",
    "Signature": "Signature",
    "according to the example": "according to the example",
    "Change Photo": "Change Photo",
    "Upload Photo": "Upload Photo",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Nama Lengkap harus diisi": "Full Name is required",
    "Nama Depan harus diisi": "First Name is required",
    "Nama Belakang harus diisi": "Last Name is required",
    "KTP harus diisi": "ID Card is required",
    "Nomor HP harus diisi": "Phone Number is required",
    "Nomor HP tidak valid, cek kembali nomor HP Anda": "Phone Number is unvalid, please check your phone number",
    "Continue": "Continue"
  },
  "id":{
    "Face Verification": "Verifikasi Wajah",
    "Photo Guide": "Panduan Foto Diri",
    "The whole face is clearly visible towards the camera (no cropping, no flash, no sunglasses, hat, mask/veil)": "Seluruh wajah terlihat jelas menghadap kamera (tidak terpotong, tanpa flash, tidak menggunakan kacamata hitam, topi, masker/cadar)",
    "Photo must be in color": "Foto harus berwarna",
    "Wear decent clothes": "Menggunakan pakaian yang sopan",
    "Make sure you hold the paper that says": "Pastikan anda memegang kertas yang bertuliskan",
    "Full Name": "Nama Lengkap",
    "and": "dan",
    "Signature": "Tanda Tangan",
    "according to the example": "sesuai dengan contoh",
    "Change Photo": "Ubah Foto",
    "Upload Photo": "Unggah Photo",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Nama Lengkap harus diisi": "Nama Lengkap harus diisi",
    "Nama Depan harus diisi": "Nama Depan harus diisi",
    "Nama Belakang harus diisi": "Nama Belakang harus diisi",
    "KTP harus diisi": "KTP harus diisi",
    "Nomor HP harus diisi": "Nomor HP harus diisi",
    "Nomor HP tidak valid, cek kembali nomor HP Anda": "Nomor HP tidak valid, cek kembali nomor HP Anda",
    "Continue": "Lanjut"
  }
}
</i18n>

<template>
  <section
    class="card-wrapper"
    :style="isUpload ? 'min-height: 500px' : 'min-height: 800px'"
  >
    <MobileHeader title="Upload ID Photo" :onBack="() => this.$emit('back')" />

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
          {{ $t("Face Verification") }}
        </h1>
      </section>

      <section class="progress-bar">
        <section class="fill-bar" />
        <section class="fill-bar" />
        <section class="fill-bar" />
        <section class="fill-bar" />
      </section>

      <section v-if="!isUpload">
        <section class="img-example">
          <section>
            <img
              src="/illustration/face-verification-example.png"
              alt="Identity Card Verification"
              class="verification-image"
            />
          </section>
        </section>
        <section class="verification-desc-box">
          <h5>{{ $t("Photo Guide") }}</h5>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text">{{
              $t(
                "The whole face is clearly visible towards the camera (no cropping, no flash, no sunglasses, hat, mask/veil)"
              )
            }}</label>
          </section>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text">{{
              $t("Photo must be in color")
            }}</label>
          </section>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text">{{
              $t("Wear decent clothes")
            }}</label>
          </section>
          <section class="verification-desc">
            <img src="/icon/check.png" alt="method" />
            <label class="verification-desc-text"
              >{{ $t("Make sure you hold the paper that says") }}
              <label class="verification-text-highlight">"KUNCICOIN"</label
              ><label>,</label>
              <label class="verification-text-highlight">"Full Name"</label
              ><label>, {{ $t("and") }}</label>
              <label class="verification-text-highlight">"Signature"</label>
              <label>{{ $t("according to the example") }}</label></label
            >
          </section>
        </section>
        <label class="primary-button" for="face">
          {{ $t("Upload Photo") }}
        </label>
        <input
          type="file"
          id="face"
          ref="face"
          accept="image/*"
          style="display: none"
          @change="selectFace"
        />
      </section>

      <section v-if="isUpload">
        <section class="img-example">
          <img
            :src="pathFace"
            draggable="false"
            alt="Face"
            class="verification-image-upload"
          />
        </section>
        <section class="buttons">
          <label class="secondary-button" for="face2">
            {{ $t("Change Photo") }}
          </label>
          <input
            type="file"
            id="face2"
            ref="face"
            accept="image/*"
            style="display: none"
            @change="selectFace"
          />
          <form action="" @submit.prevent="onSubmit">
            <Button
              :title="$t('Continue')"
              :isDisabled="isLoading || isSubmit"
            />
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
  name: "FaceVerificationPage",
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
      isLoading: false,
      // isUpload: this.$auth.$storage.getLocalStorage("face") ? true : false,
      // selectedFace:
      //   this.$auth.$storage.getLocalStorage("face")?.image || undefined,
      // pathFace: this.$auth.$storage.getLocalStorage("face")?.path_face || "",
      isUpload: this.$store.state.verification.face?.image ? true : false,
      selectedFace: this.$store.state.verification.face?.image || undefined,
      pathFace: this.$store.state.verification.face?.path || "",
      isSubmit: false,
    };
  },
  methods: {
    async uploadPhoto() {
      this.isUpload = true;
    },
    async onSubmit() {
      this.isSubmit = true;
      try {
        this.$store.commit("set", true);
        let data = {
          path: this.pathFace,
          image: this.selectedFace,
        };
        this.$store.commit("verification/setFace", data);
        // this.$auth.$storage.setLocalStorage("face", data);

        const dataFull = new FormData();
        dataFull.append(
          "first_name",
          this.$store.state.verification.personal_data?.full_name.split(" ")[0]
        );
        dataFull.append(
          "last_name",
          this.$store.state.verification.personal_data?.full_name
            .substring(
              this.$store.state.verification.personal_data?.full_name.split(
                " "
              )[0].length
            )
            .trim()
        );
        dataFull.append(
          "phone_number",
          this.$store.state.verification.personal_data?.phone_number
        );
        await this.$axios.patch("/user/profile", dataFull);

        if (
          this.$store.state.verification.id_card &&
          this.$store.state.verification.face
        ) {
          const formKycData = new FormData();
          formKycData.append(
            "id_card",
            this.$store.state.verification.personal_data.id_card_number
          );
          formKycData.append(
            "ktp",
            this.$store.state.verification.id_card?.image
          );
          formKycData.append("selfie", this.selectedFace);
          formKycData.append("country", this.$store.state.verification.citizen);

          if (this.$auth.user.status_kyc == "Rejected") {
            await this.$axios.patch("/user/kyc", formKycData);
          } else {
            await this.$axios.post("/user/kyc", formKycData);
          }
        }

        this.$store.commit("verification/resetCitizen");
        this.$store.commit("verification/resetIdCard");
        this.$store.commit("verification/resetPersonalData");
        this.$store.commit("verification/resetFace");

        const response = await this.$axios.get("/user/profile");
        this.$auth.setUser(response.data);

        this.$store.commit("set", false);

        this.$router.replace({
          path: this.localePath("/account-verification/success"),
        });
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        if (error.response) {
          if (error.response.status == 500) {
            this.$toasted
              .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
                className: "toast-error",
              })
              .goAway(5000);
          } else {
            if (error.response.status == 401) {
              this.$toasted
                .show(this.$t("Kredensial otentikasi belum diberikan."), {
                  className: "toast-error",
                })
                .goAway(5000);
            } else if (error.response.status == 400) {
              if (error.response.data["first_name"] != undefined) {
                this.$toasted
                  .show(this.$t("Nama Lengkap harus diisi"), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else if (error.response.data["id_card"] != undefined) {
                this.$toasted
                  .show(this.$t("KTP harus diisi"), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else if (
                error.response.data["phone_number"] ==
                "Ensure this field has no more than 25 characters."
              ) {
                this.$toasted
                  .show(
                    this.$t("Nomor HP tidak valid, cek kembali nomor HP Anda"),
                    {
                      className: "toast-error",
                    }
                  )
                  .goAway(5000);
              } else if (error.response.data["phone_number"] != undefined) {
                this.$toasted
                  .show(this.$t("Nomor HP harus diisi"), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              }
            }
          }
        }
        this.$store.commit("set", false);
      } finally {
        this.isSubmit = false;
      }
    },
    selectFace: function () {
      if (!this.$refs.face.files.length) {
        return;
      }

      if (this.$refs.face.files[0].size > 1024 * 5120) {
        this.$refs.face.value = null;

        return this.$toasted
          .show("Ukuran file terlalu besar, coba dengan file lain.", {
            className: "toast-error",
          })
          .goAway(5000);
      }

      this.selectedFace = this.$refs.face.files[0];
      this.pathFace = URL.createObjectURL(this.selectedFace);
      this.isUpload = true;
    },
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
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
  min-height: 800px;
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
  width: 325px;
  height: 229px;
  margin: 0 10px;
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

.verification-text-highlight {
  color: #04b200;
  font-weight: 600;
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
