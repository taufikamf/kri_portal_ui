<template></template>
<script>
export default {
  mounted() {
    this.$router.push({
      path: this.localePath("/events"),
      query: { artist: "mongol" },
    });
  },
};
</script>
