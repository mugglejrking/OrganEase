import React, { Fragment, useContext } from "react";
import ProductCategoryDropdown from "./ProductCategoryDropdown";
import { HomeContext } from "./index";

const ProductCategory = (props) => {
  const { data, dispatch } = useContext(HomeContext);

  return (
    <Fragment>
      <div className="flex items-center space-x-6 font-medium">
        <div
          onClick={(e) =>
            dispatch({
              type: "categoryListDropdown",
              payload: !data.categoryListDropdown,
            })
          }
          className={`flex items-center space-x-2 cursor-pointer transition-colors duration-200 py-2 ${
            data.categoryListDropdown ? "text-yellow-700 border-b-2 border-yellow-700" : "text-gray-600 hover:text-yellow-700"
          }`}
        >
          <span className="text-sm md:text-base uppercase tracking-wider">
            Categories
          </span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${data.categoryListDropdown ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </div>
        
        <div
          onClick={(e) =>
            dispatch({
              type: "searchDropdown",
              payload: !data.searchDropdown,
            })
          }
          className={`flex items-center space-x-2 cursor-pointer transition-colors duration-200 py-2 ${
            data.searchDropdown ? "text-yellow-700 border-b-2 border-yellow-700" : "text-gray-600 hover:text-yellow-700"
          }`}
        >
          <span className="text-sm md:text-base uppercase tracking-wider">Search</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </div>

        <div
          onClick={(e) =>
            dispatch({
              type: "bloodGroupDropdown",
              payload: !data.bloodGroupDropdown,
            })
          }
          className={`flex items-center space-x-2 cursor-pointer transition-colors duration-200 py-2 ${
            data.bloodGroupDropdown ? "text-yellow-700 border-b-2 border-yellow-700" : "text-gray-600 hover:text-yellow-700"
          }`}
        >
          <span className="text-sm md:text-base uppercase tracking-wider">Blood Group</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${data.bloodGroupDropdown ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </div>
      </div>
      <div className="mt-4">
        <ProductCategoryDropdown />
      </div>
    </Fragment>
  );
};

export default ProductCategory;
