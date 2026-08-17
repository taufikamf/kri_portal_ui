<template>
  <section class="special-spacer" />
</template>

<style scoped>
.special-spacer {
  display: none;
}

@media only screen and (max-width: 640px) {
  .special-spacer {
    display: flex;
    flex-grow: 1;
  }
}
</style>
