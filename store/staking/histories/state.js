export default () => ({
  filter: {
    from: new Date(new Date().getFullYear(), new Date().getMonth(), 1), // First day of the month
    to: new Date(),
    value: "month", // for UI conditional rendering
  },
  stakingNewApys: [],
  stakingOldApys: [],
  reward: [],
  claim: [],
  active_new_apy: [],
  active_old_apy: [],
  total_claim_new_apy: 0,
  total_claim_old_apy: 0,
  active_detail: "",
  detail: {
    reward: {
      total_reward_amount: 0,
      reward_date: "2023-01-01",
      details: [],
    },
    claim: {
      claim_date: "2023-01-01",
      stackingid: "staking-12-month-67",
      reward_date_from: "2023-01-13",
      reward_date_to: "2023-01-18",
      claim_amount: "0.12131400",
      cryptocurrency_type: "KUNCI-SOL",
      network: "SOLANA",
      staking_type: "newapy",
    },
  },
});
