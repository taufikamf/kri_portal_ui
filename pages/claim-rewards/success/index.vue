<i18n>
{
  "en": {
    "Staking Aktif": "Active Staking",
    "Belum ada staking yang aktif":"No active staking yet",
    "Saldo Staking":"Staking balance",
    "Saldo awal:":"Early Balance:",
    "Jangka Waktu":"Staking Period",
    "Hari": "Days",
    "Tanggal mulai": "Starts from",
    "Tanggal selesai": "End of period",
    "Keuntungan Staking KUNCI": "Benefit of Staking KUNCI",
    "Cari tau keuntungan tambahan dari Staking KUNCI.":"Find out more about more benefit of staking KUNCI",
    "Riwayat Staking":"Staking History",
    "Tambah Staking": "New Staking",
    "Berhasil klaim staking.": "Claim Success.",
    "Gagal klaim staking.": "Claim Failed.",
    "Akunmu belum terverifikasi.": "Your account is not verified.",
    "The reward landed in your KunciSOL wallet safe and sound.": "The reward landed in your KunciSOL wallet safe and sound.",
    "Go to My Wallet": "Go to My Wallet"
  },
  "id": {
    "Staking Aktif": "Staking Aktif",
    "Belum ada staking yang aktif":"Belum ada staking yang aktif",
    "Saldo Staking":"Saldo Staking",
    "Saldo awal:":"Saldo awal:",
    "Jangka Waktu":"Jangka Waktu",
    "Hari": "Hari",
    "Tanggal mulai": "Tanggal mulai",
    "Tanggal selesai": "Tanggal selesai",
    "Keuntungan Staking KUNCI": "Keuntungan Staking KUNCI",
    "Cari tau keuntungan tambahan dari Staking KUNCI.":"Cari tau keuntungan tambahan dari Staking KUNCI.",
    "Riwayat Staking":"Riwayat Staking",
    "Tambah Staking": "Staking Baru",
    "Berhasil klaim staking.": "Berhasil klaim staking.",
    "Gagal klaim staking.": "Gagal klaim staking.",
    "Akunmu belum terverifikasi.": "Akunmu belum terverifikasi.",
    "The reward landed in your KunciSOL wallet safe and sound.": "Reward sudah masuk ke dalam Wallet KunciSOL.",
    "Go to My Wallet": "Go to My Wallet"
  }
}
</i18n>

<template>
  <div class="layout">
    <div class="container">
      <div class="body">
        <section class="card">
          <section class="card-img">
            <img src="/illustration/claim-successful.png" />
          </section>
          <h1 class="card-title">{{ $t("Claim Successful") }}</h1>
          <h3 class="card-subtitle">
            {{
              $t("The reward landed in your KunciSOL wallet safe and sound.")
            }}
          </h3>

          <form action="" @submit.prevent="onSubmit">
            <Button :title="$t('Go to My Wallet')" />
          </form>
        </section>
        <section class="contact">
          <p class="card-subtitle">Need help?</p>
          <p class="card-subtitle contact-us">Contact us</p>
        </section>
      </div>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
export default {
  middleware: "auth",
  head() {
    return {
      title: "Claim Successful",
    };
  },
  methods: {
    onSubmit() {
      this.$router.replace("/dashboard");
    },
  },
};
</script>

<style scoped>
.layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}

.container {
  position: relative;
  width: 480px;
  min-height: 100vh;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.header-wrapper {
  width: 480px;
  position: fixed;
  top: 0;
  z-index: 99;
  background: #27303f;
}

.header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 0.5px solid #5b6068;
  position: fixed;
  width: 480px;
  padding: 0 20px;
  background: #27303f;
}

.header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  margin-right: auto;
  margin-left: auto;
}

.header img {
  cursor: pointer;
}

.header img:hover {
  opacity: 0.7;
}

.body {
  min-height: 100vh;
  background: #1a202c;
  padding-top: 85px;
  gap: 25px;
  display: flex;
  flex-direction: column;
  z-index: 0;
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 480px;

  padding: 40px;
  border-radius: 20px;
}

.contact {
  bottom: 0;
  position: absolute;
  display: flex;
  justify-content: center;
  width: 100%;
}

.contact-us {
  margin-left: 5px;
  color: #a692ed;
  font-weight: 600 !important;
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

.card-img img {
  width: 170px;
  height: 170px;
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
@media only screen and (max-width: 640px) {
  .container {
    width: 100%;
  }
  .card {
    width: 100%;
  }
}
</style>
