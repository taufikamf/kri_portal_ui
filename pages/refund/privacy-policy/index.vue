<template>
  <div class="container">
    <MobileHeader
      title="Privacy Policy"
      :onBack="() => $router.push({ path: '/' })"
    />

    <img
      src="/img/polygon-about-us-1.png"
      alt="DoyanRebahan"
      class="polygon-1"
      draggable="false"
    />
    <img
      src="/img/polygon-about-us-2.png"
      alt="DoyanRebahan"
      class="polygon-2"
      draggable="false"
    />

    <Navbar />
    <div class="content">
      <article class="article">
        <header>
          <h1>Dear USER:</h1>
          <!-- <p>
                {{ $t("Update Terakhir:") }}
                <span>20/01/2022</span>
              </p> -->
          <h2 style="line-height: 150%">
            PLEASE READ THIS PRIVACY POLICY CAREFULLY BEFORE REFUND YOUR
            KunciCoin
          </h2>
        </header>

        <h2>INTRODUCTION</h2>
        <p>Welcome and thank you for your interest in our event</p>
        <p>
          Before refunding your KunciCoin, we recommend that you read the
          Privacy Policy first. If you do not agree to the Privacy Policy set
          out below, please do not refund your KunciCoin.
        </p>
        <p>
          We can change the Privacy Policy at any time without prior notice.
          Decisions made based on this regulation are absolute and cannot be
          contested.
        </p>
        <h2>DATA/INFORMATION NEEDED</h2>
        <p>
          For the purposes of refunding your KunciCoin, users have to register
          and/or validate their account by following the instructions and we
          will require your necessary documents from you for the registration.
        </p>
        <h2>PURPOSE OF DATA COLLECTION</h2>
        <p>
          Documents obtained by us in connection with the registration made by
          you will only be used, among others, for:
        </p>
        <ul style="list-style-type: disc">
          <li>
            Process applications and/or all forms of registration and/or
            communications submitted by you;
          </li>
          <li>Communicating with you;</li>
          <li>
            Provide feedback to those of you who want to get more information
            and/or information about top–up your KunciCoin;
          </li>
          <li>
            Carrying out research for the development of refund KunciCoin
            features, improving our services, and/or fulfilling your requests
            for the products and services provided by us;
          </li>
          <li>Providing and Disclosure of Information to Other Parties.</li>
        </ul>
        <p>
          Except for data collection purposes as disclosed above, we will not
          sell, transfer, distribute and/or disclose your data to other people
          and/or unauthorized third parties.
        </p>
        <p>
          However, we can provide the information referred to parties who are
          still related to us on the condition that these parties are required
          to comply with this Privacy Policy. These parties include, among
          others:
        </p>
        <ul style="list-style-type: disc">
          <li>
            Business partners assigned by us to assist in the application
            process, investigation and verification of your personal data;
          </li>
          <li>
            Other parties on our behalf are required to carry out a job which in
            its implementation needs to know the protected information. In the
            event that it is required and/or ordered by the Court and/or an
            official of an Indonesian government agency based on the legal
            authority granted by the statutory provisions, then in order to
            fulfill the order we may open access to the required information as
            intended. In connection with this, you agree to hold us free from
            all claims, demands, and/or lawsuits related to granting access to
            such information.
          </li>
        </ul>
        <p>
          ​​We are not responsible for any form of dissemination of your
          information outside of that which occurs due to our fault. You hereby
          declare to guarantee, unconditionally and irrevocably will always hold
          us free from all claims of any kind, whether from you or other parties
          regarding the dissemination of your information outside of what
          happened because of our fault.
        </p>
        <p>
          You guarantee, unconditionally and irrevocably, that the data and/or
          documents that you submit to us are true, valid, and that you are the
          party or parties authorized to use the data and/or documents.
        </p>
        <h2>MODIFICATION OF BASIC PRIVACY POLICY</h2>
        <p>
          Use of the refund KunciCoin feature, and the information shared with
          this site, is offered to you on the basis of your willingness to
          accept our Privacy Policy, and other notices contained on this site.
          By using the site or all content on this site, you acknowledge and
          agree to our Privacy Policy, and other notices contained on this site.
          If you do not agree to be bound and comply with these terms, you are
          welcome not to use this feature.
        </p>
        <p>
          We reserve the right, in our sole discretion, to change, add, or
          remove any terms and conditions from this Privacy Policy without your
          knowledge and consent. Any changes to this Privacy Policy are
          effective and immediately follow the notification of changes on this
          site. You agree to review this Privacy Policy from time to time and
          agree that any subsequent use of the site as a result of changes to
          this Privacy Policy indicates your acceptance of all such changes.
        </p>
        <h2>COOKIES</h2>
        <p>
          Cookies are a type of file that contains information that is sent by a
          site to the computer hard-drive of each accessing the site for the
          purposes of recording by the accessing computer, such as:
        </p>
        <ul>
          <li>Internet Protocol address (IP Address) of the accessor;</li>
          <li>The type of browser and operating system used by the user;</li>
          <li>Day, date and time when the accessor accesses a site;</li>
          <li>Data that functions to monitor access activities on a site;</li>
          <li>The address of the site accessed by the viewer.</li>
        </ul>
        <p>
          This feature uses cookies for various purposes, among others, to
          assist you in the event that you decide to revisit us in the future,
          to count the number of people who have access to this feature.
        </p>
        <h2>SUGGESTIONS & CONTACT SUPPORT</h2>
        <p>
          Should you need further information and deliver any forms of
          suggestions, please send via Email, Instagram, or WhatsApp to Kunci
          Store admin.
        </p>
        <h2>GOVERNING LAW & JUSTICE</h2>
        <p>
          The terms and conditions in this site are subject to the law in the
          territory of the Republic of Indonesia and the language used is agreed
          to be used in these Terms and Conditions is Indonesian. Indonesian law
          governs the validity and construction of this agreement, any separate
          agreement by which we provide services to you, and any dispute arising
          out of or relating to this agreement or any such separate agreement.
          The laws of Indonesia will construct and govern this agreement and any
          non-contractual obligation arising out of or related to it. Any issues
          that may arise from or be related to this agreement shall only be
          brought before the courts of Indonesia by choosing jurisdiction in the
          Central Jakarta District Court.
        </p>
        <Anchor />
      </article>
    </div>
    <FooterRefund />
  </div>
</template>

<script>
import Sidebar from "@/components/Company/Sidebar";
import Footer from "@/components/Footer";
import Anchor from "@/components/Company/Anchor";
import FooterRefund from "@/components/Refund/Footer";

export default {
  components: {
    Sidebar,
    Footer,
    Anchor,
    FooterRefund,
  },
  head() {
    return {
      title: "Terms & Condition | Refund Kunci",
    };
  },
};
</script>

<style scoped>
.container {
  background: #1a202c;
  min-height: 100vh;
  color: #fff;
  font-family: "Poppins", sans-serif;
}

.polygon-1,
.polygon-2 {
  width: 900px;
  height: 900px;
  position: absolute;
}

.polygon-1 {
  left: 0;
  top: 200px;
}

.polygon-2 {
  right: 0;
  top: 600px;
}

.content {
  position: relative;
  width: 1180px;
  margin: 0 auto;
  margin-top: 40px;
  overflow-x: hidden;
  display: flex;
  gap: 40px;
}

.article {
  flex-grow: 1;
  color: #ffffff;
}

.article > header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 20px;
}

.article > header > p {
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: white;
}

.article > header > p > span {
  font-weight: 600;
  color: #a692ed;
}

.article h1 {
  font-weight: 700;
  font-size: 30px;
  line-height: 45px;
  letter-spacing: 0.03em;
}

.article h2 {
  font-weight: 600;
  margin-top: 20px;
  margin-bottom: 10px;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.article h3 {
  font-weight: 600;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
}

.article p {
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0.003em;
  color: #cecece;
}

.article p > span {
  font-weight: 600;
}

.article ul li,
.article ol li {
  color: #cecece;
  list-style-position: outside;
}

.article ol,
.article ul {
  margin-left: 20px;
}

@media only screen and (max-width: 640px) {
  p {
    font-weight: 400;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #cecece;
  }
  h2 {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #ffffff;
  }
  .polygon-1,
  .polygon-2 {
    display: none;
  }

  .content {
    flex-direction: column;
    padding: 25px;
    width: auto;
    margin: 0;
  }

  .article > header {
    align-items: flex-start;
    flex-direction: column;
  }

  .article h1 {
    font-weight: 500;
    font-size: 16px;
    line-height: 45px;
    letter-spacing: 0.03em;
  }

  .article h2 {
    font-weight: 500;
    font-size: 16px;
    line-height: 45px;
    letter-spacing: 0.03em;
  }
  .article h3 {
    font-weight: 500;
    font-size: 16px;
    line-height: 45px;
    letter-spacing: 0.03em;
  }

  .article > header {
    display: flex;
    justify-content: space-between;

    margin-bottom: 20px;
  }

  .article > header > p {
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: white;
  }

  .article > header > p > span {
    font-weight: 500;
    color: #a692ed;
  }
  .article p {
    font-size: 14px;
    font-weight: 300;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #cecece;
  }

  .article ol {
    font-size: 14px;
    font-weight: 300;
    line-height: 150%;
    letter-spacing: 0.003em;
    color: #cecece;
  }
}
</style>
