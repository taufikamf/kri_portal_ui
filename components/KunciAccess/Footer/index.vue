<template>
    <client-only>
      <footer
        class="py-5 mt-5 justify-center flex sm:mt-[100px] sm:bg-base-container-1"
      >
        <section
          class="flex gap-[10px] w-full justify-around sm:gap-0 sm:flex-row flex-col-reverse items-center xl:justify-between xl:w-desktop"
        >
          <p class="text">
            © 2022 PT. Famindo Kunci Sukses • All Rights Reserved.
          </p>
          <section class="flex flex-row gap-10 jusitify-center items-center">
            <nuxt-link to="/kunci-access/terms-n-condition">
              <a class="text">Terms</a>
            </nuxt-link>
            <nuxt-link to="/kunci-access/privacy-policy">
              <a class="text">Privacy Policy</a>
            </nuxt-link>
          </section>
        </section>
      </footer>
    </client-only>
  </template>
  
  <style scoped>
  .text {
    @apply text-sm font-normal text-grayscale-50;
  }
  </style>
  