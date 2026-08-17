<i18n>
{
  "en": {
   "Send to Qoinpay":"Send to Qoinpay",
   "Dapatkan reward hingga 30%": "Get the reward up to 30%"
  },
  "id": {
   "Send to Qoinpay":"Send to Qoinpay",
   "Dapatkan reward hingga 30%": "Dapatkan reward hingga 30%"
  }
}
</i18n>

<template>
  <section class="card-wallet-solana">
    <section>
      <section>
        <p class="title">KunciSOL Wallet</p>
        <section style="flex-grow: 1" />
        <img
          :src="`/icon/${!isVisible ? 'crossed-' : ''}eye-black.svg`"
          alt="Lihat/Tutup"
          @click="isVisible = !isVisible"
        />
      </section>
      <h1>
        {{
          isVisible
            ? $auth.user.addresses.filter(
                (item) => item.wallet_type === "KUNCI"
              )[0].kuncisol.balance
              ? $auth.user.addresses
                  .filter((item) => item.wallet_type === "KUNCI")[0]
                  .kuncisol.balance.toLocaleString("id-ID", {
                    maximumFractionDigits: 6,
                  }) + " KunciSOL"
              : 0
            : "xxxxxx"
        }}
      </h1>
    </section>

    <section>
      <section>
        <button @click="send" :disabled="$auth.user.status_kyc !== 'Verified'">
          <img src="/icon/wallet-kirim.svg" :alt="$t('Kirim')" />
          {{ $t("Send to Qoinpay") }}
        </button>
        <!-- <button
          @click="$router.push(localeLocation({ path: '/wallet?menu=terima' }))"
          :disabled="$auth.user.status_kyc !== 'Verified'"
        >
          <img src="/icon/wallet-terima.svg" :alt="$t('Terima')" />{{
            $t("Terima")
          }}
        </button> -->

        <!-- <button
          @click="$router.push(localeLocation({ path: '/wallet' }))"
          disabled
        >
          <img src="/icon/wallet-kirim.svg" :alt="$t('Kirim')" />
          {{ $t("Kirim") }}
        </button>
        <button
          @click="$router.push(localeLocation({ path: '/wallet?menu=terima' }))"
          disabled
        >
          <img src="/icon/wallet-terima.svg" :alt="$t('Terima')" />{{
            $t("Terima")
          }}
        </button> -->

        <!-- <section
          @click="
            () => {
              $auth.user.status_kyc === 'Verified' &&
                $router.push(localeLocation('/wallet/history'));
            }
          "
          :style="$auth.user.status_kyc !== 'Verified' ? 'opacity:0.3' : ''"
        >
          <img src="/icon/riwayat-icon.svg" alt="Riwayat" />
        </section> -->
      </section>
    </section>
  </section>
</template>

<script>
export default {
  name: "WalletSol",
  props: ["onStaking"],
  data: () => ({
    isVisible: false,
  }),
  methods: {
    onClickInfo() {
      this.$store.commit("setPopUp", true);
    },
    send() {
      window.location.href = `${process.env.KUNCI_ID_URL}/send-kuncisol`;
    },
  },
};
</script>

<style scoped>
.card-wallet-solana {
  position: relative;
  padding: 20px;
  background: linear-gradient(103.55deg, #ffeb67 2.06%, #ffc700 70.95%);
  border-radius: 12px;
}

.card-wallet-solana > section:first-child > section {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.card-wallet-solana > section:first-child > section:first-child > p {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #3a3a3a;
}

.card-wallet-solana > section:first-child > section > img {
  width: 24px;
  height: 24px;
  transition: 300ms;
  cursor: pointer;
}

.card-wallet-solana > section:first-child > section > img:hover {
  opacity: 0.7;
}

.card-wallet-solana > section:first-child > section > section > p,
.card-wallet-solana > section:last-child > p {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.card-wallet-solana > section:first-child > section:last-child {
  display: flex;
}

.card-wallet-solana > section:first-child > section:last-child > p {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-wallet-solana > section:first-child > h1,
.card-wallet-solana > section:last-child > h1 {
  font-weight: 600;
  font-size: 18px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #3a3a3a;
}

.card-wallet-solana > section:last-child {
  margin-top: 15px;
}

.card-wallet-solana > section:last-child > section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.card-wallet-solana > section:last-child > section > div > img {
  width: 65px;
  height: 65px;
}

.card-wallet-solana > section:last-child > section > img:hover {
  opacity: 0.7;
}

.card-wallet-solana > section:last-child > section > div > div > p:first-child {
  display: flex;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  margin-bottom: 6px;
}

.card-wallet-solana
  > section:last-child
  > section
  > div
  > div
  > p:first-child
  > img {
  width: 16px;
  margin-left: 10px;
}

.card-wallet-solana > section:last-child > section > img:last-child {
  display: flex;
  width: 16px;
  width: 16px;
}

.card-wallet-solana > section:last-child > section > div > div > p:last-child {
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.card-wallet-solana > section:last-child > section > div {
  display: flex;
  gap: 10px;
  align-items: center;
}

.card-wallet-solana > section:last-child > section > button {
  height: 32px;
  background: #1a202c;
  border-radius: 8px;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  font-weight: 600;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  flex-grow: 1;

  transition: 300ms;
  cursor: pointer;
}

.card-wallet-solana > section:last-child > section > button:disabled {
  opacity: 0.5;
}

.card-wallet-solana
  > section:last-child
  > section
  > button:not([disabled]):hover,
.card-wallet-solana > section:last-child > section > section:hover {
  cursor: pointer;
  opacity: 0.7;
}

.card-wallet-solana > section:last-child > section > section {
  width: 32px;
  height: 32px;

  display: flex;
  justify-content: center;
  align-items: center;

  border: 1px solid #9a7dff;
  border-radius: 8px;
  transition: 300ms;
}

@media only screen and (max-width: 640px) {
  .card-wallet-solana
    > section:last-child
    > section
    > div
    > p:first-child
    > img {
    display: none;
  }

  .card-wallet-solana > section:last-child > section > img:last-child {
    display: flex;
    margin-left: 20px;
  }
  .card-wallet-solana {
    min-width: 325px;
  }
}
</style>
