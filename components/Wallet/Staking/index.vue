<template>
  <div class="container-staking-card">
    <div class="staking-card-content">
      <img src="/icon/staking-growth.svg" alt="staking" />
      <div>
        <p>Staking KUNCI</p>
        <p>Earn rewards up to 30%.</p>
      </div>
    </div>
    <img src="/icon/chevron-wallet.svg" alt="Staking" @click="onStaking" />
  </div>
</template>

<script>
export default {
  name: "staking-card",
  props: ["onStaking"],
};
</script>

<style>
.container-staking-card {
  display: flex;
  background-color: #323d4d;
  border-radius: 12px;
  padding: 10px 15px;
  height: 81px;
  align-items: center;
  gap: 10px;
}

.container-staking-card .staking-card-content {
  display: flex;
  gap: 10px;
}

.container-staking-card .staking-card-content div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.container-staking-card .staking-card-content div p:first-child {
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
  letter-spacing: 0.003em;
  text-align: left;
}

.container-staking-card .staking-card-content div p:last-child {
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: 0.003em;
  color: #cecece;
}

.container-staking-card img:last-child {
  width: 16px;
  height: 16px;
}

.container-staking-card img:last-child:hover {
  opacity: 0.75;
}
</style>
