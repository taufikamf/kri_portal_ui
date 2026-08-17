<template>
  <footer class="footer">
    <section class="top">
      <section class="tac">
        <nuxt-link to="/about-us">About Us</nuxt-link>
        <nuxt-link to="/privacy-policy">Privacy Policy</nuxt-link>
        <nuxt-link to="/terms-n-condition">Terms and Conditions</nuxt-link>
      </section>
      <section class="m-div">
        <span class="m-divider" />
      </section>
      <section class="socials">
        <p>Temukan kami di :</p>
        <section>
          <a href="https://www.facebook.com/doyanrebahanid" target="blank">
            <img src="/icon/socmed/facebook.png" alt="Facebook" />
          </a>
          <a href="https://twitter.com/doyanrebahanid" target="blank">
            <img src="/icon/socmed/twitter.png" alt="Twitter" />
          </a>
          <a href="https://www.instagram.com/doyanrebahan.id" target="blank">
            <img src="/icon/socmed/instagram.png" alt="Instagram" />
          </a>
        </section>
      </section>
    </section>
    <section class="bottom">
      <p>
        Copyright © 2022 <span>PT. Famindo Kunci Sukses.</span> All rights
        reserved.
      </p>
    </section>
    <section class="m-footer">
      <section class="m-top">
        <nuxt-link to="/about-us">About Us</nuxt-link>
        <nuxt-link to="/privacy-policy">Privacy Policy</nuxt-link>
        <nuxt-link to="/terms-n-condition">Terms and Conditions</nuxt-link>
      </section>
      <span class="m-divider" />
      <section class="socials">
        <p>Temukan kami di :</p>
        <section>
          <a href="https://www.facebook.com/doyanrebahanid" target="blank">
            <img src="/icon/socmed/facebook.png" alt="Facebook" />
          </a>
          <a href="https://twitter.com/doyanrebahanid" target="blank">
            <img src="/icon/socmed/twitter.png" alt="Twitter" />
          </a>
          <a href="https://www.instagram.com/doyanrebahanid" target="blank">
            <img src="/icon/socmed/instagram.png" alt="Instagram" />
          </a>
          <!-- <a
            href="https://www.linkedin.com/company/famindo-kunci-sukses/"
            target="blank"
          >
            <img src="/icon/socmed/linkedin.png" alt="LinkedIn" />
          </a> -->
        </section>
      </section>
      <section class="m-bottom">
        <p>
          Copyright © 2022 <span>PT. Famindo Kunci Sukses.</span> All rights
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
  flex-direction: column;
  background: #27303f;
  margin-top: 100px;
  padding-bottom: 100px;
}

.top {
  margin-bottom: 20px;
  justify-content: space-between !important;
  flex-direction: column;
}

.bottom {
  margin-top: 20px;
  justify-content: left !important;
}

.footer > section {
  width: 480px;
  display: flex;
  align-items: center;
  margin-left: auto;
  margin-right: auto;
  margin-top: 15px;
}

.tac {
  display: flex;
  width: 100%;
  justify-content: space-around;
}

.footer > section > p {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.2px;
  font-weight: 500;
}

.footer .top .tac a {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.2px;
  font-weight: 500;
  color: #ffffff;
  text-decoration: none;
}

.footer .top .tac a:hover {
  opacity: 0.7;
}

.footer > section > p > span {
  font-weight: 600;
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
}

.socials img {
  width: 32px;
  height: 32px;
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

  .m-top {
    padding-bottom: 15px !important;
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
    margin-left: 20px;
    margin-right: 20px;
  }

  .m-footer .m-top a {
    font-size: 10px;
    line-height: 150%;
    letter-spacing: 0.2px;
    font-weight: 600;
    color: #ffffff;
    text-decoration: none;
  }

  .m-bottom {
    padding-bottom: 0 !important;
    padding-top: 15px !important;
  }

  .socials {
    padding-bottom: 15px !important;
    padding-top: 15px !important;
  }
}

/* media query for ipad */
@media (min-width: 680px) and (max-width: 1024px) {
  .footer {
    width: 128%;
  }
}
</style>
