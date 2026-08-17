export const state = () => ({
  data: {
    modalLanguage: false,
    modalCommunity: false,
    modalProducts: false,
    modalProfile: false,
    modalCommunityMobile: false,
    modalProductsMobile: false,
  },
});

export const mutations = {
  openModalLanguage(state) {
    state.data.modalCommunity = false;
    state.data.modalProducts = false;
    state.data.modalProfile = false;
    state.data.modalLanguage = true;
  },
  closeModalLanguage(state) {
    state.data.modalLanguage = false;
  },
  openModalCommunity(state) {
    state.data.modalLanguage = false;
    state.data.modalProducts = false;
    state.data.modalProfile = false;

    state.data.modalCommunity = true;
  },
  closeModalCommunity(state) {
    state.data.modalCommunity = false;
  },
  openModalProducts(state) {
    state.data.modalLanguage = false;
    state.data.modalCommunity = false;
    state.data.modalProfile = false;

    state.data.modalProducts = true;
  },

  closeModalProducts(state) {
    state.data.modalProducts = false;
  },
  openModalProfile(state) {
    state.data.modalCommunity = false;
    state.data.modalProducts = false;
    state.data.modalCommunityMobile = false;
    state.data.modalProductsMobile = false;
    state.data.modalProfile = true;
    state.data.modalLanguage = false;
  },
  closeModalProfile(state) {
    state.data.modalProfile = false;
  },
  openModalProductsMobile(state) {
    state.data.modalCommunityMobile = false;
    state.data.modalProductsMobile = true;
  },
  closeModalProductsMobile(state) {
    state.data.modalProductsMobile = false;
  },
  openModalCommunityMobile(state) {
    state.data.modalProductsMobile = false;
    state.data.modalCommunityMobile = true;
  },
  closeModalCommunityMobile(state) {
    state.data.modalCommunityMobile = false;
  },
};
