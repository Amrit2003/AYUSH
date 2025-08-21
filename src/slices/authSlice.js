import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    signupData: null,
    loading: false,
    token: localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null,
    isVerified: localStorage.getItem("isVerified") ? true : false,
    isInvestRegistered: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {
        setSignupData(state, value) {
            state.signupData = value.payload;
        },
        setLoading(state, value) {
            state.loading = value.payload;
        },
        setToken(state, value) {
            state.token = value.payload;
        },
        setIsVerified(state, value) {
            state.isVerified = value.payload;
        },
        setIsInvestRegistered(state, value) {
            state.isInvestRegistered = value.payload;
        }
    }
})

export const { setSignupData, setLoading, setToken, setIsVerified, setIsInvestRegistered } = authSlice.actions
export default authSlice.reducer;