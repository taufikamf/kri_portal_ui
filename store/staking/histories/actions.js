import axios from "axios";
import { format } from "date-fns";

export default {
  // History Staking
  async fetchStaking({ commit, state }) {
    const url = `${process.env.API_KUNCI_ID_URL}/staking/history`;

    const headers = {
      Authorization: `KUNCI_ID${this.$auth.strategy.token.get().split("KRI")[1]
        }`,
    };

    const params = {
      from_date: format(
        new Date(Date.now() - 180 * 24 * 60 * 60 * 1000),
        "yyyy-MM-dd"
      ),
      to_date: format(new Date("3000-01-01"), "yyyy-MM-dd"),
    };

    try {
      const res = await axios.get(url, {
        headers,
        params,
      });

      const histories = res.data.stake_history;

      const newApys = histories.filter((x) => x.staking_type === "newapy");
      const oldApys = histories.filter((x) => x.staking_type === "oldapy");

      commit("setStakingNewApys", newApys);
      commit("setStakingOldpys", oldApys);
    } catch (error) {
      console.log(error);
    }
  },
  // History Reward
  async fetchReward({ commit, state }) {
    const url = `${process.env.API_KUNCI_ID_URL}/staking/history/reward`;

    const headers = {
      Authorization: `KUNCI_ID${this.$auth.strategy.token.get().split("KRI")[1]
        }`,
    };

    const params = {
      from_date: format(new Date(state.filter.from), "yyyy-MM-dd"),
      to_date: format(new Date(state.filter.to), "yyyy-MM-dd"),
    };

    try {
      const res = await axios.get(url, {
        headers,
        params,
      });

      const rewards = res.data.reward_history.map((item) => ({
        ...item,
        total_reward_amount: item.details.reduce(
          (a, b) => a + +b.reward_amount,
          0
        ),
      }));

      const rewardsPerMonth = rewards
        .map((item) => item.reward_date.slice(0, 7))
        .filter((value, index, self) => self.indexOf(value) === index)
        .map((monthString) => ({
          month: monthString,
          data: rewards.filter(
            (item) => item.reward_date.slice(0, 7) === monthString
          ),
        }));

      commit("setReward", rewardsPerMonth);
    } catch (error) {
      console.log(error);
    }
  },
  // History Claim
  async fetchClaim({ commit, state }) {
    const url = `${process.env.API_KUNCI_ID_URL}/staking/history/claim`;

    const headers = {
      Authorization: `KUNCI_ID${this.$auth.strategy.token.get().split("KRI")[1]
        }`,
    };

    const params = {
      from_date: format(new Date(state.filter.from), "yyyy-MM-dd"),
      to_date: format(new Date(state.filter.to), "yyyy-MM-dd"),
    };

    try {
      const res = await axios.get(url, {
        headers,
        params,
      });

      const claims = Object.keys(res.data.claim_history).map((item) => ({
        data: res.data.claim_history[item],
        claim_date: item,
        total_claim_amount: res.data.claim_history[item].reduce(
          (a, b) => a + +b.claim_amount,
          0
        ),
      }));

      const claimsPerMonth = claims
        .map((item) => item.claim_date.slice(0, 7))
        .filter((value, index, self) => self.indexOf(value) === index)
        .map((monthString) => ({
          month: monthString,
          data: claims.filter(
            (item) => item.claim_date.slice(0, 7) === monthString
          ),
        }));

      commit("setClaim", claimsPerMonth);
    } catch (error) {
      console.log(error);
    }
  },
  // Active Staking
  async fetchActive({ commit, state }) {
    const url = `${process.env.API_KUNCI_ID_URL}/staking/active`;

    const headers = {
      Authorization: `KUNCI_ID${this.$auth.strategy.token.get().split("KRI")[1]
        }`,
    };

    try {
      const res = await axios.get(url, {
        headers,
      });

      const activeNewApy = res.data.active_staking.filter(
        (data) => data.staking_type === "newapy"
      );
      const activeOldApy = res.data.active_staking.filter(
        (data) => data.staking_type === "oldapy"
      );

      const totalClaimNewApy = activeNewApy.reduce(
        (a, b) => a + +b.claimable_amount,
        0
      );
      const totalClaimOldApy = activeOldApy.reduce(
        (a, b) => a + +b.claimed_amount,
        0
      );

      commit("setActiveNewApy", activeNewApy);
      commit("setActiveOldApy", activeOldApy);
      commit("setTotalClaimNewApy", totalClaimNewApy);
      commit("setTotalClaimOldApy", totalClaimOldApy);
    } catch (error) {
      console.log(error);
    }
  },
};
