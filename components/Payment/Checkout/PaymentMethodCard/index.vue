<template>
  <section
    :class="
      selectedMethod.code === method.code
        ? 'payment-method-card-active'
        : 'payment-method-card'
    "
    @click="setSelectedMethod(method)"
  >
    <section class="left">
      <img :src="method.img" :alt="method.code" />
      <label :for="method.code">{{ method.code }}</label>
    </section>
    <section class="right">
      <img
        :src="
          selectedMethod.code === method.code
            ? '/icon/radio-fill.png'
            : '/icon/radio-blank.png'
        "
        alt="method"
      />
    </section>
  </section>
</template>

<script>
export default {
  name: "PaymentMethodCard",
  props: {
    method: Object,
    selectedMethod: Object,
    setSelectedMethod: Function,
  },
};
</script>

<style scoped>
.payment-method-card,
.payment-method-card-active {
  width: 100%;
  padding: 20px;

  background: #3e3f3f;
  backdrop-filter: blur(20.3526px);
  border-radius: 20px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.payment-method-card:hover {
  opacity: 0.7;
}

.left {
  display: flex;
  align-items: center;
}

.left img {
  width: 32px;
  height: 32px;

  object-fit: cover;
  object-position: center;

  margin-right: 10px;
}

.right {
  display: flex;
  align-items: center;
}

@media only screen and (max-width: 640px) {
  .payment-method-card,
  .payment-method-card-active {
    border-radius: 12px;
    padding: 10px 20px;
    border: 1px solid #a1a1a1;

    background: linear-gradient(0deg, #27303f, #27303f);
  }

  .payment-method-card-active {
    background: #193371;
    border: 1px solid #3267e3;
  }
}
</style>
