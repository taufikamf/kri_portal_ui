<i18n>
{
  "en": {
    "Kirim": "Send",
    "Terima": "Receive",
    "Dapatkan reward hingga 30%": "Get the reward up to 30%"
  },
  "id": {
    "Kirim": "Kirim",
    "Terima": "Terima",
    "Dapatkan reward hingga 30%": "Dapatkan reward hingga 30%"
  }
}
</i18n>

<template>
  <section class="card-wallet">
    <section>
      <section>
        <p class="title">Your Wallet</p>
        <section style="flex-grow: 1" />
        <img
          :src="`/icon/${!isVisible ? 'crossed-' : ''}eye.svg`"
          alt="Lihat/Tutup"
          @click="isVisible = !isVisible"
        />
      </section>
      <h1>
        {{
          isVisible
            ? $auth.user.addresses
                .filter((item) => item.wallet_type === "KUNCI")[0]
                .actual_balance.toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                }) + " KUNCI"
            : "xxxxxx"
        }}
      </h1>
    </section>

    <section>
      <section>
        <!-- <button @click="send" :disabled="$auth.user.status_kyc !== 'Verified'"> -->
        <!-- <img src="/icon/wallet-kirim.svg" :alt="$t('Kirim')" />
          {{ $t("Kirim") }}
        </button>
        <button
          @click="receive"
          :disabled="$auth.user.status_kyc !== 'Verified'"
        > -->
        <!-- <button @click="receive" disabled> -->
        <!-- <img src="/icon/wallet-terima.svg" :alt="$t('Terima')" />{{
            $t("Terima")
          }}
        </button> -->

        <button @click="send" :disabled="$auth.user.status_kyc !== 'Verified'">
          <!-- <button @click="send" disabled> -->
          <img
            src="/icon/wallet-kirim.svg"
            :alt="$t('Kirim')"
            class="icon-card-wallet"
          />
          {{ $t("Kirim") }}/{{ $t("Terima") }}
        </button>
        <button @click="swap" :disabled="$auth.user.status_kyc !== 'Verified'">
          <img
            src="/icon/icon-swap-wallet.svg"
            :alt="$t('Terima')"
            class="icon-card-wallet"
          />{{ $t("Swap") }}
        </button>

        <section
          @click="
            () => {
              $auth.user.status_kyc === 'Verified' && history();
            }
          "
          :style="$auth.user.status_kyc !== 'Verified' ? 'opacity:0.3' : ''"
        >
          <img src="/icon/riwayat-icon.svg" alt="Riwayat" />
        </section>
      </section>
      <section
        style="border-bottom: 0.5px solid transparent; margin-top: 20px"
      />
      <!-- <section>
        <div>
          <img src="/icon/staking-growth.svg" alt="staking" />
          <div>
            <p>Staking KUNCI</p>
            <p>{{ $t("Dapatkan reward hingga 30%") }}</p>
          </div>
        </div>
        <img src="/icon/chevron-wallet.svg" alt="Staking" @click="onStaking" />
      </section> -->
    </section>
  </section>
</template>

<script>
export default {
  name: "Wallet",
  // props: ["onStaking"],
  data: () => ({
    isVisible: false,
  }),
  methods: {
    onClickInfo() {
      this.$store.commit("setPopUp", true);
    },
    send() {
      window.location.href = `${process.env.KUNCI_ID_URL}/wallet`;
    },
    swap() {
      window.location.href = `${process.env.KUNCI_ID_URL}/swap`;
    },
    history() {
      window.location.href = `${process.env.KUNCI_ID_URL}/wallet/history`;
    },
  },
};
</script>

<style scoped>
.card-wallet {
  position: relative;
  /* padding: 20px; */
  background: #27303f;
  border-radius: 12px;
}

.card-wallet > section:first-child {
  margin-bottom: 15px;
  padding: 20px 20px 0 20px;
}

.card-wallet > section:first-child > section {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.card-wallet > section:first-child > section:first-child > p {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-wallet > section:first-child > section > img {
  transition: 300ms;
  cursor: pointer;
}

.card-wallet > section:first-child > section > img:hover {
  opacity: 0.7;
}

.card-wallet > section:first-child > section > section > p,
.card-wallet > section:last-child > p {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-wallet > section:first-child > section:last-child {
  display: flex;
}

.card-wallet > section:first-child > section:last-child > p {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.card-wallet > section:first-child > h1,
.card-wallet > section:last-child > h1 {
  font-weight: 600;
  font-size: 18px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #f48c3b;
}

.card-wallet > section:last-child {
  margin-top: 15px;
}

.card-wallet > section:last-child > section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  padding: 0 20px 0 20px;
}

/* .card-wallet > section:last-child > section:last-child {
  background: linear-gradient(127.6deg, #373a63 3.05%, #494d83 93.04%);
  margin-top: 0;
  padding: 10px 20px;
  border-radius: 0 0 12px 12px;
} */

.card-wallet > section:last-child > section > div > img {
  width: 65px;
  height: 65px;
}

.card-wallet > section:last-child > section > div > div > p:first-child {
  display: flex;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  margin-bottom: 6px;
}

.card-wallet > section:last-child > section > div > div > p:first-child > img {
  width: 16px;
  margin-left: 10px;
}

.card-wallet > section:last-child > section > img:last-child {
  display: flex;
  width: 16px;
  width: 16px;
}

.card-wallet > section:last-child > section > img:last-child:hover {
  opacity: 0.7;
}

.card-wallet > section:last-child > section > div > div > p:last-child {
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.card-wallet > section:last-child > section > div {
  display: flex;
  gap: 10px;
  align-items: center;
}

.card-wallet > section:last-child > section > button {
  height: 32px;
  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  border-radius: 8px;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
  flex-grow: 1;

  transition: 300ms;
  cursor: pointer;
}

.card-wallet > section:last-child > section > button:disabled {
  opacity: 0.5;
}

.card-wallet > section:last-child > section > button:not([disabled]):hover,
.card-wallet > section:last-child > section > section:hover {
  cursor: pointer;
  opacity: 0.7;
}

.card-wallet > section:last-child > section > section {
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
  .card-wallet > section:first-child {
    width: 325px;
  }
  .card-wallet > section:last-child > section > div > p:first-child > img {
    display: none;
  }

  .card-wallet > section:last-child > section > img:last-child {
    display: flex;
    margin-left: 20px;
  }
}
</style>
