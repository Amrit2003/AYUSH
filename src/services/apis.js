const BASE_URL = import.meta.env.VITE_REACT_APP_BASE_URL;

export const authEndPoints = {
    SENDOTP_API: BASE_URL + "/auth/sendotp",
    SIGNUP_API: BASE_URL + "/auth/signup",
    LOGIN_API: BASE_URL + "/auth/login",
}

export const formApis = {
    GET_FORM_API: BASE_URL + "/form/getForm",
    CREATE_FORM_API: BASE_URL + "/form/createForm",
    SUBMIT_FORM_API: BASE_URL + "/form/submitForm", // New API endpoint
}

export const investApis = {
    GET_DETAIL_API: BASE_URL + "/invest/getDetail",
    // GET_INVESTMENT_FORM_API: BASE_URL + "/invest/getInvestmentForm",
    SUBMIT_INVESTMENT_FORM_API: BASE_URL + "/invest/submitInvestmentForm",
    GET_STARTUPS_API: BASE_URL + "/invest/getStartups",
    DO_INVEST_API: BASE_URL + "/invest/doInvest",
    GET_INVESTED_STARTUPS_API: BASE_URL + "/invest/getInvestedStartups",
}

// STUDENTS ENDPOINTS
export const startUpEndpoints = {
    INVEST_PAYMENT_API: BASE_URL + "/payment/capturePayment",
    COURSE_VERIFY_API: BASE_URL + "/payment/verifyPayment"
}