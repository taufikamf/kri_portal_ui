<i18n>
    {
      "en":{
        "Pendaftaran Berhasil!": "Registration Complete!",
        "Selamat datang di DoyanRebahan.com": "Welcome to DoyanRebahan.com"
      },
      "id":{
        "Pendaftaran Berhasil!": "Pendaftaran Berhasil!",
        "Selamat datang di DoyanRebahan.com": "Selamat datang di DoyanRebahan.com"
      }
    }
    </i18n>

<template>
  <div class="container">
    <Navbar />

    <section class="card-wrapper">
      <section class="card">
        <img
          src="/illustration/kunci-access-success.png"
          alt="Forgot Password Success"
          class="image"
        />

        <h1 class="card-title">Yeay...Congrats!</h1>
        <h3 class="card-subtitle">
          Payment has been received successfully and your KunciAccess is in
          process.
        </h3>

        <Button title="Go to KunciAccess" :onClick="() => onSuccess()" />
      </section>
    </section>
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";

export default {
  components: { Navbar, Button },
  methods: {
    onSuccess() {
      window.location.href = `${process.env.KUNCI_ID_URL}/dashboard/kunci-access`;
    },
  },
  // beforeMount() {
  //   if (this.$auth.loggedIn) {
  //     return this.$router.push({ path: "/dashboard" });
  //   } else {
  //     return this.$router.push({ path: "/" });
  //   }
  // },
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
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  backdrop-filter: blur(20.3526px);
  padding: 40px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.image {
  width: 300px;
  margin-top: 5px;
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
  margin-bottom: 16px;
  text-align: center;
}

@media only screen and (max-width: 640px) {
  .container {
    padding: 25px;
    background: #1a202c;
    height: 100vh;
  }

  .card-wrapper {
    flex-grow: unset;
    position: unset;
    overflow-y: unset;
    min-height: unset;
    height: 100%;
  }

  .card {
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

  .image {
    margin-top: 70px;
    width: 245px;
  }
}
</style>
