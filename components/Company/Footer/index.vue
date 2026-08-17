<template>
  <footer class="footer">
    <section>
      <p>
        Copyright © 2022 <span>PT. Famindo Kunci Sukses.</span> All rights
        reserved.
      </p>

      <section class="socials">
        <p>Temukan kami di :</p>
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
          <a href="https://www.instagram.com/doyanrebahanid" target="blank">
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
    </section>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  justify-content: center;
  height: 72px;

  background: #27303f;
}

.footer > section {
  width: 1180px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer > section > p {
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.2px;
  font-weight: 500;
}

.footer > section > p > span {
  font-weight: 600;
}

.socials {
  display: flex;
  align-items: center;
  gap: 20px;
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

@media only screen and (max-width: 640px) {
  .footer {
    flex-direction: column;
    height: auto;
  }

  .footer > section {
    flex-direction: column;
    align-items: center;
    padding: 25px;

    width: auto;
  }

  .footer > section > p {
    text-align: center;
    margin-bottom: 10px;
  }

  .socials {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
