import React, { Fragment, useEffect, useContext, useState } from "react";
import { useHistory } from "react-router-dom";
import { LayoutContext } from "../layout";
import { subTotal, quantity, totalCost } from "../partials/Mixins";

import { cartListProduct } from "../partials/FetchApi";
import { fetchData, pay } from "./Action";

const apiURL = process.env.REACT_APP_API_URL;

export const CheckoutComponent = (props) => {
  const history = useHistory();
  const { data, dispatch } = useContext(LayoutContext);

  const [state, setState] = useState({
    address: "",
    phone: "",
    medicalReport: null,
    recipientBloodGroup: "",
    recipientTissueType: "",
    recipientHLA: "",
    urgencyScore: 0,
    error: false,
    success: false,
  });

  useEffect(() => {
    fetchData(cartListProduct, dispatch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (data.loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <svg
          className="w-12 h-12 animate-spin text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          ></path>
        </svg>
        Please wait until finish
      </div>
    );
  }
  return (
    <Fragment>
      <section className="mx-4 mt-20 md:mx-12 md:mt-32 lg:mt-24">
        <div className="text-2xl mx-2">Organs</div>
        {/* Product List */}
        <div className="flex flex-col md:flex md:space-x-2 md:flex-row">
          <div className="md:w-1/2">
            <CheckoutProducts products={data.cartProduct} />
          </div>
          <div className="w-full order-first md:order-last md:w-1/2">
            <Fragment>
              <div
                onBlur={(e) => setState({ ...state, error: false })}
                className="p-4 md:p-8"
              >
                {state.error ? (
                  <div className="bg-red-200 py-2 px-4 rounded">
                    {state.error}
                  </div>
                ) : (
                  ""
                )}
                <div className="flex flex-col py-2">
                  <label htmlFor="address" className="pb-2">
                    Hospital Address for Delivery
                  </label>
                  <input
                    value={state.address}
                    onChange={(e) =>
                      setState({
                        ...state,
                        address: e.target.value,
                        error: false,
                      })
                    }
                    type="text"
                    id="address"
                    className="border px-4 py-2"
                    placeholder="Address..."
                  />
                </div>
                <div className="flex flex-col py-2 mb-2">
                  <label htmlFor="bloodGroup" className="pb-2">
                    Recipient Blood Group *
                  </label>
                  <select
                    value={state.recipientBloodGroup}
                    onChange={(e) =>
                      setState({
                        ...state,
                        recipientBloodGroup: e.target.value,
                        error: false,
                      })
                    }
                    className="border px-4 py-2 focus:outline-none"
                    id="bloodGroup"
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div className="flex flex-col py-2 mb-2">
                  <label htmlFor="urgency" className="pb-2">
                    Urgency Score (MELD/PELD)
                  </label>
                  <input
                    value={state.urgencyScore}
                    onChange={(e) =>
                      setState({
                        ...state,
                        urgencyScore: e.target.value,
                        error: false,
                      })
                    }
                    type="number"
                    id="urgency"
                    className="border px-4 py-2"
                    placeholder="0-40"
                  />
                </div>
                <div className="flex flex-col py-2 mb-2">
                  <label htmlFor="tissue" className="pb-2">
                    Recipient Tissue Type
                  </label>
                  <input
                    value={state.recipientTissueType}
                    onChange={(e) =>
                      setState({
                        ...state,
                        recipientTissueType: e.target.value,
                        error: false,
                      })
                    }
                    type="text"
                    id="tissue"
                    className="border px-4 py-2"
                    placeholder="Tissue type..."
                  />
                </div>
                <div className="flex flex-col py-2 mb-2">
                  <label htmlFor="hla" className="pb-2">
                    Recipient HLA Matching Info
                  </label>
                  <input
                    value={state.recipientHLA}
                    onChange={(e) =>
                      setState({
                        ...state,
                        recipientHLA: e.target.value,
                        error: false,
                      })
                    }
                    type="text"
                    id="hla"
                    className="border px-4 py-2"
                    placeholder="HLA info..."
                  />
                </div>
                <div className="flex flex-col py-2 mb-2">
                  <label htmlFor="phone" className="pb-2">
                    Phone
                  </label>
                  <input
                    value={state.phone}
                    onChange={(e) =>
                      setState({
                        ...state,
                        phone: e.target.value,
                        error: false,
                      })
                    }
                    type="number"
                    id="phone"
                    className="border px-4 py-2"
                    placeholder="+91"
                  />
                </div>
                <div className="flex flex-col py-2 mb-2">
                  <label htmlFor="report" className="pb-2">
                    Medical Report / Necessity Letter (PDF/Image)
                  </label>
                  <input
                    onChange={(e) =>
                      setState({
                        ...state,
                        medicalReport: e.target.files[0],
                        error: false,
                      })
                    }
                    type="file"
                    id="report"
                    className="border px-4 py-2"
                    accept=".pdf,image/*"
                  />
                  <p className="text-[10px] text-gray-500 mt-1">
                    * This is required for the scrutiny process.
                  </p>
                </div>
                <div
                  onClick={(e) =>
                    pay(
                      data,
                      dispatch,
                      state,
                      setState,
                      totalCost,
                      history
                    )
                  }
                  className="w-full px-4 py-2 text-center text-white font-semibold cursor-pointer"
                  style={{ background: "#303031" }}
                >
                  Request now
                </div>
              </div>
            </Fragment>
          </div>
        </div>
      </section>
    </Fragment>
  );
};

const CheckoutProducts = ({ products }) => {
  const history = useHistory();

  return (
    <Fragment>
      <div className="grid grid-cols-2 md:grid-cols-1">
        {products !== null && products.length > 0 ? (
          products.map((product, index) => {
            return (
              <div
                key={index}
                className="col-span-1 m-2 md:py-6 md:border-t md:border-b md:my-2 md:mx-0 md:flex md:items-center md:justify-between"
              >
                <div className="md:flex md:items-center md:space-x-4">
                  <img
                    onClick={(e) => history.push(`/products/${product._id}`)}
                    className="cursor-pointer md:h-20 md:w-20 object-cover object-center"
                    src={`${apiURL}/uploads/products/${product.pImages[0]}`}
                    alt="wishListproduct"
                  />
                  <div className="text-lg md:ml-6 truncate">
                    {product.pDescription}
                  </div>
                  <div className="md:ml-6 font-semibold text-gray-600 text-sm">
                    Units : {quantity(product._id)}
                  </div>
                  <div className="font-semibold text-gray-600 text-sm">
                  PIN Code: {subTotal(product._id, product.pPrice)}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div>No Request found</div>
        )}
      </div>
    </Fragment>
  );
};

export default CheckoutProducts;
