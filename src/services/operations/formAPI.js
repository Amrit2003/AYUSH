import { formApis } from "../apis";
import { apiConnector } from "../apiConnector";
import { toast } from "react-hot-toast";
import { setIsVerified, setLoading } from "../../slices/authSlice";

const { GET_FORM_API, CREATE_FORM_API, SUBMIT_FORM_API } = formApis;

export function getForm(token) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try {
            console.log(GET_FORM_API);
            const response = await apiConnector("POST", GET_FORM_API,  {token});
            if (!response.data.success) {
                throw new Error(response.data.message);
            }
            if(response.data.filled){
                toast.success("Form already filled");
            }
            return response.data;
        } catch (error) {
            console.log("form API ERROR............", error);
            toast.error("Could Not Fetch Form");
        } finally {
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    };
}

export const createForm = (data) => {
    return apiConnector("POST", CREATE_FORM_API, data, null, null);
};

export function submitForm(formData, token) {
    return async (dispatch) => {
        const toastId = toast.loading("Submitting form...");
        dispatch(setLoading(true));
        console.log(token)
        try {
            const response = await apiConnector(
                "POST",
                SUBMIT_FORM_API,
                { formData ,token},
            );
            if (response.data && !response.data.success) {
                throw new Error(response.data.message);
            }
            dispatch(setIsVerified(true))
            localStorage.setItem("isVerified", true);
            toast.success("Form submitted successfully");
            return response.data;
        } catch (error) {
            console.log('in errorr')
            if(error.response && error.response.data && !error.response.data.success){
                toast.error(error.response.data.message);
                return
            }
            console.log("Form submission ERROR............", error);
            toast.error("Could not submit form. Please try again.");
        } finally {
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    };
}
