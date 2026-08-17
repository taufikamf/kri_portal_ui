<template>
  <section>
    <section class="profile">
      <img
        :src="$auth.user.avatar || '/img/avatar-default.png'"
        draggable="false"
        alt="Avatar"
      />
      <section class="profile-detail">
        <h3>{{ $auth.user.username }}</h3>
        <img
          v-if="$auth.user.status_kyc == 'Verified'"
          src="/icon/verified.svg"
          alt="verified"
          class="verified"
        />
      </section>
    </section>
    <section v-if="$auth.user.status_kyc == 'Rejected'">
      <Denied alertClass="verification-alert" />
    </section>
    <section v-if="$auth.user.status_kyc == null">
      <Unverified alertClass="verification-alert" />
    </section>
    <section v-if="$auth.user.status_kyc == 'In Process'">
      <Review alertClass="verification-alert" />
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
  display: flex;
}

.profile img {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  object-fit: cover;
}

.profile-detail {
  display: flex;
  flex-direction: row;
  align-items: center;
  max-width: 220px;
}

.profile-detail img {
  width: 20px;
  height: 20px;
  margin-left: 5px;
}

.profile-detail h3 {
  height: 21px;
  font-weight: 600;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #ffffff;

  text-overflow: ellipsis;

  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  max-width: 175px !important;
  word-wrap: break-word;
  max-height: 22px;
  overflow: hidden;
  padding: 0 0 0 10px;
}

.profile-detail p {
  width: 70px;
  height: 15px;
  font-size: 10px;
  line-height: 150%;
  letter-spacing: 0.03em;
  color: #bbbbbb;
}

.verified {
  padding: 0;
  margin: 0;
}
</style>
