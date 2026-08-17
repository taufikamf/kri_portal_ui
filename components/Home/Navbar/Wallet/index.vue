<template>
  <section class="section-wallet">
    <section class="container-wallet">
      <section class="row-wallet">
        <p class="title-wallet">Your Wallet</p>
        <section style="flex-grow: 1" />
        <img
          :src="`/icon/${!isVisible ? 'crossed-' : ''}eye.svg`"
          alt="Lihat/Tutup"
          @click="isVisible = !isVisible"
        />
      </section>

      <p class="content-wallet">
        {{
          isVisible
            ? $auth.user.addresses
                .filter((item) => item.wallet_type === "KUNCI")[0]
                .balance.toLocaleString("id-ID", {
                  maximumFractionDigits: 6,
                }) + " KUNCI"
            : "xxxxxx"
        }}
      </p>
    </section>
  </section>
</template>

<script>
export default {
  data: () => ({
    isVisible: false,
  }),
};
</script>

<style scoped>
.section-wallet {
  border-radius: 0.75rem;
  overflow: hidden;
  height: 6rem;
  width: 100%;
  background: url("~/static/illustration/wallet-bg.svg");
}
.container-wallet {
  padding: 1.25rem;
  justify-content: space-between;
  flex-direction: column;
  height: 100%;
  display: flex;
  z-index: 10;
  position: relative;
}
.row-wallet {
  display: flex;
  justify-content: space-between;
}
.title-wallet {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity));
  font-weight: 550;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
}
.content-wallet {
  --tw-text-opacity: 1;
  color: #f48c3b;
  font-weight: 550;
  font-size: 18px;
  line-height: 150%;
  letter-spacing: 0.003em;
}
</style>
