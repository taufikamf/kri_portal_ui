<i18n>
    {
      "en": {
        "Dilindungi Oleh": "Secured by",
        "Temukan kami di :": "Find us at:"
      },
      "id": {
        "Dilindungi Oleh": "Dilindungi Oleh",
        "Temukan kami di :": "Temukan kami di :"
      }
    }
    </i18n>
    
    <template>
      <footer class="footer">
        <section class="top">
          <section class="tac">
            <nuxt-link :to="localePath('/about-us')">About Us</nuxt-link>
            <nuxt-link :to="localePath('/refund/privacy-policy')"
              >Privacy Policy</nuxt-link
            >
            <nuxt-link :to="localePath('/refund/terms-n-condition')"
              >Terms and Conditions</nuxt-link
            >
          </section>
          <section class="m-div">
            <span class="m-divider" />
          </section>
          <section class="socials">
            <p>{{ $t("Dilindungi Oleh") }}</p>
            <!-- <nuxt-img src="/icon/digicert.svg" alt="Digicert" /> -->
            <div
              style="margin-top: 10px; margin-bottom: 10px"
              id="DigiCertClickID_qCmmPYzu"
            ></div>
          </section>
        </section>
        <span class="divider" />
        <section class="bottom">
          <p>
            Copyright © 2022 <span>PT. Famindo Kunci Sukses.</span> All rights
            reserved.
          </p>
          <section class="sosmed-new">
            <p>{{ $t("Temukan kami di :") }}</p>
            <section>
              <a href="https://www.facebook.com/doyanrebahanid" target="blank">
                <nuxt-img
                  format="webp"
                  src="/icon/socmed/facebook.png"
                  alt="Facebook"
                />
              </a>
              <a href="https://twitter.com/doyanrebahanid" target="blank">
                <nuxt-img
                  format="webp"
                  src="/icon/socmed/twitter.png"
                  alt="Twitter"
                />
              </a>
              <a href="https://www.instagram.com/doyanrebahan.id" target="blank">
                <nuxt-img
                  format="webp"
                  src="/icon/socmed/instagram.png"
                  alt="Instagram"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/famindo-kunci-sukses/"
                target="blank"
              >
                <nuxt-img
                  format="webp"
                  src="/icon/socmed/linkedin.png"
                  alt="LinkedIn"
                />
              </a>
              <a href="http://bit.ly/kuncidiscord" target="blank">
                <nuxt-img
                  format="webp"
                  src="/icon/socmed/discord.png"
                  alt="Discord"
                />
              </a>
            </section>
          </section>
    
          <!-- <div id="DigiCertClickID_f8wBj4Ja" lang="es"></div> -->
        </section>
    
        <section class="m-footer">
          <section class="m-top">
            <nuxt-link :to="localePath('/about-us')">About Us</nuxt-link>
            <nuxt-link :to="localePath('/refund/privacy-policy')"
              >Privacy Policy</nuxt-link
            >
            <nuxt-link :to="localePath('/refund/terms-n-condition')"
              >Terms and Conditions</nuxt-link
            >
          </section>
          <span class="m-divider" />
          <section class="socials">
            <p>{{ $t("Dilindungi Oleh") }}</p>
            <!-- <nuxt-img src="/icon/digicert.svg" alt="Digicert" /> -->
            <div style="margin-bottom: 20px" id="DigiCertClickID_qCmmPYzui"></div>
            <p>{{ $t("Temukan kami di :") }}</p>
            <section>
              <a href="https://www.facebook.com/doyanrebahanid" target="blank">
                <nuxt-img
                  width="32"
                  height="32"
                  format="webp"
                  src="/icon/socmed/facebook.png"
                  alt="Facebook"
                />
              </a>
              <a href="https://twitter.com/doyanrebahanid" target="blank">
                <nuxt-img
                  width="32"
                  height="32"
                  format="webp"
                  src="/icon/socmed/twitter.png"
                  alt="Twitter"
                />
              </a>
              <a href="https://www.instagram.com/doyanrebahanid" target="blank">
                <nuxt-img
                  width="32"
                  height="32"
                  format="webp"
                  src="/icon/socmed/instagram.png"
                  alt="Instagram"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/famindo-kunci-sukses/"
                target="blank"
              >
                <nuxt-img
                  width="32"
                  height="32"
                  format="webp"
                  src="/icon/socmed/linkedin.png"
                  alt="LinkedIn"
                />
              </a>
              <a href="http://bit.ly/kuncidiscord" target="blank">
                <nuxt-img
                  width="32"
                  height="32"
                  format="webp"
                  src="/icon/socmed/discord.png"
                  alt="Discord"
                />
              </a>
            </section>
          </section>
          <span class="m-divider" />
          <section class="m-bottom">
            <p>
              Copyright © 2022
              <span><strong>PT. Famindo Kunci Sukses.</strong> </span> All rights
              reserved.
            </p>
          </section>
        </section>
      </footer>
    </template>
    
    <style scoped>
    .footer {
      display: flex;
      justify-content: center;
      height: 150px;
      flex-direction: column;
      background: rgba(255, 255, 255, 0.1);
      z-index: 10;
    }
    
    .top {
      margin-top: 16px;
      justify-content: space-between !important;
    }
    
    .bottom {
      justify-content: space-between !important;
    }
    
    .footer > section {
      width: 1180px;
      display: flex;
      align-items: center;
      margin: 0 auto;
      flex-grow: 1;
    }
    
    .footer > section > p {
      font-size: 12px;
      line-height: 150%;
      letter-spacing: 0.2px;
      font-weight: 300;
    }
    
    .footer .top .tac a {
      font-size: 14px;
      line-height: 150%;
      letter-spacing: 0.2px;
      font-weight: 500;
      color: #ffffff;
      text-decoration: none;
      margin-right: 40px;
    }
    
    .footer .top .tac a:hover {
      opacity: 0.7;
    }
    
    .footer > section > p > span {
      font-weight: 600;
    }
    
    .sosmed-new {
      display: flex;
      flex-direction: row;
      align-items: center;
    }
    
    .sosmed-new img {
      width: 32px;
      height: 32px;
    }
    
    .sosmed-new p {
      font-weight: 400;
      font-size: 12px;
      line-height: 150%;
      letter-spacing: 0.2px;
      margin-right: 15px;
    }
    
    .sosmed-new > section {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    
    .socials {
      display: flex;
      align-items: center;
    }
    
    .socials > section {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    
    .socials a {
      display: flex;
    }
    
    .socials p {
      font-weight: 500;
      font-size: 14px;
      line-height: 150%;
      letter-spacing: 0.2px;
      margin-right: 15px;
    }
    
    .socials img {
      margin-top: 10px;
      margin-bottom: 10px;
    }
    
    .divider {
      display: block;
      width: 1180px;
      margin: 0 auto;
    }
    
    .m-divider {
      display: none;
    }
    
    .footer > .m-footer {
      display: none;
    }
    
    @media only screen and (max-width: 640px) {
      .m-footer {
        display: flex !important;
        flex-direction: column;
        height: auto;
        width: auto !important;
        margin: 0;
      }
    
      .footer {
        height: auto;
        padding-bottom: 0 !important;
        margin: 0;
        position: relative;
        z-index: 99;
      }
    
      .footer > section {
        display: none;
        margin-top: 0;
      }
    
      .divider {
        display: none;
      }
    
      .m-top {
        padding-bottom: 15px !important;
      }
    
      .m-divider {
        display: block;
        width: 80%;
        opacity: 0.5;
    
        margin: 0 auto;
      }
    
      .m-footer > section {
        flex-direction: column;
        align-items: center;
        padding: 25px;
    
        width: auto;
      }
    
      .m-footer > section > p {
        text-align: center;
        margin-bottom: 15px;
        font-size: 8px;
      }
    
      .m-footer .m-top {
        text-align: center;
        display: flex;
        justify-content: space-between;
        gap: 12px;
        flex-direction: row;
      }
    
      .m-footer .m-top a {
        font-size: 12px;
        line-height: 150%;
        letter-spacing: 0.2px;
        font-weight: 400;
        color: #ffffff;
        text-decoration: none;
      }
    
      .m-bottom {
        padding-bottom: 0 !important;
        padding-top: 15px !important;
      }
    
      .m-bottom p {
        font-size: 10px !important;
      }
    
      .socials {
        padding-bottom: 15px !important;
        padding-top: 15px !important;
      }
    
      .socials > section {
        gap: 15px;
      }
    
      .socials p {
        font-size: 10px !important;
        margin-right: 0;
      }
    
      /* .socials img {
        width: 32px;
        widows: 32px;
      } */
    }
    
    /* media query for ipad */
    @media (min-width: 680px) and (max-width: 1024px) {
      .footer {
        width: 128%;
      }
    }
    
    .divider,
    .m-divider {
      border-bottom: 0.5px solid #fff;
    }
    </style>
    