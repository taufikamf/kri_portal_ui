<template>
  <section class="card-wallet">
    <section>
      <section>
        <p class="title">Presale Balance</p>
        <img src="/icon/tanda-tanya.svg" alt="Info" @click="onClickInfo" />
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
                .balance.toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                }) + " KUNCI"
            : "xxxxxx"
        }}
      </h1>

      <section>
        <p>
          Staking sekarang dan dapatkan reward hingga 18% KUNCI staking Anda.
        </p>
        <img src="/icon/chevron-wallet.svg" alt="Staking" @click="onStaking" />
      </section>
    </section>

    <section style="border-bottom: 0.5px solid #5b6068" />

    <section>
      <p>Your Wallet</p>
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
      <section>
        <button
          @click="$router.push({ path: '/wallet' })"
          :disabled="$auth.user.status_kyc !== 'Verified'"
        >
          <img src="/icon/wallet-kirim.svg" alt="kirim" /> Kirim
        </button>
        <button disabled>
          <img src="/icon/wallet-terima.svg" alt="terima" />Terima
        </button>
        <section
          @click="
            () => {
              $auth.user.status_kyc === 'Verified' &&
                $router.push('/wallet/history');
            }
          "
          :style="$auth.user.status_kyc !== 'Verified' ? 'opacity:0.3' : ''"
        >
          <img src="/icon/riwayat-icon.svg" alt="Riwayat" />
        </section>
      </section>
    </section>
  </section>
</template>

<script>
export default {
  name: "Wallet",
  props: ["onStaking"],
  data: () => ({
    isVisible: false,
  }),
  methods: {
    onClickInfo() {
      this.$store.commit("setPopUp", true);
    },
  },
};
</script>

<style scoped>
.card-wallet {
  position: relative;
  padding: 20px;
  background: #27303f;
  border-radius: 12px;
}

.card-wallet > section:first-child {
  margin-bottom: 15px;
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
  color: #9a7dff;
}

.card-wallet > section:last-child {
  margin-top: 15px;
}

.card-wallet > section:last-child > section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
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
</style>
