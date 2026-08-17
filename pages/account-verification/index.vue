<template>
  <div class="container">
    <Navbar />
    <section v-if="page == 'account-verification'">
      <AccountVerification @next="() => (this.page = 'citizenship')" />
    </section>
    <section v-if="page == 'citizenship'">
      <Citizenship
        @back="() => (this.page = 'account-verification')"
        @next="() => (this.page = 'id-card')"
      />
    </section>
    <section v-if="page == 'id-card'">
      <IdCard
        @back="() => (this.page = 'citizenship')"
        @next="() => (this.page = 'personal')"
      />
    </section>
    <section v-if="page == 'personal'">
      <Personal
        @back="() => (this.page = 'id-card')"
        @next="() => (this.page = 'face')"
      />
    </section>
    <section v-if="page == 'face'">
      <Face @back="() => (this.page = 'personal')" />
    </section>
    <Spacer />
    <MobileFooter />
  </div>
</template>

<script>
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";
import Spacer from "@/components/Spacer";
import MobileFooter from "@/components/MobileFooter";

import AccountVerification from "@/components/Kyc/AccountVerification/index.vue";
import Citizenship from "@/components/Kyc/Citizenship/index.vue";
import IdCard from "@/components/Kyc/IdCard/index.vue";
import Personal from "@/components/Kyc/Personal/index.vue";
import Face from "@/components/Kyc/Face/index.vue";

export default {
  name: "AccountVerificationPage",
  components: {
    Navbar,
    Button,
    MobileHeader,
    Spinner,
    MobileFooter,
    Spacer,
    AccountVerification,
    Citizenship,
    IdCard,
    Personal,
    Face,
  },
  middleware: "auth",
  head() {
    return {
      title: "Account Verification | Community",
    };
  },
  data() {
    return {
      page: "account-verification",
    };
  },
  async beforeMount() {
    if (
      this.$auth.user.status_kyc == "Verified" ||
      this.$auth.user.status_kyc == "In Process"
    ) {
      this.$router.replace("/dashboard");
    }
  },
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
</style>
