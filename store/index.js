export const state = () => ({
  isLoading: true,
  isShowPopupWalletCard: false,
});

export const mutations = {
  set(state, value) {
    state.isLoading = value;
  },
  setPopUp(state, value) {
    state.isShowPopupWalletCard = value;
  },
};
