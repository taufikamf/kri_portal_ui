<template>
  <section class="container-footer">
    <!-- <h1>DoyanRebahan.com</h1> -->
  </section>
</template>

<style scoped>
.container-footer {
  display: none;
}

@media only screen and (max-width: 640px) {
  .container-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 45px;
    width: 100vw;
  }

  .container-footer h1 {
    font-family: "Poppins", sans-serif;
    font-weight: bold;
    font-size: 16px;
    line-height: 150%;
    display: flex;
    color: #f2f2f2;
  }
}
</style>
