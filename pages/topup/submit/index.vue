<template>
  <div class="layout">
    <div class="container">
      <div class="body">
        <div class="section">
          <div class="section-header">
            <div class="container-qr">
              <div class="box-qr">
                <qrcode-vue
                  :value="$route.query.transaction_id"
                  size="350"
                  level="H"
                />
              </div>
            </div>
            <p>Transaction ID</p>
            <h2>{{ $route.query.transaction_id }}</h2>
          </div>
          <hr class="list" />
          <div class="section-footer">
            <h4>QR Top-up $KUNCI</h4>
            <p>
              Show this QR Code to our staff to continue the Top-up process or
              check your email at {{ $route.query.email }}.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import QrcodeVue from "qrcode.vue";
import { ModelSelect } from "vue-search-select";
import "vue-search-select/dist/VueSearchSelect.css";

export default {
  name: "TopupForm",
  components: {
    QrcodeVue,
    ModelSelect,
  },
  data() {
    return {};
  },
  created() {
    console.log(this.$route);
  },
};
</script>


<style scoped>
.layout {
  width: 100%;
  min-height: 100vh;
  background: #384152;
}

.container {
  position: relative;
  /* width: 480px; */
  min-height: 100vh;

  margin: 0 auto;

  background: #1a202c;
  font-family: "Poppins", sans-serif;

  color: white;
}

.body {
  width: 800px;
  margin: 0 auto;
  padding: 40px 0;
}

.section {
  margin-top: 20px;
  background: #27303f;
  border-radius: 12px;
}

.section-header {
  text-align: center;
  padding: 40px;
}

.section-footer {
  padding: 40px;
}

.section p {
  margin-top: 10px;
  color: #9dabc3;
}

.list {
  border: 4px solid #1a202c;
}

.container-qr {
  display: flex;
  justify-content: center;
}

.box-qr {
  background: #fff;
  border: 1px solid #506281;
  border-radius: 12px;
  padding: 20px;
}

@media only screen and (max-width: 640px) {
  .container {
    width: 480px;
    min-height: 140vh;
  }

  .body {
    width: 480px;
    padding: 20px;
  }
}
</style>