<template></template>
<script>
import { getUid } from "@/utils/auth.js";
export default {
  // middleware: "auth",
  components: {
    getUid,
  },
  methods: {
    format(n) {
      return (n < 10 ? "0" : "") + n;
    },
    async download() {
      try {
        const response = await this.$axios.get("/commerce/pdf-retrieve", {
          params: {
            ticket_code: this.$route.query["ticket_code"],
            recipient: this.$route.query["recipient"],
          },
          responseType: "arraybuffer",
        });
        var today = new Date();
        var date =
          this.format(today.getDate()).toString() +
          this.format(today.getMonth() + 1).toString() +
          today.getFullYear().toString();
        const blob = new Blob([response.data], { type: "application/pdf" });
        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = date + "_" + this.$route.query["recipient"] + ".pdf";
        link.click();
        this.$router.push("/");
      } catch (error) {
        if (error.response.status == 404) {
          this.$router.push({ path: this.localePath("/not-found") });
        }
      }
    },
  },
  mounted() {
    if (!this.$auth.strategy.token.get()) {
      this.$auth.$storage.setLocalStorage(
        "download_ticket",
        this.$route.fullPath
      );
      const encoded = encodeURIComponent(
        String(process.env.KUNCI_COMMNUNITY_URL)
      );
      window.location.href = `${
        process.env.KUNCI_ID_URL
      }/sync-account?domain=${encoded}&browser_id=${getUid()}`;
    } else if (
      this.$route.query["ticket_code"] &&
      this.$route.query["recipient"]
    ) {
      this.download();
    }
  },
};
</script>
