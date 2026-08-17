export default {
  setFilterValue(state, value) {
    if (state.filter.value === value) return;

    switch (value) {
      case "month":
        state.filter.value = "month";
        state.filter.from = new Date(
          new Date().getFullYear(),
          new Date().getMonth(),
          1
        ); // First day of the month
        state.filter.to = new Date();
        break;
      case "30":
        state.filter.value = "30";
        state.filter.from = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Time now - 30 days;
        state.filter.to = new Date();
        break;
      case "90":
        state.filter.value = "90";
        state.filter.from = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000); // Time now - 90 days;
        state.filter.to = new Date();
        break;
      case "custom":
        state.filter.value = "custom";
        state.filter.from = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000); // Time now - 180 days(6 Month);
        state.filter.to = new Date();
        break;
      default:
        throw new Error("Unknown Case");
    }
  },
  setFilterValueFrom(state, value) {
    state.filter.from = value;
  },
  setFilterValueTo(state, value) {
    state.filter.to = value;
  },
  setStakingNewApys(state, value) {
    state.stakingNewApys = value;
  },
  setStakingOldpys(state, value) {
    state.stakingOldApys = value;
  },
  setReward(state, value) {
    state.reward = value;
  },
  setRewardDetail(state, value) {
    state.detail.reward = value;
  },
  setClaim(state, value) {
    state.claim = value;
  },
  setClaimDetail(state, value) {
    state.detail.claim = value;
  },
  setActiveNewApy(state, value) {
    state.active_new_apy = value;
  },
  setActiveOldApy(state, value) {
    state.active_old_apy = value;
  },
  setTotalClaimNewApy(state, value) {
    state.total_claim_new_apy = value;
  },
  setTotalClaimOldApy(state, value) {
    state.total_claim_old_apy = value;
  },
  setActiveDetail(state, value) {
    state.active_detail = value;
  },
};
