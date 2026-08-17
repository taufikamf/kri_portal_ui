export const state = () => ({
    citizen: "",
    id_card: {
        path: "",
        image: ""
    },
    personal_data: {
        full_name: "",
        id_card_number: "",
        phone_number: ""
    },
    face: {
        path: "",
        image: ""
    }
});

export const mutations = {
    setCitizen(state, value) {
        state.citizen = value;
    },
    setIdCard(state, value) {
        state.id_card = value;
    },
    setPersonalData(state, value) {
        state.personal_data = value;
    },
    setFace(state, value) {
        state.face = value;
    },
    resetCitizen(state) {
        state.citizen = "";
    },
    resetIdCard(state) {
        state.id_card = "";
    },
    resetPersonalData(state) {
        state.personal_data = "";
    },
    resetFace(state) {
        state.face = "";
    },
};
