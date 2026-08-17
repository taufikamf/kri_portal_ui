<i18n>
{
  "en":{
    "Yeay....Berhasil" : "Well Done!",
    "Password kamu berhasil diubah." : "Password has been reset successfully."
  },
  "id":{
    "Yeay....Berhasil" : "Yeay....Berhasil",
    "Password kamu berhasil diubah." : "Password kamu berhasil diubah."
  }
}
</i18n>

<template>
  <div class="container-success-page">
    <Navbar />

    <section class="card-wrapper-success-page">
      <section class="card-success-page">
        <img
          src="/illustration/gembok.png"
          alt="gembok"
          class="image-success-page"
        />

        <h1 class="card-title">{{ $t("Yeay....Berhasil") }}</h1>
        <h3 class="card-subtitle">
          {{ $t("Password kamu berhasil diubah.") }}
        </h3>

        <section class="m-spacer" />

        <Button title="Login Sekarang" :onClick="() => onLogin()" />
      </section>
    </section>
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import axios from "axios";

export default {
  components: {
    Navbar,
    Button,
  },
  head() {
    return {
      title: "Berhasil Ubah Password | Community",
    };
  },
  methods: {
    async onLogin() {
      await axios.post(
        `${process.env.API_KUNCI_ID_URL}/user/auth/logout`,
        null,
        {
          headers: {
            Authorization: `KUNCI_ID${
              this.$auth.strategy.token.get().split("KRI")[1]
            }`,
          },
        }
      );
      await this.$auth.logout();
      this.$router.push({ path: "/" });
    },
  },
};
</script>

<style scoped>
.container-success-page {
  background: #1a202c;
  min-height: 100vh;
  color: #fff;
  position: relative;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
}

.card-wrapper-success-page {
  flex-grow: 1;
  position: relative;
  overflow-y: hidden;
  min-height: 606px;
}

.card-success-page {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  backdrop-filter: blur(20.3526px);
  padding: 40px;
  background-color: #27303f;
  border-radius: 20px;
  /* Flex */
  display: flex;
  flex-direction: column;
  align-items: center;
}

.image-success-page {
  width: 300px;
  height: 300px;
}

.card-title {
  font-weight: 600;
  font-size: 24px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.03em;
  margin-bottom: 10px;
}

.card-subtitle {
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.03em;
  margin-bottom: 40px;
  text-align: center;
}

@media only screen and (max-width: 640px) {
  .image-success-page {
    margin-top: 70px;
    width: 245px;
    height: 245px;
  }

  .container-success-page {
    padding: 25px;
    background: #1a202c;
    height: 100vh;
  }

  .card-wrapper-success-page {
    flex-grow: unset;
    position: unset;
    overflow-y: unset;
    min-height: unset;
    height: 100%;
  }

  .card-success-page {
    position: unset;
    top: unset;
    left: unset;
    transform: unset;
    width: unset;
    box-shadow: unset;
    backdrop-filter: unset;
    background: unset;
    border: unset;
    padding: 0;
    border-radius: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .m-spacer {
    display: block;
    flex-grow: 1;
  }

  .button {
    position: fixed;
    bottom: 25px;
    width: calc(100vw - 50px);
  }
}
</style>
