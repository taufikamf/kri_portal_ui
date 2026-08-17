<template>
  <div class="layout">
    <div class="container">
      <section v-if="page == 'amount'">
        <Amount @next="() => (this.page = 'personal')" />
      </section>
      <section v-if="page == 'personal'">
        <Personal
          @back="() => (this.page = 'amount')"
          @next="() => (this.page = 'confirmation')"
        />
      </section>
      <section v-if="page == 'confirmation'">
        <Confirmation @back="() => (this.page = 'personal')" />
      </section>
    </div>
  </div>
</template>


<script>
import Amount from "@/components/Topup/Amount/index.vue";
import Personal from "@/components/Topup/Personal/index.vue";
import Confirmation from "@/components/Topup/Confirmation/index.vue";

export default {
  name: "TopupForm",
  components: { Amount, Personal, Confirmation },
  data() {
    return {
      page: "amount",
    };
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
  /* width: 480px; */
  min-height: 100vh;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 480px;
    min-height: 140vh;
  }
}
</style>