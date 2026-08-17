<template>
  <div class="layout">
    <div class="container">
      <header class="header">
        <nuxt-link to="/">
          <img src="/icon/navbar/brand.png" class="brand" />
        </nuxt-link>
      </header>

      <main class="content">
        <h1 class="title">
          Refund Top-up KUNCI Event
          <span style="text-transform: uppercase">{{ form.name }}</span>
        </h1>

        <p style="margin-top: 20px">
          Hi, there. Welcome and thank you for your interest in our event.
        </p>
        <p style="margin-top: 20px">
          Should you want to exchange the remaining KunciSOL balance (that was
          top-up during the event) with IDR, we provide the mechanism with the
          following conditions:
        </p>

        <ol style="margin-top: 20px">
          <li>
            Validate your email address that you used for the top-up KunciSOL
            balance in the event;
          </li>
          <li>
            Send the KUNCI balance to the wallet of the KunciCoin address;
          </li>
          <li>
            The minimum redemption is KUNCI for
            <strong style="color: #f48c3b">IDR 10,000</strong>;
          </li>
          <li>
            The amount refunded cannot exceed the amount that was top-up during
            the event;
          </li>
          <li>
            The nominal received will be subject to a bank admin transfer fee
            deduction;
          </li>
          <li>
            This refund request is only valid
            <strong style="color: #f48c3b">1x24 hours</strong> after the event
            ends.
          </li>
        </ol>
        <p style="margin-top: 20px; font-size: 14px">
          *Applied for KUNCI on Solana network only.
        </p>

        <div class="divider" style="margin-top: 20px" />

        <p style="margin-top: 20px">
          Fill-in the email that you used when you top-up your KunciSOL balance
          at the previous event to begin the refund process.
        </p>

        <form @submit.prevent="onSubmit" style="margin-top: 20px" class="form">
          <div class="input-group">
            <label for="email">Email</label>
            <input
              type="email"
              v-model="form.email"
              @keypress="() => (error = false)"
              placeholder="mail@mail.com"
              class="input"
              required
            />
            <small class="small error" v-if="error">{{ errorMessage }}</small>
            <small class="small" v-else
              >Make sure this is the email address used for the top-up KunciSOL
              in the event.</small
            >
          </div>
          <button
            class="submit"
            type="submit"
            :disabled="loading || form.email.length === 0"
          >
            Begin Refund Process
          </button>
        </form>
      </main>

      <div class="spacer" />

      <footer class="footer">
        <div
          style="display: flex; gap: 20px; justify-content: center; width: 100%"
        >
          <nuxt-link to="/refund/terms-n-condition">Terms</nuxt-link>
          <nuxt-link to="/refund/privacy-policy">Privacy Policy</nuxt-link>
        </div>

        <p style="margin-top: 10px">
          © 2022 PT Famindo Kunci Sukses • All Rights Reserved.
        </p>
      </footer>
    </div>
    <SpinnerWallet v-if="isLoading" />
  </div>
</template>

<script>
import SpinnerWallet from "@/components/Wallet/SpinnerWallet";

export default {
  head() {
    return {
      title: "Refund Kunci",
    };
  },
  components: {
    SpinnerWallet,
  },
  data: () => ({
    form: {
      email: "",
      slug: "",
      name: "",
    },
    loading: false,
    error: false,
    errorMessage: "",
  }),
  computed: {
    isLoading() {
      return this.$store.state.isLoading;
    },
  },
  methods: {
    async onSubmit() {
      this.$store.commit("set", true);

      // await new Promise((r) => setTimeout(r, 2000));
      try {
        const data = {
          email: this.form.email,
          slug: this.form.slug,
        };

        this.loading = true;

        let res = await this.$axios.post(
          "/backoffice/refund/request-refund",
          data
        );

        this.$router.push({ path: "/refund/email-request-submitted" });
      } catch (error) {
        if (error?.response?.status >= 500) {
          this.$toasted
            .show(this.$t("Mohon maaf ada permasalahan di server kami."), {
              className: "toast-error",
            })
            .goAway(5000);
        }
        if (error?.response?.status === 400) {
          if (error.response.data.email) {
            this.errorMessage =
              "Make sure this is the email address used for the top-up KunciSOL in the event.";
            this.form.email = "";
          }
          if (error.response.data.refund_request) {
            this.errorMessage = error.response.data.refund_request[0];
          }
          this.$store.commit("set", false);

          this.error = true;
        }
        // if (error === "doesnt exist") console.log("error", error.response);
        this.loading = false;
        this.$store.commit("set", false);
      }
    },
  },
  async beforeMount() {
    this.$store.commit("set", true);
    let slugs = this.$route.query.slug || "";
    this.form.slug = slugs;

    if (slugs) {
      try {
        let res = await this.$axios.get("backoffice/refund/check-period", {
          params: { slug: slugs },
        });
        this.form.name = res.data.name;
        if (res.data.is_expired) {
          // this.$store.commit("set", false);

          return this.$router.push({ path: "/refund/refund-period-end" });
        }
        if (res.data.is_not_started) {
          // this.$store.commit("set", false);

          return this.$router.push({ path: "/refund/refund-not-started" });
        }
        this.$store.commit("set", false);
      } catch (e) {
        if (e.response.status === 404) {
          this.$router.push({ path: "/refund/not-found" });
        }
      }
    } else {
      return this.$router.push("/refund/not-found");
    }
  },
};
</script>

<style scoped>
.layout {
  background-color: #384152;
  min-height: 100vh;
}

.container {
  width: 480px;
  margin: 0 auto;
  color: #fff;
  font-family: "Poppins", sans-serif;
  min-height: 100vh;
  background-color: #1a202c;

  display: flex;
  flex-direction: column;
}

.header {
  height: 48px;
  display: flex;
  align-items: center;
  background-color: #27303f;
  backdrop-filter: blur(75px);
  padding: 0 25px;
  position: relative;
}
.brand {
  width: 160px;
  cursor: pointer;
}

.header * {
  color: #fff;
  text-decoration: none;
  font-weight: 700;
}

.content {
  padding: 25px;
}

.content > p,
.content li {
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #f1f1f1;
}

.content ol {
  padding-left: 12px;
}

.divider {
  border-bottom: 1px solid #5b6068;
}

.title {
  font-weight: 550;
  font-size: 28px;
  line-height: 150%;
  letter-spacing: 0.003em;
}
</style>

<style scoped>
.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-group label {
  font-weight: 550;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.small {
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.small.error {
  color: #dd453c;
}

.input {
  padding: 12px 10px;
  background: #27303f;
  border: 1px solid #ffffff;
  border-radius: 8px;
  color: #ffffff;
}

.input::placeholder {
  color: #858585;
}

.submit {
  border: none;

  margin-top: 20px;
  width: 100%;
  cursor: pointer;

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 16px;
  background: linear-gradient(90.83deg, #542cdd -1.26%, #7656e3 99.04%);
  border-radius: 8px;

  font-weight: 550;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #fbfdff;

  transition-duration: 300ms;
}

.submit:hover {
  opacity: 0.7;
}

.submit:disabled {
  opacity: 0.5;
}
</style>

<style scoped>
.spacer {
  flex-grow: 1;
}

.footer {
  height: 80px;
  padding: 20px 0;
}

.footer * {
  font-weight: 400;
  font-size: 10px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #cecece;
  text-decoration: none;
}
</style>

<style scoped>
@media only screen and (max-width: 640px) {
  .container {
    width: 100vw;
  }
}
</style>
