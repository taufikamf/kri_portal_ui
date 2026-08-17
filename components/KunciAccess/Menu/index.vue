<template>
  <section class="wrapper">
    <section class="container backgrounds" @click="toKunciAccess">
      <div class="container-content">
        <nuxt-img
          src="/icon/kunci-access/kunci-access.png"
          alt="KunciAccess"
          class="kunci-access"
        />
        <p>Kunci Access</p>
      </div>
      <nuxt-img
        src="/icon/kunci-access/show-barcode.png"
        alt="barcode"
        class="kunci-access-barcode"
      />
    </section>
  </section>
</template>

<script>
export default {
  name: "Menu",
  methods: {
    toKunciAccess() {
      // if ($auth.loggedIn) {
      //   return this.$router.push({ path: "/dashboard" });
      // } else {
      //   return this.$router.push({ path: "/" });
      // }
      if (this.$auth.user.status_kunci_access) {
        window
          .open(`${process.env.KUNCI_ID_URL}/dashboard/kunci-access`, "_blank")
          .focus();
      } else {
        this.$router.push({ path: "/kunci-access" });
      }

      // window.open(
      //   `${process.env.KUNCI_ID_URL}/dashboard/kunci-access`,
      //   "_blank"
      // );
    },
  },
};
</script>

<style scoped>
.wrapper {
  padding: 0;
}
.container {
  display: flex;
  padding: 5px 15px;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  /* flex px-[15px] py-[5px] backgrounds items-center justify-between cursor-pointer */
}
.container-content {
  display: flex;
  align-items: center;
  gap: 14px;
  /* flex items-center gap-[14px] */
}
.kunci-access {
  width: 40px;
  height: 40px;
}
.container-content > p {
  font-size: 14px;
  line-height: 150%;
  color: #fff;
  /* text-md text-grayscale-10 */
}
.kunci-access-barcode {
  width: 13px;
  height: 13px;
}

.backgrounds {
  background: linear-gradient(
    265.93deg,
    #532bdc -3.23%,
    #7353e2 62.07%,
    #947ce9 113.22%
  );
  border-radius: 12px;
}

@media only screen and (max-width: 640px) {
  .wrapper {
    padding: 0;
  }
}
</style>
