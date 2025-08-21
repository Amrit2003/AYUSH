import { investApis } from "../apis";
import { apiConnector } from "../apiConnector";
import { setIsInvestRegistered, setLoading } from "../../slices/authSlice";
import { toast } from "react-hot-toast";

const { SUBMIT_INVESTMENT_FORM_API, GET_DETAIL_API, GET_STARTUPS_API, DO_INVEST_API, GET_INVESTED_STARTUPS_API } =
    investApis;

export const getDetail = (token) => {
    return async (dispatch) => {
        // const toastId = toast.loading("Getting detail...");
        try {
            console.log("getting detail");
            dispatch(setLoading(true));
            const response = await apiConnector("POST", GET_DETAIL_API, {
                token,
            });
            console.log("response", response);
            dispatch(
                setIsInvestRegistered(response.data.detail.alreadySubmitted)
            );
            // toast.success("Detail fetched successfully");
            return response.data;
        } catch (error) {
            console.log("Error fetching investment form:", error);
            toast.error("Could not fetch detail. Please try again.");
        } finally {
            dispatch(setLoading(false));
            // toast.dismiss(toastId);
        }
    };
};

// export const getInvestmentForm = (token) => {
//     return async (dispatch) => {

//         dispatch(setLoading(true));
//         try {
//             const response = await apiConnector("POST", GET_INVESTMENT_FORM_API, { token });
//             return response.data;
//         } catch (error) {
//             console.log("Error fetching investment form:", error);
//         } finally {
//             dispatch(setLoading(false));
//         }
//     }
// }

export const submitInvestmentForm = (formData, token, navigate) => {
    return async (dispatch) => {
        // const toastId = toast.loading("Submitting investment form...");
        dispatch(setLoading(true));

        try {
            console.log("submitting investment form");
            const response = await apiConnector(
                "POST",
                SUBMIT_INVESTMENT_FORM_API,
                { formData, token }
            );
            console.log("response", response);
            // toast.success("Investment form submitted successfully");
            navigate("/startup-dashboard");
            dispatch(setIsInvestRegistered(true));
            return response.data;
        } catch (error) {
            if (
                error.response.data.message
            ) {
                toast.error(error.response.data.message);
                return;
            }
            // if (
            //     error.response &&
            //     error.response.data &&
            //     !error.response.data.success
            // ) {
            //     toast.error(error.response.data.message);
            //     return;

            // }
            toast.error("Could not submit investment form. Please try again.");
            console.log("Error submitting investment form:", error);
        } finally {
            dispatch(setLoading(false));
            // toast.dismiss(toastId);
        }
    };
};

export const getStartups = () => {
    return async (dispatch) => {
        // const toastId = toast.loading("Submitting investment form...");
        dispatch(setLoading(true));
        try {
            const response = await apiConnector("POST", GET_STARTUPS_API

            );
            console.log("response", response);
            return response.data.startups;
        } catch (error) {
            console.log("Error fetching startups:", error);
        } finally {
            dispatch(setLoading(false));
            // toast.dismiss(toastId);
        }
    };
};

export const doInvest = (startupId, amount, token) => {
    return async (dispatch) => {
        const toastId = toast.loading("Investing...");
        dispatch(setLoading(true));
        try {
            const response = await apiConnector("POST", DO_INVEST_API, { startupId, amount, token });
            toast.success("Invested successfully");
            return response.data;
        } catch (error) {
            if (error.response.data.message) {
                toast.error(error.response.data.message);
                return;
            }
            toast.error("Could not invest. Please try again.");

            console.log("Error investing:", error);
        } finally {

            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    }
}

export const getInvestedStartups = (token) => {
    return async (dispatch) => {
        // const toastId = toast.loading("Getting invested startups...");
        dispatch(setLoading(true));
        try {
            const response = await apiConnector("POST", GET_INVESTED_STARTUPS_API, { token });
            if (response.data.startups) {
                console.log("response", response.data.startups);
                return response.data.startups;
            }
            return [];
        } catch (error) {
            console.log("Error fetching invested startups:", error);
        } finally {
            dispatch(setLoading(false));
            // toast.dismiss(toastId);
        }
    }
}
