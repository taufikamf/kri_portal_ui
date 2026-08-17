<i18n>
{
  "en": {
    "Jaringan Wallet": "Mainnet Address",
    "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin.": "Make sure the mainnet you choose is suitable with the mainnet of wallet’s destination, to prevent the lost of coin.",
    "Jumlah maksimal KUNCI yang dapat dikirim hanya":"Max number of KUNCI that can be send only",
    "Alamat Wallet":"Wallet Address",
    "5% per hari dari total saldo KRI Wallet.": "5% per day from the total of KRI Wallet balance.",
    "Pastikan alamat wallet penerima benar dan valid.": "Make sure the wallet address is valid.",
    "Pilih Alamat": "Wallet Address",
    "Koin Dikirim": "Send Amount",
    "Saldo KRI Wallet:": "KRI Wallet balance:",
    "Biaya transaksi": "Transaction fee",
    "Total koin dikirim": "Total coin sent",
    "Kirim": "Send",
    "placeholder": "Choose Mainnet",
    "Verifikasi akun anda untuk melanjutkan.": "Please, verify your account to continue."
  },
  "id": {
    "Jaringan Wallet": "Jaringan Wallet",
    "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin.": "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin.",
    "Jumlah maksimal KUNCI yang dapat dikirim hanya":"Jumlah maksimal KUNCI yang dapat dikirim hanya",
    "Alamat Wallet":"Alamat Wallet",
    "5% per hari dari total saldo KRI Wallet.": "5% per hari dari total saldo KRI Wallet.",
    "Pastikan alamat wallet penerima benar dan valid.": "Pastikan alamat wallet penerima benar dan valid.",
    "Pilih Alamat": "Pilih Alamat",
    "Koin Dikirim": "Koin Dikirim",
    "Saldo KRI Wallet:": "Saldo KRI Wallet:",
    "Biaya transaksi": "Biaya transaksi",
    "Total koin dikirim": "Total koin dikirim",
    "Kirim": "Kirim",
    "placeholder": "Pilih Jaringan",
    "Verifikasi akun anda untuk melanjutkan.": "Verifikasi akun anda untuk melanjutkan."
  }
}
</i18n>

<template>
  <div class="kirim-container">
    <div class="limit">
      <section
        v-if="
          !$auth.user.is_lord && $auth.user.addresses[0].actual_balance > 500
        "
        class="limit-card"
      >
        <img src="/illustration/limit.svg" alt="" />
        <p>
          {{ $t("Jumlah maksimal KUNCI yang dapat dikirim hanya") }}
          <span> {{ $t("5% per hari dari total saldo KRI Wallet.") }} </span>
        </p>

        <!-- <img src="/illustration/limit.svg" alt="" />
        <section>
          <section>
            <p>Batas Transaksi Harian</p>
            <img src="/icon/tanda-tanya.svg" alt="Info" />
          </section>

          <p>0 / 5%</p>
          <section class="progress">
            <section style="width: 45%" />
          </section>
          <p>Saldo KRI Wallet: 5.000 KUNCI</p>
        </section> -->
      </section>
    </div>

    <div class="input-group">
      <p class="label-input">{{ $t("Jaringan Wallet") }}</p>
      <div @click="isShow.jaringan = true">
        <p :style="send.selectedNetwork.name ? 'color:#fff' : ''">
          {{
            send.selectedNetwork.name
              ? send.selectedNetwork.name
              : $t("placeholder")
          }}
        </p>
        <img src="/icon/wallet/chevron-down.svg" :alt="$t('placeholder')" />
      </div>
      <p class="caution-label">
        {{
          $t(
            "Pastikan jaringan terpilih sudah sesuai dengan jaringan wallet tujuan, untuk mencegah hilangnya koin."
          )
        }}
      </p>
    </div>

    <div :class="`input-group${send.selectedAddress.label ? '-alamat' : ''}`">
      <p class="label-input">{{ $t("Alamat Wallet") }}</p>
      <div
        @click="
          () => {
            if (send.selectedNetwork.name) {
              isShow.alamat = true;
            }
          }
        "
        :style="
          send.selectedNetwork.name
            ? ''
            : 'border: 1px solid #5F5F5F; opacity:0.5;'
        "
      >
        <div>
          <p :style="send.selectedAddress.label ? 'color:#fff' : ''">
            {{
              send.selectedAddress.label
                ? send.selectedAddress.label
                : $t("Pilih Alamat")
            }}
          </p>
          <p>{{ send.selectedAddress.address }}</p>
        </div>
        <img
          src="/icon/wallet/chevron-down.svg"
          :alt="$t('Pilih Alamat')"
          :style="send.selectedNetwork.name ? '' : 'opacity:0.4;'"
        />
      </div>
      <p class="caution-label" v-show="send.selectedAddress.label">
        {{ $t("Pastikan alamat wallet penerima benar dan valid.") }}
      </p>
    </div>

    <div class="input-group">
      <p class="label-input">{{ $t("Koin Dikirim") }}</p>
      <input
        type="text"
        placeholder="0 KUNCI"
        lang="id"
        :value="send.formattedAmount"
        @input="onChangeAmount"
      />

      <section class="caution-koin">
        <p v-if="$auth.user.is_lord">
          Saldo Rewards:
          {{
            $auth.user.addresses[0].actual_balance.toLocaleString("id-ID", {
              minimumFractionDigits: 6,
            })
          }}
          KUNCI
        </p>
        <p v-else>
          {{ $t("Saldo KRI Wallet:") }}
          {{
            $auth.user.addresses[0].actual_balance.toLocaleString("id-ID", {
              minimumFractionDigits: 6,
            })
          }}
          KUNCI
        </p>
      </section>
    </div>

    <!-- <ul class="ul">
      <li>Kalo ada aja, minimal pengiriman $berapa koin</li>
      <li>
        Ketentuan lain misal biaya transaksi berupa persenan bisa dicantumin di
        sini
      </li>
    </ul> -->

    <section class="percentage">
      <section
        v-for="item in send.percentageList"
        :key="item.value"
        @click="() => onTapPercentage(item.value)"
        :class="
          item.value === send.selectedPercentage ? 'percentage-active' : ''
        "
      >
        <p
          v-if="
            item.label === 'max. 5%' &&
            $auth.user.addresses[0].actual_balance <= 500
          "
        >
          5%
        </p>
        <p v-else>
          {{ item.label }}
        </p>
      </section>
      <section
        v-if="$auth.user.addresses[0].actual_balance <= 500"
        @click="() => onTapPercentage(100)"
        :class="send.selectedPercentage === 100 ? 'percentage-active' : ''"
      >
        <p>100%</p>
      </section>
    </section>

    <div style="flex-grow: 1" />

    <div class="summary">
      <div>
        <section>
          <p>{{ $t("Biaya transaksi") }}</p>
          <p>
            {{
              send.selectedNetwork.fee
                ? send.selectedNetwork.fee.toLocaleString("id-ID", {
                    minimumFractionDigits: 6,
                    maximumFractionDigits: 9,
                  })
                : "-"
            }}
          </p>
        </section>
        <section>
          <p>{{ $t("Total koin dikirim") }}</p>
          <p>
            {{
              send.amount && send.selectedNetwork.fee
                ? send.amount.toLocaleString("id-ID", {
                    minimumFractionDigits: 6,
                    maximumFractionDigits: 9,
                  })
                : "-"
            }}
          </p>
        </section>
      </div>
      <div>
        <Button
          :title="$t('Kirim')"
          :onClick="() => (isShow.konfirmasi = true)"
          :isDisabled="
            send.selectedNetwork.name === '' ||
            send.selectedAddress.address === '' ||
            send.amount === 0
          "
        />
      </div>
    </div>

    <JaringanWallet
      :isShowProp="isShow"
      :send="send"
      :onChangeNetwork="onChangeNetwork"
    />
    <AlamatWallet :isShowProp="isShow" :send="send" :addresses="addresses" />
    <TambahAlamat :isShowProp="isShow" />
    <Konfirmasi :isShowProp="isShow" :onConfirm="onConfirm" :send="send" />
  </div>
</template>

<script>
import JaringanWallet from "@/components/Wallet/Kirim/JaringanWallet";
import TambahAlamat from "@/components/Wallet/Kirim/TambahAlamat";
import Konfirmasi from "@/components/Wallet/Kirim/Konfirmasi";
import AlamatWallet from "@/components/Wallet/Kirim/AlamatWallet";
import { convertToAngka, numberFormat } from "@/utils/numberFormat";

export default {
  components: {
    TambahAlamat,
    Konfirmasi,
    AlamatWallet,
    JaringanWallet,
  },
  data: () => ({
    isShow: {
      tambahAlamat: false,
      jaringan: false,
      alamat: false,
      konfirmasi: false,
    },

    send: {
      selectedPercentage: 0,
      selectedNetwork: {
        name: "",
        fee: "",
      },
      selectedAddress: {
        wallet_type: "", // BURSA || WALLET
        label: "",
        address: "",
      },
      amount: 0,
      formattedAmount: "0",
      percentageList: [
        {
          label: "1.5%",
          value: 1.5,
        },
        {
          label: "2.5%",
          value: 2.5,
        },
        {
          label: "max. 5%",
          value: 5,
        },
      ],
    },
    rawAddresses: [],
    addresses: [],
  }),
  methods: {
    onAllIn: function () {
      this.send.amount = this.$auth.user.addresses[0].actual_balance;
      this.send.formattedAmount =
        this.$auth.user.addresses[0].actual_balance.toLocaleString("id-ID", {
          minimumFractionDigits: 6,
        });
    },
    onChangeAmount: function (e) {
      this.send.selectedPercentage = 0;

      function convertNumber(num, locale) {
        const { format } = new Intl.NumberFormat(locale);
        const [, decimalSign] = /^0(.)1$/.exec(format(0.1));
        return +num
          .replace(new RegExp(`[^${decimalSign}\\d]`, "g"), "")
          .replace(decimalSign, ".");
      }

      // function convertX(strArg) {
      //   let arr = strArg.split(",");
      //   arr[0] = convertToAngka(arr[0]);
      //   if (arr[1]) {
      //     arr[1] = parseInt(arr[1]);
      //   }

      //   return parseFloat(arr[0] + "." + arr[1]);
      // }

      const allows = [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "0",
        ",",
        ".",
      ];

      const arrVal = e.target.value.split("");

      let isAllow = true;
      arrVal.forEach((item) => {
        if (!allows.includes(item)) {
          isAllow = false;
        }
      });
      if (isAllow && arrVal[arrVal.length - 1] === ".") {
        isAllow = false;
      }

      if (isAllow) {
        if (convertToAngka(e.target.value) >= 0) {
          this.send.amount = convertNumber(e.target.value, "id-ID");
          this.send.formattedAmount = convertNumber(
            e.target.value,
            "id-ID"
          ).toLocaleString("id-ID", {
            maximumFractionDigits: 6,
          });
        } else {
          this.send.amount = 0;
          this.send.formattedAmount = "0";
        }
      } else {
        arrVal.pop();
        e.target.value = arrVal.join("");
      }
    },
    async onConfirm() {
      try {
        if (this.$auth.user.status_kyc !== "Verified") {
          this.$toasted
            .show(this.$t("Verifikasi akun anda untuk melanjutkan."), {
              className: "toast-error",
            })
            .goAway(5000);
          return;
        }

        this.$store.commit("set", true);

        const payload = {
          address_receiver: this.send.selectedAddress.address,
          amount_kunci: this.send.amount,
        };

        this.$auth.$storage.setLocalStorage("wallet-send-payload", payload);
        this.$auth.$storage.setLocalStorage(
          "wallet-send-network",
          this.send.selectedNetwork.name
        );

        if (this.send.selectedNetwork.name === "BEP20") {
          await this.$axios.$post("/wallet/send-kunci-bep20/otp");
        } else if (this.send.selectedNetwork.name === "KUNCI") {
          await this.$axios.$post("/wallet/send-kunci/otp");
        }

        this.$router.push(this.localePath({ path: "/wallet/send/otp" }));
      } catch (error) {
        console.log(error);
      }
    },
    onTapPercentage(percentage) {
      this.send.selectedPercentage = percentage;

      this.send.amount =
        this.$auth.user.addresses[0].actual_balance * (percentage / 100);
      this.send.formattedAmount = (
        this.$auth.user.addresses[0].actual_balance *
        (percentage / 100)
      ).toLocaleString("id-ID", {
        minimumFractionDigits: 6,
      });
    },
    onChangeNetwork(network) {
      this.send.selectedNetwork = network;
      this.send.selectedAddress = {
        wallet_type: "", // BURSA || WALLET
        label: "",
        address: "",
      };
      this.addresses = this.rawAddresses.filter(
        (address) => address.wallet_type === this.send.selectedNetwork.name
      );
      this.isShow.jaringan = false;
    },
  },
  async beforeMount() {
    try {
      const id = this.$auth.$storage.getLocalStorage("new-address-id");
      if (id) {
        await this.$axios.delete(`/wallet/wallet-withdrawal/${id}`);
      }
      this.$auth.$storage.removeLocalStorage("new-address-id");
    } catch (error) {}

    try {
      this.$store.commit("set", true);

      const response = await this.$axios.get("/wallet/wallet-withdrawal");

      this.rawAddresses = response.data;
      this.addresses = this.rawAddresses.filter(
        (address) => address.wallet_type === "BEP20"
      );

      // if (this.$auth.user.is_lord) {
      //   console.log(this.send);
      //   console.log(this.send.selectedNetwork);
      //   this.percentageList = [
      //     {
      //       label: "Max",
      //       value: 100,
      //     },
      //   ];
      // }

      this.$store.commit("set", false);
    } catch (error) {
      this.$store.commit("set", false);
      this.$router.push(
        this.localePath({
          path:
            "/error?path=" +
            Buffer.from(window.location.href).toString("base64"),
        })
      );
    }
  },
};
</script>

<style scoped>
.kirim-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  padding-top: 108px;
}

.input-group,
.input-group-alamat {
  margin-top: 25px;
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-group .label-input,
.input-group-alamat .label-input {
  font-weight: 500;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.input-group > div,
.input-group-alamat > div,
.input-group input {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;

  width: 100%;
  min-height: 44px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid #cecece;
  border-radius: 12px;
  cursor: pointer;
  outline: none;

  color: #fff;
  cursor: pointer;
}

.input-group-alamat > div {
  min-height: 60px;
}

.input-group-alamat {
  margin-top: 25px;
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-group > div p,
.input-group-alamat > div > div > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #858585;
  width: calc(480px - 50px - 30px - 24px - 20px);
  word-break: break-word;
}

.input-group > div > img,
.input-group-alamat > div > img {
  height: 24px;
  width: 24px;
}

.input-group > section,
.input-group-alamat > section {
  display: flex;
  justify-content: space-between;
}

.input-group > section > p {
  width: calc(480px - 50px - 15px - 60px);
  word-wrap: break-word;

  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.input-group > section > div {
  width: 44px;
  height: 44px;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  background: linear-gradient(90.58deg, #532bdc 0.3%, #7656e3 100%);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.input-group > section > div:hover {
  opacity: 0.7;
}

.caution-label {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.caution-koin {
  width: 100%;
  display: flex;
  justify-content: space-between;

  align-items: center;
}

.caution-koin > p {
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #ffffff;
}

.caution-koin > small {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #a692ed;

  cursor: pointer;
}

.caution-koin > small:hover {
  opacity: 0.7;
}

.ul {
  list-style-position: inside;

  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;

  padding: 0 25px;
  margin-top: 25px;
}

.summary {
  margin-top: 25px;

  height: 158px;
  padding: 20px 0;

  display: flex;
  flex-direction: column;
  gap: 20px;

  background: #323a49;
}

.summary > div {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 25px;
}

.summary > div > section {
  display: flex;
  justify-content: space-between;
}

.summary > div > section > p {
  font-size: 14px;
  line-height: 140%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.m-divider {
  border-bottom: 0.5px solid #5b6068;
}

@media only screen and (max-width: 640px) {
  .summary {
    width: 100%;
  }

  .input-group > div p,
  .input-group-alamat > div > div > p {
    width: calc(100vw - 50px - 30px - 24px - 20px);
  }
}
</style>

<style scoped>
.limit-card > p {
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #e7e7e7;
}

.limit-card > p > span {
  font-weight: 600;
}

.percentage {
  margin-top: 10px;
  display: flex;
  padding: 0 25px;
  width: 100%;
  gap: 20px;
}

.percentage > section {
  display: flex;
  justify-content: center;
  align-items: center;
  background: #27303f;
  border: 1px solid #cecece;
  border-radius: 20px;

  padding: 7px 20px;
}

.percentage > .percentage-active {
  background: #d9d9f7;
  border: 1px solid #3f40d9;
}

.percentage > section > p {
  font-weight: 600;
  font-size: 12px;
  line-height: 150%;
  text-align: center;
  letter-spacing: 0.003em;
  color: #858585;
}

.percentage > .percentage-active {
  color: #3f40d9;
}

.percentage > .percentage-active > p {
  color: #3f40d9;
}
</style>

<style scoped>
.limit {
  padding: 20px 25px 0 25px;
}

.limit-card {
  padding: 15px;
  border-radius: 12px;
  background: rgba(148, 124, 233, 0.15);
  border: 1px solid #947ce9;
  display: flex;
  gap: 15px;
}

.limit-card > section {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.limit-card > section > section:first-child {
  display: flex;
}

.limit-card > section > .progress {
  width: 100%;
  height: 4px;
  background: #777777;
  border-radius: 4px;
  margin: 5px 0;
  overflow: hidden;
}

.limit-card > section > .progress > section {
  height: 100%;
  background: #04b300;
}
</style>
