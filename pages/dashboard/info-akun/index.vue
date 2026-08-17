<i18n>
{
  "en": {
    "Info Akun": "Account Info",
    "Nama Lengkap": "Name",
    "Ubah": "Change",
    "Upload foto": "Upload photo",
    "No. Hp": "Mobile Number",
    "Nomor KTP": "ID Number",
    "Foto KTP": "ID Card Photo",
    "Foto Selfie+KTP": "Selfie with ID Card",
    "File JPG/PNG maks. 5MB": "File JPG/PNG max 5MB",
    "Simpan": "Save",
    "Ukuran file terlalu besar, coba dengan file lain.": "File size is too big! Try use another file.",
    "Mohon maaf ada permasalahan di server kami.": "Sorry for inconvenience due to the server issue.",
    "Kredensial otentikasi belum diberikan.": "Authentication credentials were not provided.",
    "Nomor hp dan Nama lengkap harus diisi.": "Please make sure to enter your Mobile Number and Fullname.",
    "Nomor hp harus diisi.": "Please make sure to enter Mobile Number.",
    "Nama lengkap harus diisi.": "Please make sure to enter Full name",
    "Silahkan isi nomor KTP terlebih dahulu.": "Please make sure to enter your ID Number.",
    "Silahkan masukkan foto KTP terlebih dahulu.": "Please make sure to put your Photo of your ID card.",
    "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu.": "Please make sure to put your Selfie with ID card."
  },
  "id": {
    "Info Akun": "Info Akun",
    "Nama Lengkap": "Nama Lengkap",
    "Ubah": "Ubah",
    "Upload foto": "Upload foto",
    "No. Hp": "No. Hp",
    "Nomor KTP": "Nomor KTP",
    "Foto KTP": "Foto KTP",
    "Foto Selfie+KTP": "Foto Selfie+KTP",
    "File JPG/PNG maks. 5MB": "File JPG/PNG maks. 5MB",
    "Simpan": "Simpan",
    "Ukuran file terlalu besar, coba dengan file lain.": "Ukuran file terlalu besar, coba dengan file lain.",
    "Mohon maaf ada permasalahan di server kami.": "Mohon maaf ada permasalahan di server kami.",
    "Kredensial otentikasi belum diberikan.": "Kredensial otentikasi belum diberikan.",
    "Nomor hp dan Nama lengkap harus diisi.": "Nomor hp dan Nama lengkap harus diisi.",
    "Nomor hp harus diisi.": "Nomor hp harus diisi.",
    "Nama lengkap harus diisi.": "Nama lengkap harus diisi.",
    "Silahkan isi nomor KTP terlebih dahulu.": "Silahkan isi nomor KTP terlebih dahulu.",
    "Silahkan masukkan foto KTP terlebih dahulu.": "Silahkan masukkan foto KTP terlebih dahulu.",
    "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu.": "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu."
  }
}
</i18n>

<template>
  <div class="container-main-info-akun">
    <Navbar />
    <ListingBanner />
    <section class="container-info-akun">
      <Sidebar />

      <section class="info-akun-content">
        <h1>{{ $t("Info Akun") }}</h1>
        <span class="divider" />
        <!-- <section
          class="suspend"
          v-if="this.$auth.user.status_kyc === 'Rejected'"
        >
          <p>Akun gagal diverifikasi, mohon lakukan verifikasi ulang</p>
        </section>
        <section
          class="wait-confirm"
          v-if="this.$auth.user.status_kyc === 'In Process'"
        >
          <p>Akun sedang dalam verifikasi admin.</p>
        </section> -->

        <section class="detail-section">
          <section class="avatar" v-if="!pathAvatar">
            <img
              :src="$auth.user.avatar || '/img/avatar-default.png'"
              draggable="false"
              alt="Avatar"
            />
            <label for="profile">{{ $t("Upload foto") }}</label>
          </section>
          <section class="preview-avatar" v-if="pathAvatar">
            <img :src="pathAvatar" draggable="false" alt="Avatar" />
            <label for="profile">{{ $t("Upload foto") }}</label>
          </section>

          <input
            type="file"
            id="profile"
            ref="avatarProfile"
            accept="image/*"
            style="display: none"
            @change="selectAvatar"
          />

          <section class="data-section">
            <section class="data-wrapper">
              <p class="data-title">{{ $t("Nama Lengkap") }}</p>
              <p class="data-value" v-if="akun.namaLengkap">
                {{ akun.namaLengkap }}
              </p>
              <p
                class="data-value-link"
                @click="namaModalShow = true"
                v-if="!this.$auth.user.status_kyc"
              >
                {{ $t("Ubah") }}
              </p>
            </section>
            <section class="data-wrapper">
              <p class="data-title">Username</p>
              <p class="data-value">{{ akun.username }}</p>
            </section>
            <section class="data-wrapper">
              <p class="data-title">Email</p>
              <p class="data-value">{{ akun.email }}</p>
            </section>
            <section class="data-wrapper">
              <p class="data-title">{{ $t("Nomor Hp") }}</p>
              <p class="data-value" v-if="akun.nomorHp">{{ akun.nomorHp }}</p>
              <p class="data-value-link" @click="nomorHpModalShow = true">
                {{ $t("Ubah") }}
              </p>
            </section>
            <span class="divider" />
            <section class="data-wrapper">
              <p class="data-title">Password</p>
              <p>&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</p>
              <p class="data-value-link" @click="onChangePassword">
                {{ $t("Ubah") }}
              </p>
            </section>
            <span
              class="divider"
              v-if="this.$auth.user.status_kyc != 'Verified'"
            />
            <!-- <section
              class="data-wrapper"
              v-if="this.$auth.user.status_kyc != 'Verified'"
            >
              <p class="data-title">{{ $t("Nomor KTP") }}</p>
              <p class="data-value" v-if="akun.nomorKtp">{{ akun.nomorKtp }}</p>
              <p
                class="data-value-link"
                @click="nomorKtpModalShow = true"
                v-if="!this.$auth.user.status_kyc"
              >
                {{ $t("Ubah") }}
              </p>
            </section>

            <section
              class="data-wrapper"
              v-if="this.$auth.user.status_kyc != 'Verified'"
            >
              <section class="data-title-wrapper">
                <p class="data-title">{{ $t("Foto KTP") }}</p>
              </section>
              <section class="upload-section">
                <div class="data-ktp" v-if="pathKtp">
                  <img
                    class="foto-preview"
                    :src="pathKtp"
                    alt="Uploaded KTP"
                    draggable="false"
                    :style="
                      this.$auth.user.status_kyc == 'In Process' &&
                      'opacity: 0.5'
                    "
                  />
                  <img
                    class="foto-preview-clock"
                    src="/icon/clockInfo.svg"
                    alt="clock KTP"
                    draggable="false"
                    v-if="this.$auth.user.status_kyc == 'In Process'"
                  />
                  <p v-if="this.$auth.user.status_kyc == 'In Process'">
                    Menunggu Verifikasi Admin
                  </p>
                </div>
                <div class="upload-wrapper" v-else>
                  <label for="foto-ktp" class="label-upload">
                    <img src="/icon/dashboard/camera.svg" alt="Upload KTP" />
                    <p>{{ $t("File JPG/PNG maks. 5MB") }}</p>
                  </label>
                </div>
                <div
                  class="ubah-wrapper"
                  v-show="!$auth.user.status_kyc && selectedKtp"
                >
                  <p>{{ selectedKtp && selectedKtp.name }}</p>
                  <label class="label-ubah" for="foto-ktp">{{
                    $t("Ubah")
                  }}</label>
                </div>
              </section>
            </section>

            <section
              class="data-wrapper"
              v-if="this.$auth.user.status_kyc != 'Verified'"
            >
              <section class="data-title-wrapper">
                <p class="data-title">{{ $t("Foto Selfie+KTP") }}</p>
              </section>
              <section class="upload-section">
                <div class="data-ktp" v-if="pathSelfieKtp">
                  <img
                    class="foto-preview"
                    :src="pathSelfieKtp"
                    alt="Uploaded KTP"
                    draggable="false"
                    :style="
                      this.$auth.user.status_kyc == 'In Process' &&
                      'opacity: 0.5'
                    "
                  />
                  <img
                    class="foto-preview-clock"
                    src="/icon/clockInfo.svg"
                    alt="clock KTP"
                    draggable="false"
                    v-if="this.$auth.user.status_kyc == 'In Process'"
                  />
                  <p v-if="this.$auth.user.status_kyc == 'In Process'">
                    Menunggu Verifikasi Admin
                  </p>
                </div>
                <div class="upload-wrapper" v-else>
                  <label for="foto-selfie-ktp" class="label-upload">
                    <img
                      src="/icon/dashboard/camera.svg"
                      alt="Upload Selfie KTP"
                    />
                    <p>{{ $t("File JPG/PNG maks. 5MB") }}</p>
                  </label>
                </div>
                <div
                  class="ubah-wrapper"
                  v-show="!$auth.user.status_kyc && selectedSelfieKtp"
                >
                  <p>{{ selectedSelfieKtp && selectedSelfieKtp.name }}</p>
                  <label
                    class="label-ubah"
                    for="foto-selfie-ktp"
                    v-show="!$auth.user.status_kyc && selectedSelfieKtp"
                    >{{ $t("Ubah") }}</label
                  >
                </div>
              </section>
            </section> -->
          </section>
        </section>
        <section class="button-wrapper">
          <button
            class="button-save"
            @click="onSimpan"
            :disabled="
              stringify(akun) === stringify(initialAkun) && !isActiveButton
            "
          >
            {{ $t("Simpan") }}
          </button>
        </section>
      </section>

      <section class="m-content">
        <MobileHeader
          title="Info Akun"
          :onBack="() => $router.push({ path: localePath('/dashboard') })"
        />

        <!-- <section
          class="suspend"
          v-if="this.$auth.user.status_kyc === 'Rejected'"
        >
          <img src="/icon/failure.svg" alt="suspend" />
          <p>Akun gagal diverifikasi, mohon lakukan verifikasi ulang</p>
        </section>
        <section
          class="wait-confirm"
          v-if="this.$auth.user.status_kyc === 'In Process'"
        >
          <img src="/icon/info-confirm.svg" alt="wait-confirm" />
          <p>Akun sedang dalam verifikasi admin.</p>
        </section> -->

        <label class="profile" for="profile" v-if="!pathAvatar">
          <img
            :src="$auth.user.avatar || '/img/avatar-default.png'"
            draggable="false"
            alt="Profile"
            class="m-profile-img"
          />
          <img
            src="/icon/dashboard/camera-sm.svg"
            alt="Upload Profile"
            class="upload-icon"
          />
        </label>
        <label class="profile-preview" for="profile" v-if="pathAvatar">
          <img
            :src="pathAvatar"
            draggable="false"
            class="m-profile-img"
            alt="Avatar"
          />
          <img
            src="/icon/dashboard/camera-sm.svg"
            alt="Upload Profile"
            class="upload-icon"
          />
        </label>
        <form class="m-form" @submit.prevent="onSimpan">
          <section class="m-input">
            <img
              :src="`/icon/dashboard/nama-lengkap-input${
                this.$auth.user.status_kyc ? '-gray' : ''
              }.svg`"
              alt="Nama Lengkap"
              class="input-icon"
            />
            <label for="nama-lengkap">{{ $t("Nama Lengkap") }}</label>
            <input
              type="text"
              id="nama-lengkap"
              v-model="akun.namaLengkap"
              placeholder="isi nama sesuai KTP"
              :readonly="this.$auth.user.status_kyc"
              required
            />
          </section>

          <section class="m-input">
            <img
              src="/icon/dashboard/username-input-gray.svg"
              alt="username"
              class="input-icon"
            />
            <label for="username">Username</label>
            <input type="text" id="username" v-model="akun.username" readonly />
          </section>

          <section class="m-input">
            <img
              src="/icon/dashboard/email-input-gray.svg"
              alt="email"
              class="input-icon"
            />
            <label for="email">Email</label>
            <input type="email" id="email" v-model="akun.email" readonly />
          </section>

          <!-- <section class="m-input-pass">
            <section class="m-input-left">
              <img
                src="/icon/dashboard/password-input.svg"
                alt="password"
                class="input-icon"
              />
              <label for="password">Password</label>
            </section>
            <div class="m-input-pass-field">
              <input
                type="password"
                class="m-input-pass-type"
                id="password"
                value="••••••••"
                disabled
              />
              <p class="m-input-pass-btn" @click="onChangePassword">Ubah</p>
            </div>
          </section> -->

          <section class="m-input">
            <img
              src="/icon/dashboard/nomor-hp-input.svg"
              alt="Nomor HP"
              class="input-icon"
            />
            <label for="nomor-hp">{{ $t("No. Hp") }}</label>
            <input
              type="text"
              id="nomor-hp"
              :value="akun.nomorHp"
              @input="onChangeNomorHp"
              placeholder="Isi no hp"
              required
            />
          </section>

          <!-- <span class="divider" /> -->

          <!-- <section
            class="m-input"
            v-if="this.$auth.user.status_kyc != 'Verified'"
          >
            <img
              :src="`/icon/dashboard/nomor-ktp-input${
                this.$auth.user.status_kyc ? '-gray' : ''
              }.svg`"
              alt="Nomor KTP"
              class="input-icon"
            />
            <label for="nomor-ktp">{{ $t("Nomor KTP") }}</label>
            <input
              type="text"
              id="nomor-ktp"
              v-model="akun.nomorKtp"
              placeholder="16 digit nomor KTP"
              :readonly="this.$auth.user.status_kyc"
              disabled
            />
          </section>

          <section
            class="m-input"
            v-if="this.$auth.user.status_kyc != 'Verified'"
          >
            <label>Foto ID Card(KTP)</label>
            <section class="foto-preview-sec">
              <img
                class="foto-preview"
                :src="pathKtp"
                alt="Uploaded KTP"
                draggable="false"
                v-if="pathKtp"
                :style="
                  this.$auth.user.status_kyc == 'In Process' && 'opacity: 0.5'
                "
              />
              <label for="foto-ktp" class="label-upload" v-else>
                <img src="/icon/dashboard/camera.svg" alt="Upload KTP" />
                <p>{{ "File JPG/PNG maks. 5MB" }}</p>
              </label>
              <img
                class="foto-preview-clock"
                src="/icon/clockInfo.svg"
                alt="clock KTP"
                draggable="false"
                v-if="this.$auth.user.status_kyc == 'In Process'"
              />
            </section>

            <p v-if="this.$auth.user.status_kyc == 'In Process'">
              Menunggu Verifikasi Admin
            </p>

            <input
              type="file"
              id="foto-ktp"
              ref="fotoKtp"
              accept="image/*"
              style="display: none"
              @change="selectKtp"
            />

            <div
              class="ubah-wrapper"
              v-show="!$auth.user.status_kyc && selectedKtp"
            >
              <p>{{ selectedKtp && selectedKtp.name }}</p>
              <label class="label-ubah" for="foto-ktp">{{ $t("Ubah") }}</label>
            </div>
          </section>

          <section
            class="m-input"
            v-if="this.$auth.user.status_kyc != 'Verified'"
          >
            <label>Foto Selfie dengan ID Card</label>

            <section class="foto-preview-sec">
              <img
                class="foto-preview"
                :src="pathSelfieKtp"
                alt="Uploaded Selfie KTP"
                draggable="false"
                v-if="pathSelfieKtp"
                :style="
                  this.$auth.user.status_kyc == 'In Process' && 'opacity: 0.5'
                "
              />
              <label for="foto-selfie-ktp" class="label-upload" v-else>
                <img src="/icon/dashboard/camera.svg" alt="Upload KTP" />
                <p>{{ $t("File JPG/PNG maks. 5MB") }}</p>
              </label>

              <img
                class="foto-preview-clock"
                src="/icon/clockInfo.svg"
                alt="clock KTP"
                draggable="false"
                v-if="this.$auth.user.status_kyc == 'In Process'"
              />
            </section>
            <p v-if="this.$auth.user.status_kyc == 'In Process'">
              Menunggu Verifikasi Admin
            </p>

            <input
              type="file"
              id="foto-selfie-ktp"
              ref="fotoSelfieKtp"
              accept="image/*"
              style="display: none"
              @change="selectSelfieKtp"
            />

            <div
              class="ubah-wrapper"
              v-show="!$auth.user.status_kyc && selectedSelfieKtp"
            >
              <p>{{ selectedSelfieKtp && selectedSelfieKtp.name }}</p>
              <label class="label-ubah" for="foto-selfie-ktp">{{
                $t("Ubah")
              }}</label>
            </div>
          </section> -->

          <Button
            title="Simpan"
            :isDisabled="
              stringify(akun) === stringify(initialAkun) && !isActiveButton
            "
          />
        </form>
      </section>
    </section>
    <NomorModal
      :isShow="nomorHpModalShow"
      :onHide="onHideNomorHpModalShow"
      :akun="akun"
      :onChangeNomorHp="onChangeNomorHp"
    />
    <UploadSuccessModal
      :isShow="successModalShow"
      :onHide="onHideSuccessModalShow"
    />
    <NamaLengkapModal
      :isShow="namaModalShow"
      :onHide="onHideNamaModalShow"
      :akun="akun"
    />
    <NomorKtpModal
      :isShow="nomorKtpModalShow"
      :onHide="onHideNomorKtpModalShow"
      :akun="akun"
      :onChangeNomorKtp="onChangeNomorKtp"
    />
    <Spinner v-if="isLoading" />
  </div>
</template>

<script>
import Button from "@/components/Button";
import Navbar from "@/components/Navbar";
import Spinner from "@/components/Spinner";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";
import NomorModal from "@/components/InfoAkun/NomorModal";
import NomorKtpModal from "@/components/InfoAkun/NomorKtpModal";
import NamaLengkapModal from "@/components/InfoAkun/NamaLengkapModal";
import UploadSuccessModal from "@/components/InfoAkun/UploadSuccessModal";
import PopupWalletCard from "@/components/InfoAkun/PopupWalletCard";
import ListingBanner from "@/components/Dashboard/ListingBanner";
// import ClaimModal from "@/components/Rewards/ClaimModal";

import { Slider, SliderItem } from "vue-easy-slider";

export default {
  name: "InfoAkunPage",
  head() {
    return {
      title: "Account Info | Community",
    };
  },
  middleware: "auth",
  components: {
    Navbar,
    Button,
    Spinner,
    Sidebar,
    NomorModal,
    MobileHeader,
    NomorKtpModal,
    NamaLengkapModal,
    UploadSuccessModal,
    PopupWalletCard,
    ListingBanner,
    Slider,
    SliderItem,
    // ClaimModal,
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", false);
  },
  data: function () {
    return {
      initialAkun: {
        namaLengkap: (this.$auth.user.first_name
          ? this.$auth.user.first_name + " " + this.$auth.user.last_name
          : ""
        ).trim(),
        email: this.$auth.user.email,
        username: this.$auth.user.username,
        nomorHp: this.$auth.user.phone_number ?? "",
        nomorKtp: "",
      },
      akun: {
        namaLengkap: (this.$auth.user.first_name
          ? this.$auth.user.first_name + " " + this.$auth.user.last_name
          : ""
        ).trim(),
        email: this.$auth.user.email,
        username: this.$auth.user.username,
        nomorHp: this.$auth.user.phone_number ?? "",
        nomorKtp: "",
      },

      selectedKtp: undefined,
      pathKtp: "",
      selectedSelfieKtp: undefined,
      pathSelfieKtp: "",
      selectedAvatar: undefined,
      pathAvatar: "",

      nomorHpModalShow: false,
      successModalShow: false,
      namaModalShow: false,
      nomorKtpModalShow: false,

      isActiveButton: false,
    };
  },
  methods: {
    stringify: function (json) {
      return JSON.stringify(json);
    },
    selectAvatar: function () {
      if (this.$refs.avatarProfile.files[0].size > 1024 * 5120) {
        this.$refs.avatarProfile.value = null;

        return this.$toasted
          .show(this.$t("Ukuran file terlalu besar, coba dengan file lain."), {
            className: "toast-error",
          })
          .goAway(5000);
      }

      this.selectedAvatar = this.$refs.avatarProfile.files[0];
      this.pathAvatar = URL.createObjectURL(this.selectedAvatar);
      this.isActiveButton = true;
    },
    selectKtp: function () {
      if (!this.$refs.fotoKtp.files.length) {
        return;
      }

      if (this.$refs.fotoKtp.files[0].size > 1024 * 5120) {
        this.$refs.fotoKtp.value = null;

        return this.$toasted
          .show(this.$t("Ukuran file terlalu besar, coba dengan file lain."), {
            className: "toast-error",
          })
          .goAway(5000);
      }

      this.selectedKtp = this.$refs.fotoKtp.files[0];
      this.pathKtp = URL.createObjectURL(this.selectedKtp);
      this.isActiveButton = true;
    },
    selectSelfieKtp: function () {
      if (!this.$refs.fotoSelfieKtp.files.length) {
        return;
      }

      if (this.$refs.fotoSelfieKtp.files[0].size > 1024 * 5120) {
        this.$refs.fotoSelfieKtp.value = null;

        return this.$toasted
          .show(this.$t("Ukuran file terlalu besar, coba dengan file lain."), {
            className: "toast-error",
          })
          .goAway(5000);
      }

      this.selectedSelfieKtp = this.$refs.fotoSelfieKtp.files[0];
      this.pathSelfieKtp = URL.createObjectURL(this.selectedSelfieKtp);
      this.isActiveButton = true;
    },
    onHideNomorHpModalShow: function () {
      this.nomorHpModalShow = false;
    },
    onHideSuccessModalShow: function () {
      this.successModalShow = false;
    },
    onHideNamaModalShow: function () {
      this.namaModalShow = false;
    },
    onHideNomorKtpModalShow: function () {
      this.nomorKtpModalShow = false;
    },
    onChangeNomorHp: function (event) {
      let val = event.target.value;
      // It can only be positive integer or empty, and the rule can be modified according to the requirement.
      if (/^[0-9]\d*$|^$/.test(val)) {
        this.akun.nomorHp = val;
      } else {
        event.target.value = this.akun.nomorHp;
      }
    },
    onChangeNomorKtp: function (event) {
      let val = event.target.value;
      // It can only be positive integer or empty, and the rule can be modified according to the requirement.
      if (/^[0-9]\d*$|^$/.test(val)) {
        this.akun.nomorKtp = val;
      } else {
        event.target.value = this.akun.nomorKtp;
      }
    },
    async onChangePassword() {
      try {
        this.$store.commit("set", true);
        await this.$axios.post("/user/forgot-password", {
          email: this.$auth.user.email,
        });
        this.$store.commit("set", false);
        this.$router.push(this.localePath({ path: "/change-password/otp" }));
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        this.$store.commit("set", false);
        this.$toasted
          .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
            className: "toast-error",
          })
          .goAway(5000);
      }
    },

    async onSimpan() {
      if (!this.akun.namaLengkap) {
        this.$toasted
          .show(this.$t("Nama lengkap harus diisi."), {
            className: "toast-error",
          })
          .goAway(5000);
        return;
      }
      if (!this.akun.nomorHp) {
        this.$toasted
          .show(this.$t("Nomor hp harus diisi."), {
            className: "toast-error",
          })
          .goAway(5000);
        return;
      }
      // if (this.akun.nomorKtp || this.selectedKtp || this.selectedSelfieKtp) {
      //   if (!this.akun.nomorKtp) {
      //     this.$toasted
      //       .show("Silahkan isi nomor KTP terlebih dahulu", {
      //         className: "toast-error",
      //       })
      //       .goAway(5000);
      //     return;
      //   }
      //   if (!this.selectedKtp && !this.pathKtp) {
      //     this.$toasted
      //       .show("Silahkan masukkan foto KTP terlebih dahulu", {
      //         className: "toast-error",
      //       })
      //       .goAway(5000);
      //     return;
      //   }
      //   if (!this.selectedSelfieKtp && !this.pathSelfieKtp) {
      //     this.$toasted
      //       .show(
      //         "Silahkan masukkan foto KTP dan foto selfie + KTP terlebih dahulu",
      //         {
      //           className: "toast-error",
      //         }
      //       )
      //       .goAway(5000);
      //     return;
      //   }
      // }

      try {
        this.$store.commit("set", true);

        const dataFull = new FormData();
        if (this.selectedAvatar) {
          dataFull.append("avatar", this.selectedAvatar);
        }
        dataFull.append("first_name", this.akun.namaLengkap.split(" ")[0]);
        dataFull.append(
          "last_name",
          this.akun.namaLengkap
            .substring(this.akun.namaLengkap.split(" ")[0].length)
            .trim()
        );
        dataFull.append("phone_number", this.akun.nomorHp);
        await this.$axios.patch("/user/profile", dataFull);

        // if (this.selectedKtp && this.selectedSelfieKtp) {
        //   const formKycData = new FormData();
        //   formKycData.append("id_card", this.akun.nomorKtp);
        //   formKycData.append("ktp", this.selectedKtp);
        //   formKycData.append("selfie", this.selectedSelfieKtp);
        //   formKycData.append("country", "ID");

        //   await this.$axios.post("/user/kyc", formKycData);
        // }

        const response = await this.$axios.get("/user/profile");
        this.$auth.setUser(response.data);

        this.initialAkun = {
          ...this.initialAkun,
          namaLengkap: (response.data.first_name
            ? response.data.first_name + " " + response.data.last_name
            : ""
          ).trim(),
          email: response.data.email,
          username: response.data.username,
          nomorHp: response.data.phone_number ?? "",
          // nomorKtp: this.akun.nomorKtp,
        };
        this.isActiveButton = false;

        this.$store.commit("set", false);

        this.$toasted
          .show(this.$t("Perubahan data berhasil disimpan"), {
            className: "toast-success",
          })
          .goAway(5000);
        // this.successModalShow = true;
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
              if (
                error.response.data["phone_number"] != undefined &&
                error.response.data["first_name"] != undefined
              ) {
                this.$toasted
                  .show(this.$t("Nomor hp dan Nama lengkap harus diisi."), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else if (error.response.data["phone_number"] != undefined) {
                this.$toasted
                  .show(this.$t("Nomor hp harus diisi."), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              } else {
                this.$toasted
                  .show(this.$t("Nama lengkap harus diisi"), {
                    className: "toast-error",
                  })
                  .goAway(5000);
              }
            }
          }
        }
        this.$store.commit("set", false);
      }
    },
  },
  beforeMount() {
    this.$store.commit("set", true);

    const getKycData = async () => {
      try {
        const response = await this.$axios.get("/user/kyc");
        this.akun.nomorKtp = response.data.id_card;
        this.initialAkun.nomorKtp = response.data.id_card;

        this.pathKtp = response.data.ktp;
        this.pathSelfieKtp = response.data.selfie;
        // console.log("path KTP", this.pathKtp);
      } catch (error) {
        this.$sentry.captureException(new Error(error));
        if (error.response.status === 404) {
        } else {
          this.$toasted
            .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
              className: "toast-error",
            })
            .goAway(5000);
        }
      }
    };

    this.$auth.$storage.setLocalStorage("forgot_password", {
      email: this.$auth.user.email,
    });

    getKycData();

    this.$store.commit("set", false);
  },
};
</script>

<style scoped>
.container-main-info-akun {
  background: #1a202c;
  min-height: 100vh;
  margin: 0 auto;
  color: #fff;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow: hidden;
}

.container-info-akun {
  font-family: "Poppins", sans-serif;
  width: 1180px;
  margin-bottom: 40px !important;
  margin: 0 auto;
  overflow-x: hidden;
  display: flex;
  gap: 40px;
}

.info-akun-content {
  flex-grow: 1;
  background: #27303f;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-akun-content h1 {
  font-weight: 550;
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.detail-section {
  display: flex;
  gap: 40px;
}

.avatar img {
  width: 120px;
  height: 120px;
  border-radius: 20px;
  object-fit: cover;
  object-position: center;
}

.avatar label {
  display: block;
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #947ce9;

  margin-top: 5px;
  cursor: pointer;
}
.preview-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 20px;
  object-fit: cover;
  object-position: center;
}

.preview-avatar label {
  display: block;
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  color: #947ce9;

  margin-top: 5px;
  cursor: pointer;
}

.data-section {
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.data-wrapper {
  display: flex;
  align-items: center;
  gap: 40px;
}

.data-title {
  width: 120px;
  height: 12px;
  font-size: 14px;
  line-height: 100%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}

.data-value,
.data-value-link {
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.data-value-link {
  color: #947ce9;
  cursor: pointer;
}

.data-value-link:hover,
.avatar label:hover {
  opacity: 0.7;
}

.upload-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.ubah-wrapper p {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.label-ubah {
  font-weight: 500;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #947ce9;

  cursor: pointer;
}

.label-ubah:hover {
  opacity: 0.7;
}

.label-upload {
  width: 120px;
  height: 80px;
  border: 1px dashed white;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.label-upload p {
  font-size: 8px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.foto-preview {
  width: 120px;
  height: 80px;
  border-radius: 10px;
  object-fit: cover;
  object-position: center;
}

.foto-preview-clock {
  width: 24px;
  height: 24px;
  position: relative;
  top: 31px;
  left: -71px;
}

.data-ktp {
  display: flex;
  flex-direction: row;
}

.data-ktp p {
  font-weight: 500;
  font-size: 10px;
  color: #a692ed;
  padding-top: 34px;
}

.label-upload:hover {
  opacity: 0.7;
}

.button-wrapper {
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 0 20px 20px 0;

  flex-grow: 1;
}

.data-title-wrapper {
  height: 100%;
}

.m-content,
.upload-section input {
  display: none;
}

.wait-confirm {
  background: url("@/static/icon/dashboard/blue-info.png");
  background-color: #d6e1f9;
  color: #2a56bd;
}
.suspend {
  background: url("@/static/icon/dashboard/red-info.png");
  background-color: #ffe4e4;
  color: #940800;
}

.wait-confirm,
.suspend {
  height: 32px;
  width: 100%;
  background-repeat: no-repeat;
  background-position: left;
  display: flex;
  align-items: center;
  border-radius: 5px;
}

.wait-confirm p,
.suspend p {
  font-size: 10px;
  line-height: 160%;
  padding-left: 10px;
}

@media only screen and (max-width: 640px) {
  .container-main-info-akun {
    background: #1a202c;
    min-height: 100vh;
    margin: 0;
    gap: 0;
  }

  .container-info-akun {
    width: 100vw;
    margin: 0;
    gap: 0;
  }

  .info-akun-content,
  .profile input {
    display: none;
  }

  .m-content {
    width: 100vw;
    min-height: 100vh;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .m-header {
    position: relative;
    height: calc(100vw * 0.424);
  }

  .navigation {
    display: flex;
    position: absolute;
    left: 25px;
    top: 25px;
    z-index: 99;
    width: calc(100vw - 50px);
    align-items: center;
    justify-content: space-between;
  }

  .navigation span {
    width: 40px;
    height: 40px;
  }

  .header-img,
  .header-bg {
    width: 100vw;
    height: calc(100vw * 0.424);
    display: block;
    position: absolute;
  }

  .profile {
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 95px;
    margin: 0 auto;

    position: relative;
  }

  .profile .m-profile-img {
    width: 95px;
    height: 95px;
    object-fit: cover;
    object-position: center;

    border-radius: 50%;

    margin: 30px auto;
  }

  .profile .upload-icon {
    width: 28px;
    height: 28px;
    object-position: center;
    object-fit: cover;
    position: absolute;
    right: 0;
    bottom: 30px;
  }

  .profile-preview {
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 95px;
    margin: 0 auto;

    position: relative;
  }

  .profile-preview .m-profile-img {
    width: 95px;
    height: 95px;
    object-fit: cover;
    object-position: center;

    border-radius: 50%;

    margin: 30px auto;
  }

  .profile-preview .upload-icon {
    width: 28px;
    height: 28px;
    object-position: center;
    object-fit: cover;
    position: absolute;
    right: 0;
    bottom: 30px;
  }

  .m-form {
    width: 100vw;
    padding: 0 25px 25px 25px;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .m-input {
    position: relative;
  }

  .m-input label {
    display: block;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.3px;
    color: #bbbbbb;
  }

  .m-input input {
    width: 100%;
    height: 48px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid #bbbbbb;
    box-sizing: border-box;
    border-radius: 12px;
    font-size: 14px;
    outline: none;
    color: #fff;
    padding-left: 48px;
    padding-right: 24px;
    font-family: "Poppins", sans-serif;
  }

  .m-input input:read-only {
    border: none;
    color: #a1a1a1;
  }

  .input-icon {
    width: 20px;
    height: 20px;
    position: absolute;
    bottom: 15px;
    left: 15px;
  }

  .label-upload,
  .foto-preview {
    width: 100%;
    height: 149px;
    display: flex !important;
    justify-content: center;
    align-items: center;
  }

  .label-upload img {
    width: 75px;
    height: 75px;
  }

  .m-input-pass {
    position: relative;
  }

  .m-input-pass label {
    display: block;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.3px;
    color: #bbbbbb;
  }

  .m-input-pass input {
    width: 100%;
    height: 48px;
    background: rgba(255, 255, 255, 0.05);
    /* border: 1px solid #bbbbbb; */
    box-sizing: border-box;
    border-radius: 12px;
    font-size: 14px;
    outline: none;
    color: #fff;
    padding-left: 48px;
    padding-right: 24px;
  }

  .m-input-pass-field {
    position: relative;
  }

  .m-input-pass-type {
    width: 100%;
    border: none;
    border-radius: 100px;
    padding: 10px 100px 10px 20px;
    line-height: 1;
    box-sizing: border-box;
    outline: none;
  }

  .m-input-pass-btn {
    position: absolute;
    right: 10px;
    top: 15px;
    bottom: 3px;
    border: 0;
    color: #fff;
    outline: none;
    margin: 0;
    padding: 0 10px;
    border-radius: 100px;
    z-index: 2;
    font-weight: 500;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.03em;
    color: #ffffff;
    color: #947ce9;
    cursor: pointer;
  }

  .wait-confirm,
  .suspend {
    height: auto;
    padding: 9.5px 16px;
    border-radius: 0;
  }

  .wait-confirm {
    background: #d6e1f9;
  }
  .suspend {
    background: #ffe4e4;
  }

  .foto-preview-sec {
    position: relative;
  }

  .foto-preview-sec .foto-preview-clock {
    width: 24px;
    height: 24px;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }

  .ubah-wrapper {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .m-input p,
  .ubah-wrapper label {
    font-weight: 500;
    font-size: 10px;
    color: #a692ed;
    margin-top: 10px;
  }

  .ubah-wrapper p {
    margin: 0;

    font-size: 12px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #ffffff;
  }
}

.divider {
  display: block;
  width: 100%;
  border-style: solid;
  border-width: 0.5px;
  border: 0.4px solid #5b6068;
  border-color: #5b6068;
  margin: 0 auto;
}

.button-save {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: 160px;
  height: 44px;
  color: #fff;
  text-align: center;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  transition: 300ms;
}

.button-save:hover:not([disabled]) {
  opacity: 0.7;
}

.button-save:disabled {
  opacity: 0.5;
}
</style>
