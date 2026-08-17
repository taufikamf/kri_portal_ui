<template>
  <section>
    <section v-if="$auth.user.status_kyc == 'Rejected'">
      <Denied alertClass="verification-alert-mobile" />
    </section>
    <section v-if="$auth.user.status_kyc == null">
      <Unverified alertClass="verification-alert-mobile" />
    </section>
    <section v-if="$auth.user.status_kyc == 'In Process'">
      <Review alertClass="verification-alert-mobile" />
    </section>
    <section class="profile">
      <img
        :src="$auth.user.avatar || '/img/avatar-default.png'"
        draggable="false"
        alt="Profile"
      />

      <small v-if="$auth.user.referral_code != null">VIP MEMBER</small>
      <section>
        <h3>{{ $auth.user.username }}</h3>
        <nuxt-img
          src="/icon/verified.svg"
          alt="verified"
          v-if="$auth.user.status_kyc == 'Verified'"
        />
      </section>
    </section>
  </section>
</template>

<script>
import Denied from "@/components/Verification/Denied";
import Unverified from "@/components/Verification/Unverified";
import Review from "@/components/Verification/Review";

export default {
  name: "Profile",
  components: { Denied, Unverified, Review },
};
</script>

<style scoped>
.profile {
  display: none;
}

@media only screen and (max-width: 640px) {
  .profile {
    display: flex;
    align-items: center;
    flex-direction: column;
    position: relative;
    top: 30px;
  }

  .profile > img {
    width: 95px;
    height: 95px;
    object-fit: cover;
    object-position: center;
    border-radius: 50%;
  }

  .profile > section {
    display: flex;
    align-items: center;
    margin-bottom: 4px;
    margin-top: 10px;
  }

  .profile > section > img {
    width: 20px;
    height: 20px;
    margin-left: 5px;
  }

  .profile small {
    padding: 5px 8px 4px 8px;
    background: #4eb125;
    border-radius: 10px;
    text-transform: uppercase;
    font-weight: 600;
    font-size: 8px;
    line-height: 9px;
    letter-spacing: 0.03em;
    margin-bottom: -10px;
    position: relative;
    top: -8px;
    width: 75px;
    text-align: center;
  }

  .profile h3 {
    font-weight: 600;
    font-size: 16px;
    line-height: 140%;
    letter-spacing: 0.3px;
  }

  .profile p {
    font-size: 12px;
    line-height: 140%;
    letter-spacing: 0.3px;
    color: #bbbbbb;
  }

  .profile {
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 95px;
    margin: 0 auto;

    position: relative;
  }

  .profile .m-profile-img {
    width: 95px;
    height: 95px;
    object-fit: cover;
    object-position: center;
    border-radius: 50%;
    margin: 30px auto;
  }
}
</style>
