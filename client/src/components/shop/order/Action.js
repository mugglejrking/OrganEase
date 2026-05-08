import { createOrder } from "./FetchApi";

export const fetchData = async (cartListProduct, dispatch) => {
  dispatch({ type: "loading", payload: true });
  try {
    let responseData = await cartListProduct();
    if (responseData && responseData.Products) {
      setTimeout(function () {
        dispatch({ type: "cartProduct", payload: responseData.Products });
        dispatch({ type: "loading", payload: false });
      }, 1000);
    }
  } catch (error) {
    console.log(error);
  }
};

export const pay = async (
  data,
  dispatch,
  state,
  setState,
  totalCost,
  history
) => {
  if (!state.address) {
    setState({ ...state, error: "Please provide your address" });
  } else if (!state.phone) {
    setState({ ...state, error: "Please provide your phone number" });
  } else if (!state.medicalReport) {
    setState({ ...state, error: "Please upload a medical report for scrutiny" });
  } else if (!state.recipientBloodGroup) {
    setState({ ...state, error: "Please provide recipient blood group" });
  } else {
    dispatch({ type: "loading", payload: true });

    let formData = new FormData();
    formData.append("allProduct", localStorage.getItem("cart"));
    formData.append("user", JSON.parse(localStorage.getItem("jwt")).user._id);
    formData.append("amount", totalCost());
    formData.append(
      "transactionId",
      "REQ-" + Math.random().toString(36).substr(2, 9).toUpperCase()
    );
    formData.append("address", state.address);
    formData.append("phone", state.phone);
    formData.append("recipientBloodGroup", state.recipientBloodGroup);
    formData.append("recipientTissueType", state.recipientTissueType);
    formData.append("recipientHLA", state.recipientHLA);
    formData.append("urgencyScore", state.urgencyScore);
    if (state.medicalReport) {
      formData.append("medicalReport", state.medicalReport);
    }

    try {
      let resposeData = await createOrder(formData);
      if (resposeData.success) {
        localStorage.setItem("cart", JSON.stringify([]));
        dispatch({ type: "cartProduct", payload: null });
        dispatch({ type: "cartTotalCost", payload: null });
        dispatch({ type: "orderSuccess", payload: true });
        dispatch({ type: "loading", payload: false });
        return history.push("/");
      } else if (resposeData.error) {
        console.log(resposeData.error);
        setState({ ...state, error: resposeData.error });
        dispatch({ type: "loading", payload: false });
      }
    } catch (error) {
      console.log(error);
      setState({ ...state, error: "Something went wrong" });
      dispatch({ type: "loading", payload: false });
    }
  }
};
