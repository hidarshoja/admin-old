import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { errorMessage, successMessage } from "../utils/Toastiy";
import { ToastContainer } from "react-toastify";
import axiosClient from "../axios-client";

export default function WebHarvest() {
  const location = useLocation();
  const state = location.state;
  const users = useSelector((user) => user.user.value);
  
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const storedTimer = localStorage.getItem("timer");

    if (storedTimer !== null) {
      setTimer(parseInt(storedTimer, 10));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("timer", timer);
  }, [timer]);

  const handlSendOTP = async () => {
    setTimer(120);
    try {
      await axiosClient.post("/send-otp", {
        mobile: users.mobile,
      });

      successMessage("کد 5 رقمی برای شما ارسال شد");
     
    } catch (error) {
      console.error(error);

      errorMessage(error.response.data.message);
    }
  };

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div className="px-4 sm:px-6 lg:px-20">
  
      <div className="border rounded-lg p-2 lg:px-16 bg-slate-100">
        <div className="flex items-center justify-between w-full">
          <h3 className="w-1/2  block text-gray-700 text-lg font-bold mb-2 py-4 ">
            برداشت وب سرویس
          </h3>
          <h3 className="w-1/2  text-left pl-3 block text-gray-700 text-base font-bold mb-2 py-4 ">
            برداشت از حساب کیف پول {state}
          </h3>
        </div>
        <div>
          <div action="" className="py-8">
            <div className="w-full">
              <label
                htmlFor="services"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                بانک
              </label>
              <div className="mt-2">
                <select
                  id="services"
                  name="services"
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 px-1 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                >
                  <option value="1">ونداpos</option>
                  <option value="2">وندا درگاه</option>
                  <option value="3">پارسیان</option>
                  <option value="4">ملت</option>
                  <option value="5">رفاه</option>
                  <option value="6">کشاورزی</option>
                  <option value="7">بیت</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row w-full gap-3 mt-4">
              <div className="w-full lg:w-1/2">
                <label
                  htmlFor="price"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  مبلغ
                </label>
                <div className="mt-2">
                  <input
                    type="test"
                    name="price"
                    dir="ltr"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 pr-1 focus:ring-2 focus:ring-inset focus:ring-indigo-600 pl-2 sm:text-sm sm:leading-6"
                    placeholder=""
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <label
                  htmlFor="shaba"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  شبا مقصد
                </label>
                <div className="mt-2 relative">
                  <input
                    type="text"
                    name="shaba"
                    dir="ltr"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 pr-1 focus:ring-2 focus:ring-inset focus:ring-indigo-600 pl-14 sm:text-sm sm:leading-6"
                    placeholder=""
                  />
                  <div className="absolute left-0  border-r-2 top-0 py-1.5 px-3 rounded-l-md">
                    IR
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row w-full gap-3 mt-4">
              <div className="w-full lg:w-1/2">
                <label
                  htmlFor="otp"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  otp
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="otp"
                    dir="ltr"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 pr-1 focus:ring-2 focus:ring-inset focus:ring-indigo-600 pl-2 sm:text-sm sm:leading-6"
                    placeholder=""
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="mt-2">
                  <button
                    type="button"
                    name="shaba"
                    onClick={handlSendOTP}
                    disabled={timer > 0}
                    className={`mt-8 w-full xl:w-1/2 bg-green-600 text-white flex items-center justify-center rounded-md border-0 py-1.5 px-1 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 ${
                      timer > 0 ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    placeholder=""
                  >
                    دریافت کد
                    {timer > 0 && ` (${timer}s)`}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row w-full gap-3 mt-4">
              <div className="w-full lg:w-1/2">
                <div className="mt-2">
                  <button
                    type="text"
                    name="shaba"
                    className="mt-8 w-full  bg-red-500 text-white flex items-center justify-center rounded-md border-0 py-1.5  shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600  sm:text-sm sm:leading-6"
                    placeholder=""
                  >
                    {" "}
                    انصراف
                  </button>
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="mt-2">
                  <button
                    type="text"
                    name="shaba"
                    className="mt-8 w-full  bg-green-600 text-white flex items-center justify-center rounded-md border-0 py-1.5  shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600  sm:text-sm sm:leading-6"
                    placeholder=""
                  >
                    {" "}
                    ارسال
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
}
