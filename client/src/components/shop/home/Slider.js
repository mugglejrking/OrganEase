import React, { Fragment, useEffect, useContext, useState } from "react";
import OrderSuccessMessage from "./OrderSuccessMessage";
import { HomeContext } from "./";
import { sliderImages } from "../../admin/dashboardAdmin/Action";
import { prevSlide, nextSlide } from "./Mixins";

const apiURL = process.env.REACT_APP_API_URL;

const Slider = (props) => {
  const { data, dispatch } = useContext(HomeContext);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    sliderImages(dispatch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      <div className="relative mt-16 bg-gray-100 overflow-hidden group">
        {data.sliderImages.length > 0 ? (
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full">
            <img
              className="w-full h-full object-cover transition-all duration-700 ease-in-out"
              src={`${apiURL}/uploads/customize/${data.sliderImages[slide].slideImage}`}
              alt="sliderImage"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                OrganEase
              </h1>
              <p className="text-white text-lg md:text-xl max-w-2xl mb-8 drop-shadow-md">
                Connecting donors and recipients with care and efficiency.
              </p>
              <a
                href="#shop"
                className="bg-yellow-700 hover:bg-yellow-800 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
              >
                Explore Organs
              </a>
            </div>
          </div>
        ) : (
          <div className="h-[400px] bg-gray-200 animate-pulse flex items-center justify-center">
            <span className="text-gray-400">Loading slider...</span>
          </div>
        )}

        {data?.sliderImages?.length > 0 ? (
          <>
            <button
              onClick={(e) =>
                prevSlide(data.sliderImages.length, slide, setSlide)
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-50 text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={(e) =>
                nextSlide(data.sliderImages.length, slide, setSlide)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-50 text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
              {data.sliderImages.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    slide === i ? "bg-white w-6" : "bg-white bg-opacity-50"
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
      <OrderSuccessMessage />
    </Fragment>
  );
};

export default Slider;
