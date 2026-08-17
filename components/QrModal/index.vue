<template>
    <div class="modal-overlay">
      <div class="modal">
        <slot/>
      </div>
  </div>
</template>

<script>
  export default {
    
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  width: screen;
  height: screen;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  background-color: black;
}

.modal {
  text-align: center;
  align-self: center;
  height: 400px;
  width: 400px;
  padding: 25px;
  margin-top: 10%;
  border-radius: 20px;
  background-color: white;
}
@media only screen and (max-width: 640px) {
    .modal{
        height: 250px;
        width: 250px;
        padding: 25px;
    }
}
</style>