<i18n>
    {
      "en":{
        "You haven't done KYC Verification": "You haven't done KYC Verification",
        "Verify Now": "Verify Now"
      },
      "id":{
        "You haven't done KYC Verification": "Anda belum melakukan Verifikasi KYC",
        "Verify Now": "Verifikasi Sekarang"
      }
    }
    </i18n>
    
    <template>
      <section :class="alertClass">
        <nuxt-img src="/icon/info-confirm.svg" alt="copy bsc" />
        <section style="margin-left: 8px">
          <label>We apologize for the inconvenience. The </label>
          <label><b>Withdraw, Swap,</b></label>
          <label>and</label>
          <label for=""><b>Claim Staking Reward</b></label>
          <label for="">features are currently under maintenance. Please reach out to our team support for more information.</label>
          <!-- <label @click="verify" class="link">{{ $t("Verify Now") }} >></label> -->
        </section>
      </section>
    </template>
    
    <script>
    export default {
      name: "Unverified",
      middleware: "auth",
      props: {
        alertClass: {
          type: String,
        },
      },
      methods: {
        verify() {
          window.open(`${process.env.KUNCI_ID_URL}/account-verification`, "_blank");
        },
      },
    };
    </script>
    
    <style scoped>
    label b{
        color: #254CA7;
    }
    .verification-alert {
      display: flex;
      background-color: #d6e1f9;
      border: 0.5px solid #3267e3;
      border-radius: 8px;
      padding: 10px;
      margin-top: 20px;
      line-height: 15px;
    }
    .verification-alert label {
      color: #3267e3;
      font-size: 11px;
    }
    .verification-alert .link {
      font-weight: 600;
      text-decoration: underline;
    }
    
    .verification-alert-mobile {
      display: none;
    }
    
    @media only screen and (max-width: 640px) {
      .verification-alert-mobile {
        border: none;
        border-radius: 0px;
        margin-top: 0px;
        display: flex;
        background-color: #d6e1f9;
        padding: 10px;
        line-height: 15px;
      }
      .verification-alert-mobile label {
        color: #3267e3;
        font-size: 11px;
      }
      .verification-alert-mobile .link {
        font-weight: 600;
        text-decoration: underline;
      }
    }
    </style>