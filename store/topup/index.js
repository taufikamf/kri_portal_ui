export const state = () => ({
    topup: {
        event_id: "",
        event_name: "",
        currency_type: "IDR",
        amount: "",
        formatted_amount: "",
        payment_method: "QRIS"
    },
    personal: {
        email: "",
        phone_number: ""
    },
    estimation: {
        amount_idr: 0,
        main: 0,
        reward: 0
    }
});

export const mutations = {
    setTopup(state, value) {
        state.topup = value;
    },
    setPersonal(state, value) {
        state.personal = value;
    },
    setEstimation(state, value) {
        state.estimation = value;
    },
    resetTopup(state) {
        state.topup = "";
    },
    resetPersonal(state) {
        state.personal = "";
    },
    resetEstimation(state) {
        state.estimation = "";
    },
};
