import { Switch } from "@headlessui/react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axiosClient from "../axios-client";
import { errorMessage, successMessage } from "../utils/Toastiy";
import UserBox from "./UserBox";
import UserBox1 from "./UserBox1";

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
  return input?.replace(/\D/g, ""); // حذف همه‌ی کاراکترهای غیر عددی
};

export default function TabsComponentEdit({ trueKeys, setFormAssets, assets }) {
  const [activeTab, setActiveTab] = useState(trueKeys[0]);
  const location = useLocation();
  const person = location.state;
  const [enabled, setEnabled] = useState(false);
  const [people, setPeople] = useState([]);
  const [value, setValue] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [enabled2, setEnabled2] = useState(false);
  const [userId, setUserId] = useState(0);
  const [userId1, setUserId1] = useState(0);
  const [userId2, setUserId2] = useState(0);
  const [share, setShare] = useState([]);
  const [shareFee, setShareFee] = useState([]);
  const [disabledButtons, setDisabledButtons] = useState([]);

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
  const [pivot, setPivot] = useState();

  const handleRefreshClick = () => {
    setShare([]);
    setShareFee([]);
    setDisabledButtons([]);
  };

  useEffect(() => {
    for (const piv of assets) {
      if (piv.id) {
        setPivot(piv.pivot);
        setInputValue(piv.pivot.max_withdraw);
        setValue(piv.pivot.card_number);
        if (piv.pivot.wtw === 1) {
          setEnabled(true);
        } else {
          setEnabled(false);
        }
        break; // Exit the loop when the condition is met
      } else {
        setPivot({});
        setInputValue("");
        setValue("");
        setEnabled(false);
      }
    }
  }, []);

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
    for (const piv of assets) {
      if (tabName === piv.name) {
        setPivot(piv.pivot);
        setInputValue(piv.pivot.max_withdraw);
        setValue(piv.pivot.card_number);
        if (piv.pivot.wtw === 1) {
          setEnabled(true);
        } else {
          setEnabled(false);
        }
        break; // Exit the loop when the condition is met
      } else {
        setPivot({});
        setInputValue("");
        setValue("");
        setEnabled(false);
      }
    }
  };

  let tabId;
  switch (activeTab) {
    case "کیف ریالی حساب":
      tabId = 3;
      break;
    case "کیف پول درگاه اینترنتی":
      tabId = 2;
      break;
    case "کیف پول کارت":
      tabId = 6;
      break;
    case "کیف ریالی VIP":
      tabId = 5;
      break;
    case "کیف پول ریالی POS":
      tabId = 1;
      break;
    case "کیف ریالی چک":
      tabId = 4;
      break;
    default:
      // اگر مقدار activeTab با شرایط مطابقت نداشت، مقدار پیش‌فرض را قرار دهید
      tabId = -1;
  }

  const handleClickSave = async () => {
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
      card_number: formattedCardNumber ?? null,
    };

    if (
      formData.cashin_fee > 101 ||
      formData.net_cashin_fee > 101 ||
      formData.net_cashout_fee > 101 ||
      formData.wtw_fee > 101
    ) {
      errorMessage("درصد بیشتر از 100 نیست");
      return;
    }

    setFormAssets((perv) => [...perv, formData]);
    successMessage("کیف پول ثبت شد");
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axiosClient.get("/admin/users/" + person.id);
        const shareFees = response.data.data.share_fees;
        setShare(shareFees);
       
        setDestUserIds([
          ...new Set((shareFees ?? []).map((x) => x.des_user_id)),
        ]);
      } catch (error) {
        console.log(error);
      }
    };

    fetch();
  }, []);

  const shareGroupedByFeeType = Object.groupBy(share, (x) => x.fee_type);
  // const shareGroupedByDesUserId = Object.keys(
  //   Object.groupBy(share, (x) => x.des_user_id)
  // );
  console.log("shareGroupedByFeeType", shareGroupedByFeeType[1]);

  const [destUserIds, setDestUserIds] = useState([]);

  return (
    <div>
      <h2 className="block text-gray-700 text-lg font-bold mt-2 py-4 ">
        تب‌ها
      </h2>
      <div className="flex flex-col md:flex-row gap-3 border border-1 border-gray-200 p-2 rounded-sm shadow-md">
        <div className="tab-list flex md:flex-col flex-wrap w-full md:w-2/6 border border-1 border-gray-200 p-2 rounded-sm shadow-sm">
          {trueKeys?.map((name) => (
            <div
              key={name}
              className={`cursor-pointer p-2 rounded-md tab ${
                activeTab === name ? "active" : ""
              }`}
              onClick={() => handleTabClick(name)}
            >
              {name}
            </div>
          ))}
        </div>
        <div className="tab-content w-full md:w-4/6 border border-1 border-gray-200 p-5 rounded-sm shadow-md">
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
                    defaultValue={pivot?.cashin_fee}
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
                    defaultValue={pivot?.cashout_fee}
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
                    defaultValue={pivot?.net_cashin_fee}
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
                    defaultValue={pivot?.net_cashout_fee}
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
                  <div className="flex flex-col gap-2 md:w-1/2 items-end justify-between">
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
                        defaultValue={enabled ? pivot.wtw_fee : ""}
                        placeholder="کارمزد کیف به کیف"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div
                className={`harvest ${
                  ["bitcoin", "usdt", "vip", "طلای آب شده", "سکه"].includes(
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
                    defaultValue={value}
                    onChange={handleChange}
                    maxLength={19} // حداکثر طول مجاز (4 رقم + 3 فاصله)
                    dir="ltr"
                  />
                </div>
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
                        {enabled2 && (
                          <img
                            src="/img/refresh1.png"
                            alt="refresh"
                            onClick={handleRefreshClick}
                            className="w-10 rounded-full h-10 cursor-pointer"
                          />
                        )}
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
                              <th className="w-[30%] border p-1 text-white cursor-pointer">
                                <button
                                  className={`w-full py-1 ${
                                    disabledButtons.includes(0)
                                      ? "bg-gray-300 cursor-not-allowed"
                                      : "bg-green-600 hover:bg-green-400"
                                  }`}
                                  onClick={() => handleFee([0, 1], 0)}
                                  disabled={disabledButtons.includes(0)}
                                >
                                  افزودن درصد کیف اول
                                </button>
                              </th>
                              <th className="w-[30%] border p-1 text-white cursor-pointer">
                                <button
                                  className={`w-full py-1 ${
                                    disabledButtons.includes(1)
                                      ? "bg-gray-300 cursor-not-allowed"
                                      : "bg-green-600 hover:bg-green-400"
                                  }`}
                                  onClick={() => handleFee([2, 3], 1)}
                                  disabled={disabledButtons.includes(1)}
                                >
                                  افزودن درصد کیف دوم
                                </button>
                              </th>
                              <th className="w-[30%] border p-1 text-white cursor-pointer">
                                <button
                                  className={`w-full py-1 ${
                                    disabledButtons.includes(2)
                                      ? "bg-gray-300 cursor-not-allowed"
                                      : "bg-green-600 hover:bg-green-400"
                                  }`}
                                  onClick={() => handleFee([4, 5], 2)}
                                  disabled={disabledButtons.includes(2)}
                                >
                                  افزودن درصد کیف سوم
                                </button>
                              </th>
                            </tr>
                          </thead>

                          <tbody>
                            {/* {Object.keys(shareGroupedByFeeType).map(
                              (item, index  ) => {
                                console.log(
                                  "item",
                                  shareGroupedByFeeType[item]
                                );
                                return (
                                  <>
                                    <tr key={item.id}>
                                      <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                        {index ? "cache in" : "cache out"}
                                   
                                      </td>
                                     
                                      {shareGroupedByFeeType[item].map((x) => (
                                        <td className="border p-1" key={x.id}>
                                          <input
                                            value={x.percent}
                                            type="text"
                                            onBlur={(e) =>
                                              handleShare(e, x.fee_type)
                                            }
                                            className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                            dir="ltr"
                                          />
                                        </td>
                                      ))}
                                    </tr>
                                  </>
                                );
                              }
                            )} */}
                            <tr>
                              <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                Cash In
                              </td>
                              {[...Array(3)].map((_, index) => (
                                <td
                                  className="border p-1"
                                  key={`cashIn_${index}`}
                                >
                                  <input
                                    value={
                                      shareGroupedByFeeType.fee_type_label?.[index]?.percent || ""
                                    }
                                    type="text"
                                    onBlur={(e) => handleShare(e, "cashIn")}
                                    className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                    dir="ltr"
                                  />
                                </td>
                              ))}
                            </tr>
                            <tr>
                              <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                Cash Out
                              </td>
                              {[...Array(3)].map((_, index) => (
                                <td
                                  className="border p-1"
                                  key={`cashOut_${index}`}
                                >
                                  <input
                                    value={
                                      shareGroupedByFeeType.cashOut?.[index]
                                        ?.percent || ""
                                    }
                                    type="text"
                                    onBlur={(e) => handleShare(e, "cashOut")}
                                    className="w-full border rounded-md[10px] text-[#333] py-0.5 px-1"
                                    dir="ltr"
                                  />
                                </td>
                              ))}
                            </tr>

                            {/* <tr>
                              
                             
                              <td className="border p-1">
                                <input
                                  type="text"
                                  className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                  onMouseOut={(e) => handleShare(e, 1)}
                                  dir="ltr"
                                />
                              </td>
                              <td className="border p-1">
                                <input
                                  type="text"
                                  className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                  onMouseOut={(e) => handleShare(e, 1)}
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
                                  onMouseOut={(e) => handleShare(e, 2)}
                                />
                              </td>
                              <td className="border p-1">
                                <input
                                  type="text"
                                  className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                  dir="ltr"
                                  onMouseOut={(e) => handleShare(e, 2)}
                                />
                              </td>
                              <td className="border p-1">
                                <input
                                  type="text"
                                  className="w-full border rounded-md text-sm text-[#333] py-0.5 px-1"
                                  dir="ltr"
                                  onMouseOut={(e) => handleShare(e, 2)}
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
                                  onClick={(e) => handleShare(e, userId)}
                                />
                              </td>
                              <td className="border p-1">
                                <UserBox2
                                  setUserId={setUserId}
                                  people={people}
                                  onClick={(e) => handleShare(e, userId)}
                                />
                              </td>
                             
                            </tr> */}
                            <tr>
                              <td className="border p-1 text-[11px] xl:text-sm font-semibold text-[#333] text-center">
                                {" "}
                                ایدی کاربر
                              </td>
                              <td className="border p-1">
                                <UserBox1
                                  setUserId={setUserId}
                                  people={people}
                                  onClick={(e) => handleShare(e, userId)}
                                />
                              </td>
                              <td className="border p-1">
                                <UserBox
                                  setUserId={setUserId}
                                  people={people}
                                  onClick={(e) => handleShare(e, userId)}
                                />
                              </td>
                              <td className="border p-1">
                                <UserBox
                                  setUserId={setUserId}
                                  people={people}
                                  onClick={(e) => handleShare(e, userId)}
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
                <div className="flex gap-2 mt-5 items-center justify-end">
                  <button
                    onClick={handleClickSave}
                    className="flex items-center justify-center w-1/2 md:w-1/4 bg-green-500 rounded-lg py-2 text-color3 hover:bg-green-700"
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
