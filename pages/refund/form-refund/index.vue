<template>
  <div class="layout">
    <div class="container">
      <div class="header-wrapper">
        <div class="header">
          <nuxt-link to="/">
            <img src="/icon/navbar/brand.png" class="brand" />
          </nuxt-link>
        </div>
      </div>
      <div class="form-container">
        <h1>Refund Top-up {{ event }}</h1>
        <p class="">
          Hi, should you have resend KUNCI to our wallet, please fill these form
          to continue:
        </p>

        <form @submit.prevent="onSubmit" class="form">
          <section class="input-wrapper">
            <div class="input">
              <label>Email address</label>
              <input
                type="email"
                id="email"
                placeholder="autofilled@mail.com"
                v-model="user.email"
                required
                disabled
              />
            </div>
            <div class="input">
              <label>Hash ID</label>
              <textarea
                type="text"
                id="hasid"
                v-model="user.hash_id"
                required
                placeholder="hash code resend KUNCI transaction"
              />
            </div>
            <div class="input">
              <label>Bank Name</label>
              <input
                type="text"
                id="bank_name"
                v-model="user.bank_name"
                required
                placeholder="your bank name"
              />
            </div>
            <div class="input">
              <label>Account Number</label>
              <input
                type="text"
                id="accountNumber"
                placeholder="your bank account number"
                @keypress="
                  (event) => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault();
                    }
                  }
                "
                v-model="user.account_number"
                required
              />
            </div>
            <div class="input">
              <label>Account Holder Name</label>
              <input
                type="text"
                id="holder"
                v-model="user.holder_name"
                placeholder="your bank holder name"
                required
              />
            </div>
          </section>

          <Button title="Submit Request" />
        </form>
      </div>
      <section style="flex-grow: 1" />
      <section class="footer">
        <section class="top-footer">
          <nuxt-link :to="localePath('/refund/privacy-policy')"
            >Terms</nuxt-link
          >
          <nuxt-link :to="localePath('/refund/terms-n-condition')"
            >Privacy Policy</nuxt-link
          >
        </section>
        <p>© 2022 PT Famindo Kunci Sukses • All Rights Reserved.</p>
      </section>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";

export default {
  head() {
    return {
      title: "Form Refund | Community",
    };
  },
  data: () => ({
    user: {
      email: "",
      hash_id: "",
      bank_name: "",
      account_number: "",
      holder_name: "",
      key_validation: "",
    },

    event: "",
  }),
  components: {
    SpinnerWallet,
  },
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  mounted() {
    this.$store.commit("set", true);
  },
  async beforeMount() {
    // this.$store.commit("set", true);
    let key = this.$route.query.key_validation || "";
    this.user.key_validation = key;
    // this.$router.replace("/refund/form-refund");
    //if not found uuid redirect to notfound
    if (key !== "") {
      try {
        let res = await this.$axios.get("/backoffice/refund/retrieve-data", {
          params: { key_validation: key },
        });
        this.user.email = res.data.email;
        this.event = res.data.event_name;
        this.$store.commit("set", false);
      } catch (e) {
        if (e.response.status === 400) {
          if (e.response.data.is_submitted) {
            return this.$router.push("/refund/refund-request-submitted");
          }
          // console.log(e.response, "res");
          return this.$router.push("/refund/not-found");
        }
        this.$store.commit("set", false);
      }
    } else {
      return this.$router.push("/refund/not-found");
    }
  },
  methods: {
    async onSubmit() {
      this.$store.commit("set", true);
      let payload = this.user;
      try {
        let res = await this.$axios.post("/backoffice/refund", payload);
        return this.$router.push("/refund/refund-request-submitted");
      } catch (e) {
        // console.log(e.response, "res");
        if (e.response.status >= 500) {
          this.$toasted
            .show(
              this.$t("There is some error on server! Please try again later"),
              {
                className: "toast-error",
              }
            )
            .goAway(5000);
        }

        if (e.response.status === 400) {
          if (e.response.data.hash_id) {
            this.$toasted
              .show(e.response.data.hash_id[0], {
                className: "toast-error",
              })
              .goAway(5000);
          }
        }
        // this.$toasted
        //   .show(e.response.message, {
        //     className: "toast-success",
        //   })
        //   .goAway(1000);
        this.$store.commit("set", false);
      }
    },
  },
};
</script>

<style scoped>
.brand {
  width: 160px;
  cursor: pointer;
}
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
.form-container {
  display: flex;
  flex-direction: column;
  padding: 0 30px;
  padding-top: 73px;
  gap: 20px;
}
.form-container p {
  font-size: 14px;
  color: #f1f1f1;
}

.header-wrapper {
  width: 480px;
  position: fixed;
  top: 0;

  background: #27303f;
  z-index: 10;
}

.header {
  height: 48px;
  width: 100%;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 25px;
}

.header h1 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
}
.form-container h1 {
  font-weight: 600;
  font-size: 32px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.header img {
  cursor: pointer;
}

.header img:hover {
  opacity: 0.7;
}

.input {
  position: relative;
}

.input input {
  background: rgba(255, 255, 255, 0.05);
  width: 100%;
  height: 41px;
  border: 1px solid #858585;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 15px 16px;
  outline: none;
  margin-top: 8px;
  margin-bottom: 20px;
  font-family: "Poppins", sans-serif;
  color: #fff;
}
.input textarea {
  background: rgba(255, 255, 255, 0.05);
  width: 100%;
  height: auto;
  border: 1px solid #858585;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 12px 10px;
  outline: none;
  margin-top: 8px;
  margin-bottom: 20px;
  font-family: "Poppins", sans-serif;
  color: #fff;
  overflow: hidden;
}

.input label {
  font-weight: 350;
  font-size: 14px;
}

.input input:focus {
  border: 1px solid #fbfdff;
}
.input input:valid {
  border: 1px solid #fbfdff;
}

.footer {
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 20px 53px;
  gap: 10px;
}

.top-footer {
  display: flex;
  flex-direction: row;
  gap: 20px;
}
.top-footer a {
  text-decoration: none;
  font-size: 10px;
  font-weight: 400;
  color: #cecece;
  line-height: 150%;
}
.footer p {
  font-size: 10px;
  font-weight: 400;
  color: #cecece;
  line-height: 150%;
  cursor: pointer;
}

@media only screen and (max-width: 640px) {
  .container,
  .header-wrapper {
    width: 100%;
  }
}
</style>
