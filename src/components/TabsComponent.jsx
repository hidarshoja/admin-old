import { useState, useEffect } from "react";
import { Switch } from "@headlessui/react";

import UserBox1 from "./UserBox1";
import UserBox2 from "./UserBox2";
import UserBox3 from "./UserBox3";
import axiosClient from "../axios-client";
import {  toast } from "react-hot-toast";
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const numberWithCommas = (x) => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const separateDigits = (value) => {
  const numericValue = value.replace(/\D/g, "");
  const formattedValue = numericValue.replace(/(\d{4})(?=\d)/g, "$1-");
  return formattedValue;
};

const getDigitsOnly = (input) => {
  return input.replace(/\D/g, ""); // حذف همه‌ی کاراکترهای غیر عددی
};

export default function TabsComponent({ trueKeys, setFormAssets, formAssets }) {
  const [activeTab, setActiveTab] = useState(trueKeys[0]);
  const [enabled, setEnabled] = useState(false);
  {
    /* تیبل2   */
  }
  const [enabled2, setEnabled2] = useState(false);

  const [value, setValue] = useState("");
  const [inputValue, setInputValue] = useState("");

  // یوزر باکس 1
  const location = new URLSearchParams(window.location.search);
  const [people, setPeople] = useState([]);
  const [userId, setUserId] = useState(0);
  const [userId1, setUserId1] = useState(0);
  const [userId2, setUserId2] = useState(0);
  const [loading, setLoading] = useState(true);
  const [share, setShare] = useState([]);
  const [pri, setPri] = useState(0);


  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await axiosClient.get("/admin/users");
        setPeople(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []);

  const handleInputChange = (event) => {
    const value = event.target.value.replace(/\D/g, "");
    const formattedValue = numberWithCommas(value);
    setInputValue(formattedValue);
  };

  const handleChange = (event) => {
    // محدود کردن طول به 16 رقم
    if (event.target.value.length <= 19) {
      setValue(separateDigits(event.target.value));
    }
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };
  let tabId;
  switch (activeTab) {
    case "حساب":
      tabId = 3;
      break;
    case "درگاه":
      tabId = 2;
      break;
    case "کارت":
      tabId = 6;
      break;
    case "Vip":
      tabId = 5;
      break;
    case "pos":
      tabId = 1;
      break;
    case "چک":
      tabId = 4;
      break;
    default:
      // اگر مقدار activeTab با شرایط مطابقت نداشت، مقدار پیش‌فرض را قرار دهید
      tabId = -1;
  }
  const [btnLoading, setBtnLoading] = useState(false);

  const handleClickSave = async () => {
    setBtnLoading(true);
    // Check if asset_id already exists

    const assetExists = formAssets.some(item => item.asset_id === tabId);
    if (assetExists) {
      toast.error('کیف پول قبلا ثبت شده است');
      setBtnLoading(false);
      return;
    }

    const dayPriceElement = document.getElementById("dayPrice");
    const maxWithdrawValue = numberWithCommas(dayPriceElement.value).replace(
      /,/g,
      ""
    ); // حذف همه‌ی کاماها

    const formattedCardNumber = getDigitsOnly(value);

    const formData = {
      asset_id: tabId,
      cashin_fee: document.getElementById("Percent").value,
      cashout_fee: document.getElementById("Wage").value,
      net_cashin_fee: document.getElementById("cashinIn").value,
      net_cashout_fee: document.getElementById("cashoutCost").value,
      wtw: enabled ? 1 : 0,
      wtw_fee: enabled ? document.getElementById("bagWallet").value : 0,
      max_withdraw: maxWithdrawValue,
      card_number: formattedCardNumber,
      share_fees: share,
    };

    if (
      formData.cashin_fee > 101 ||
      formData.net_cashin_fee > 101 ||
      formData.net_cashout_fee > 101 ||
      formData.wtw_fee > 101
    ) {
      toast.error("درصد بیشتر از 100 نیست");
      setBtnLoading(false);
      return;
    }

    if (
      formData.cashin_fee.length == 0  ||
      formData.net_cashin_fee.length == 0 ||
      formData.net_cashout_fee.length == 0 ||
      formData.wtw_fee.length == 0 ||
      formData.max_withdraw.length == 0 
    ) {
      toast.error("تمامی موارد را کامل کنید");
      setBtnLoading(false);
      return;
    }

    if (formAssets.length > 0) {
      formAssets.map((item, index) => {
        if (item.asset_id === formData.asset_id) {
          formAssets[index] = formData;
        } else {
          setFormAssets((perv) => [...perv, formData]);
        }
      });
    } else {
      setFormAssets((perv) => [...perv, formData]);
    }
    toast.success('کیف پول با موفقیت ثبت شد')
    setBtnLoading(false);
  };



  const handleShare = async (e, fee_type, priority) => {

    const name = e.target.name
    const newEntery = {
      asset_id: tabId,
      fee_type,
      des_user_id: userId1,
      percent: e.target.value,
      name,
      priority
    }


    if (share.length > 0) {
      const index = share.findIndex(item => item.name === name);
      if (index !== -1) {
        share[index] = newEntery
      } else {
        setShare((perv) => [
          ...perv,
          newEntery
        ]);
      }

    } else {

      setShare((perv) => [
        ...perv,
        newEntery
      ]);

    }

  };

  // des_user_id: userId,

  useEffect(() => {
    if (pri > 0) {
      share.map((item, index) => {
        if (item.priority == pri) {
          share[index].des_user_id = userId
        }
      })
    }
  }, [userId])


  return (
    <div>
      <h2 className="block text-gray-700 text-lg font-bold mt-2 py-4 ">
        تب‌ها
      </h2>
      <div className="flex flex-col md:flex-row gap-3 border border-1 border-gray-200 p-2 rounded-sm shadow-md">
        <div className="tab-list flex md:flex-col flex-wrap w-full md:w-1/6 border border-1 border-gray-200 p-2 rounded-sm shadow-sm">
          {trueKeys?.map((name) => (
            <div
              key={name}
              className={`cursor-pointer p-2 rounded-md tab ${activeTab === name ? "active" : ""
                }`}
              onClick={() => handleTabClick(name)}
            >
              {name}
            </div>
          ))}
        </div>
        <div className="tab-content w-full md:w-5/6 border border-1 border-gray-200 p-5 rounded-sm shadow-md">
          <div>
            <h3 className="block text-gray-700 text-lg font-bold py-4">{`محتوای تب ${activeTab}`}</h3>

            <div>
              <div className="flex flex-col gap-2 md:flex-row items-center justify-between mt-3">
                <div className="mb-4 w-full md:w-1/2">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="Percent"
                  >
                    درصد cashin
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="Percent"
                    type="number"
                    placeholder=" به درصد وارد کنید"
                  />
                </div>
                <div className="mb-4 w-full md:w-1/2">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="Wage"
                  >
                    کار مزد cashout
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="Wage"
                    type="number"
                    placeholder="کارمزد را وارد کنید"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2 md:flex-row items-center justify-between mt-3">
                <div className="mb-4 w-full md:w-1/2">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="Percent"
                  >
                    هزینه شبکه cashin
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="cashinIn"
                    type="number"
                    placeholder=" به درصد وارد کنید"
                  />
                </div>
                <div className="mb-4 w-full md:w-1/2">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="Wage"
                  >
                    هزینه شبکه cashout
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="cashoutCost"
                    type="number"
                    placeholder="کارمزد را به درصد کنید"
                  />
                </div>
              </div>
              <div
                dir="ltr"
                className="flex  flex-col-reverse md:flex-row  items-center gap-3 justify-end mt-2"
              ></div>

              <div>
                <div
                  className="w-full flex-row-reverse  mt-5 flex items-center gap-3 justify-between"
                  dir="ltr"
                >
                  <div className="flex flex-col gap-2  md:w-1/2 items-end justify-between">
                    <h3 className=" text-gray-700 text-sm font-bold">
                      کیف پول به کیف پول
                    </h3>
                    <div>
                      <Switch
                        checked={enabled}
                        onChange={() => setEnabled((prev) => !prev)}
                        className={classNames(
                          enabled ? "bg-indigo-600" : "bg-gray-200",
                          "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                        )}
                      >
                        <span className="sr-only">Use setting</span>
                        <span
                          className={classNames(
                            enabled ? "translate-x-5" : "translate-x-0",
                            "pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
                          )}
                        >
                          <span
                            className={classNames(
                              enabled
                                ? "opacity-0 duration-100 ease-out"
                                : "opacity-100 duration-200 ease-in",
                              "absolute inset-0 flex h-full w-full items-center justify-center transition-opacity"
                            )}
                            aria-hidden="true"
                          >
                            <svg
                              className="h-3 w-3 text-gray-400"
                              fill="none"
                              viewBox="0 0 12 12"
                            >
                              <path
                                d="M4 8l2-2m0 0l2-2M6 6L4 4m2 2l2 2"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span
                            className={classNames(
                              enabled
                                ? "opacity-100 duration-200 ease-in"
                                : "opacity-0 duration-100 ease-out",
                              "absolute inset-0 flex h-full w-full items-center justify-center transition-opacity"
                            )}
                            aria-hidden="true"
                          >
                            <svg
                              className="h-3 w-3 text-indigo-600"
                              fill="currentColor"
                              viewBox="0 0 12 12"
                            >
                              <path d="M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" />
                            </svg>
                          </span>
                        </span>
                      </Switch>
                    </div>
                  </div>
                  {enabled && (
                    <div dir="rtl">
                      <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="customer"
                      >
                        کارمزد کیف به کیف
                      </label>
                      <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="bagWallet"
                        type="number"
                        placeholder="کارمزد کیف به کیف"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div
                className={`harvest ${["bitcoin", "usdt", "vip", "طلای آب شده", "سکه"].includes(
                  activeTab
                )
                  ? "hidden"
                  : ""
                  }`}
              >
                <div className="mb-4 mt-5 w-full">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="dayPrice"
                  >
                    سقف برداشت به ریال(روزانه)
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="dayPrice"
                    type="text" // اینجا از نوع متن استفاده کنید تا کاربران قادر به وارد کردن اعداد باشند
                    value={inputValue}
                    placeholder="سقف برداشت را وارد کنید"
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div>
                <div className="mb-4 mt-5 w-full">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="Percent"
                  >
                    شماره کارت (اختیاری)
                  </label>

                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    type="text"
                    value={value}
                    onChange={handleChange}
                    maxLength={19} // حداکثر طول مجاز (4 رقم + 3 فاصله)
                    dir="ltr"
                  />
                </div>
                <div>
                  {/* تیبل   */}
                  <div
                    className="w-full flex-col mt-5 flex  gap-3 items-end"
                    dir="ltr"
                  >
                    <div className="flex flex-col gap-2 md:w-1/2 items-end justify-between">
                      <h3 className=" text-gray-700 text-sm font-bold">
                        مقدار سهم
                      </h3>
                      <div className="flex items-center justify-between w-full flex-row-reverse">
                        <Switch
                          checked={enabled2}
                          onChange={() => setEnabled2((prev) => !prev)}
                          className={classNames(
                            enabled2 ? "bg-indigo-600" : "bg-gray-200",
                            "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                          )}
                        >
                          <span className="sr-only">Use setting</span>
                          <span
                            className={classNames(
                              enabled2 ? "translate-x-5" : "translate-x-0",
                              "pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
                            )}
                          >
                            <span
                              className={classNames(
                                enabled2
                                  ? "opacity-0 duration-100 ease-out"
                                  : "opacity-100 duration-200 ease-in",
                                "absolute inset-0 flex h-full w-full items-center justify-center transition-opacity"
                              )}
                              aria-hidden="true"
                            >
                              <svg
                                className="h-3 w-3 text-gray-400"
                                fill="none"
                                viewBox="0 0 12 12"
                              >
                                <path
                                  d="M4 8l2-2m0 0l2-2M6 6L4 4m2 2l2 2"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                            <span
                              className={classNames(
                                enabled2
                                  ? "opacity-100 duration-200 ease-in"
                                  : "opacity-0 duration-100 ease-out",
                                "absolute inset-0 flex h-full w-full items-center justify-center transition-opacity"
                              )}
                              aria-hidden="true"
                            >
                              <svg
                                className="h-3 w-3 text-indigo-600"
                                fill="currentColor"
                                viewBox="0 0 12 12"
                              >
                                <path d="M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" />
                              </svg>
                            </span>
                          </span>
                        </Switch>
                        <div>
                          {/* {enabled2 && (
                            <img
                              src="/img/refresh1.png"
                              alt="refresh"
                              onClick={handleRefreshClick}
                              className="w-10 rounded-full h-10 cursor-pointer"
                            />
                          )} */}
                        </div>
                      </div>
                    </div>
                    <div className="w-full">
                      {enabled2 && (
                        <div dir="rtl" className="w-full px-1">
                          <table className="hidden md:inline-block w-full border-collapse">
                            <thead>
                              <tr className="text-[#333] text-[13px]">
                                <th className="w-[10%] border p-1">#</th>
                                <th className="w-[30%] border p-1 text-black cursor-pointer">

                                  درصد کیف اول

                                </th>
                                <th className="w-[30%] border p-1 text-black cursor-pointer">

                                  افزودن درصد کیف دوم

                                </th>
                                <th className="w-[30%] border p-1 text-black cursor-pointer">

                                  افزودن درصد کیف سوم

                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                  cashin
                                </td>
                                <td className="border p-1">
                                  <input
                                    type="text"
                                    name="cashin1"
                                    onBlur={(e) => handleShare(e, 1, 1)}
                                    className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                    dir="ltr"
                                  />
                                </td>
                                <td className="border p-1">
                                  <input
                                    type="text"
                                    name="cashin2"
                                    className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                    onBlur={(e) => handleShare(e, 1, 2)}
                                    dir="ltr"
                                  />
                                </td>
                                <td className="border p-1">
                                  <input
                                    type="text"
                                    name="cashin3"
                                    className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                    onBlur={(e) => handleShare(e, 1, 3)}
                                    dir="ltr"
                                  />
                                </td>
                              </tr>
                              <tr>
                                <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                  cashout
                                </td>
                                <td className="border p-1">
                                  <input
                                    type="text"
                                    name="cashout1"
                                    className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                    dir="ltr"
                                    onBlur={(e) => handleShare(e, 2, 1)}
                                  />
                                </td>
                                <td className="border p-1">
                                  <input
                                    type="text"
                                    name="cashout2"
                                    className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                    dir="ltr"
                                    onBlur={(e) => handleShare(e, 2, 2)}
                                  />
                                </td>
                                <td className="border p-1">
                                  <input
                                    type="text"
                                    name="cashout3"
                                    className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                    dir="ltr"
                                    onBlur={(e) => handleShare(e, 2, 3)}
                                  />
                                </td>
                              </tr>
                              <tr>
                                <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                  {" "}
                                  ایدی کاربر
                                </td>
                                <td className="border p-1">
                                  <UserBox1
                                    setUserId={setUserId}
                                    setPri={setPri}
                                    people={people}
                                  />
                                </td>
                                <td className="border p-1">
                                  <UserBox2
                                    setUserId={setUserId}
                                    people={people}
                                    setPri={setPri}
                                  />
                                </td>
                                <td className="border p-1">
                                  <UserBox3
                                    setUserId={setUserId}
                                    setPri={setPri}
                                    people={people}
                                  />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="flex md:hidden">
                            <div className="border border-gray-300 rounded-md w-full h-auto py-1 px-0.5">
                              <table className="w-full border-collapse">
                                <thead>
                                  <tr className="text-[#333] text-[13px]">
                                    <th className="w-[20%] border p-1">#</th>
                                    <th className="w-[80%] border p-1">
                                      درصد کیف اول
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      cashin
                                    </td>
                                    <td className="border p-1">
                                      <input
                                        type="text"
                                        className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                        dir="ltr"
                                      />
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      cashout
                                    </td>
                                    <td className="border p-1">
                                      <input
                                        type="text"
                                        className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                        dir="ltr"
                                      />
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      {" "}
                                      ایدی کاربر
                                    </td>
                                    <td className="border p-1">
                                      <UserBox1
                                        setUserId={setUserId}
                                        people={people}
                                      />
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                              <table className="w-full border-collapse mt-3">
                                <thead>
                                  <tr className="text-[#333] text-[13px]">
                                    <th className="w-[20%] border p-1">#</th>
                                    <th className="w-[80%] border p-1">
                                      درصد کیف دوم
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      cashin
                                    </td>
                                    <td className="border p-1">
                                      <input
                                        type="text"
                                        className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                        dir="ltr"
                                      />
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      cashout
                                    </td>
                                    <td className="border p-1">
                                      <input
                                        type="text"
                                        className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                        dir="ltr"
                                      />
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      {" "}
                                      ایدی کاربر
                                    </td>
                                    <td className="border p-1">
                                      <UserBox1
                                        setUserId={setUserId1}
                                        people={people}
                                      />
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                              <table className="w-full border-collapse mt-3">
                                <thead>
                                  <tr className="text-[#333] text-[13px]">
                                    <th className="w-[20%] border p-1">#</th>
                                    <th className="w-[80%] border p-1">
                                      درصد کیف سوم
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      cashin
                                    </td>
                                    <td className="border p-1">
                                      <input
                                        type="text"
                                        className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                        dir="ltr"
                                      />
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      cashout
                                    </td>
                                    <td className="border p-1">
                                      <input
                                        type="text"
                                        className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                        dir="ltr"
                                      />
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                      {" "}
                                      ایدی کاربر
                                    </td>
                                    <td className="border p-1">
                                      <UserBox1
                                        setUserId={setUserId2}
                                        people={people}
                                      />
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  {/* انتهای تیبل */}
                </div>
                <div className="flex gap-2 mt-5 items-center justify-end">
                  <button
                    onClick={handleClickSave}
                    className="flex items-center justify-center w-1/2 md:w-1/4 bg-green-500 rounded-lg py-2 text-color3 hover:bg-green-700 disabled:bg-green-300"
                    disabled={btnLoading}
                  >
                    ذخیره
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
