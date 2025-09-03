import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import axiosClient from "../axios-client";
import { ThreeCircles } from "react-loader-spinner";
import { errorMessage, successMessage } from "../utils/Toastiy";
import { ToastContainer } from "react-toastify";
import { changeDate } from "../utils/change-date";

export default function ReceiveGold() {
  const [data, setData] = useState(null); // جهت مقدار تیبل
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [people, setPepole] = useState([]);
  const navigate = useNavigate();
  const [textareaValue, setTextareaValue] = useState("");
  const [inputValues, setInputValues] = useState(people.map(() => ""));
  const location = useLocation();
  const state = location.state;
  const [selectedOption, setSelectedOption] = useState(""); // استیت برای ذخیره‌ی انتخاب کاربر
  const [selectedOptions, setSelectedOptions] = useState(
    Array(people.length).fill("")
  );
  const [status, setStatus] = useState(0);
  const [isChange, setIsChange] = useState(true);
  const [loading, setLoading] = useState(true)

  const handleChange = (event) => {
    setSelectedOption(event.target.value); // ذخیره‌ی انتخاب کاربر در استیت
  };
  let BoxDashboardItem = [
    {
      id: 1,

      title: "کیف پول ریالی POS",
      price: 100000,
    },
    {
      id: 2,

      title: "کیف پول درگاه اینترنتی",
      price: 300000,
    },
    {
      id: 3,

      title: "کیف ریالی حساب",
      price: 180000,
    },
    {
      id: 4,

      title: "کیف ریالی چک",
      price: 500000,
    },
    {
      id: 5,

      title: "کیف ریالی VIP",
      price: 1100000,
    },
    {
      id: 6,

      title: "کیف پول کارت",
      price: 1800000,
    },
    {
      id: 7,

      title: "تتر",
      price: 100000,
      unit: "USDT",
    },
    {
      id: 8,

      title: "رمز ارز",
      price: 300000,
      unit: "(BTC)",
    },
    {
      id: 9,

      title: " ریالی",
      price: 180000,
      unit: "ریال",
    },
    {
      id: 10,

      title: " طلا",
      price: 5,
      unit: "گرم",
    },
  ];

 



  const closeModal = () => {
    setIsModalOpen(false);
    setTextareaValue("");
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await axiosClient.get(
          "admin/transactions?f[related_to]=11"
        );
        setPepole(response.data.data);
       
        setLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [isChange]);



  const toggleModal = (id) => {
    setSelectedId(id);
    setModalOpen(!modalOpen);
  };

  const selectedItem = BoxDashboardItem.find((item) => item.id === state);

  const title = selectedItem ? selectedItem.title : "";





  const [reject, setReject] = useState("");


const changeStatus = (event, id) => {
  const newStatus = event.target.value;
  setPepole(prevData =>
      prevData.map(row =>
          row.id === id ? { ...row, status: newStatus } : row
      )
  );
  setStatus(event.target.value)
};

const handleSubmit = async (id, index) => {
  try {
    let postData = {};
  

    if (status != 100) {
      postData = {
        status: +status, // -100,100
        ext: {
          reject_reason: reject,
        },
      };
    } else {
      postData = {
        status: +status, // -100,100
      };
    }


    const response = await axiosClient.put(
      `/admin/transactions/${id}/confirm`,
      postData
    );

    
    successMessage("عملیات با موفقیت انجام شد");
    setTimeout(() => {
      setIsChange(!isChange);
    }, 2000);
  } catch (error) {
    console.error("Error sending data:", error);
    errorMessage(error.response.data.message);
  }
};




  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ThreeCircles
          visible={true}
          height="100"
          width="100"
          color="#4fa94d"
          ariaLabel="three-circles-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    )
  }
  return (
    <div className="px-4 sm:px-6 lg:px-8">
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
      <div>
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          در خواست های تبدیل {title}
        </h1>
      </div>
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="py-4 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
                    >
                      تاریخ
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      ساعت
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      نام درخواست کننده
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      کیف پول مقصد
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      کیف پول مبدا
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      مبلغ
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      توضیحات
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      علت رد درخواست
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      نتیجه
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {people.map((person, index) =>{
                   if (person.status !== 100 && person.status !== -100) {
                   
                      return(
                    <tr key={person.id}>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center w-36">
                        {changeDate(person.created_at).datePart}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {changeDate(person.created_at).timePart}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                        {person.transactionable.user.name} {person.transactionable.user.lastname} 
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                        {person.asset.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                        {person.ext.swap?.convert_to}
                       
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                  {new Intl.NumberFormat('fa-IR').format(person.amount)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                        <span
                          onClick={setModalOpen}
                          className="text-blue-500 cursor-pointer"
                        >
                          توضیحات
                        </span>
                      </td>
                      

                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <textarea name="reject" id="" cols="20" rows="3" className="border border-gray-500 rounded p-3 " 
                                  onChange={(e) => setReject(e.target.value)}></textarea>
                      </td>

                      <td className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                        <select
                           value={person.status}
                           onChange={(event) =>
                               changeStatus(event,person.id)
                           }
                          name="payment_method"
                          className="border border-1 border-gray-300 rounded-lg w-24 outline-none"
                        >
                           <option value="-100" selected={person.status == -100}>رد شده</option>
                          <option value="0" selected={person.status == 0}>در انتظار بررسی</option>
                          <option value="10" selected={person.status == 10}>درصف بانک</option>
                          <option value="100" selected={person.status == 100}>تایید شده</option>
                        </select>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <span
                                className="px-2 py-1 rounded-lg bg-green-500 text-white cursor-pointer"
                                onClick={() => handleSubmit(person.id , index)}
                              >
                                ثبت
                       </span>
                      </td>

                     

                      <td className="px-3 py-4 text-sm text-gray-500 text-center">
                        <div>
                          {modalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50  flex justify-center items-center">
                              <div className="bg-white py-4 px-4 rounded-lg w-3/4 md:w-2/4 mx-auto">
                                <div className="flex items-center justify-end w-full pb-5">
                                  <button
                                    onClick={() => toggleModal(person.id)}
                                    className="w-6 h-6 cursor-pointer rounded-full bg-slate-800 text-white flex items-center justify-center"
                                  >
                                    x
                                  </button>
                                </div>
                                <p className="py-8">{person.des}</p>
                              </div>
                            </div>
                          )}
                          {isModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50  flex justify-center items-center">
                              <div className="bg-white py-4 px-4 rounded-lg w-3/4 md:w-2/4 mx-auto">
                                <div className="flex items-center justify-end w-full pb-5">
                                  <div className="flex items-center justify-between w-full">
                                    <h3 className="text-color1 text-base font-semibold">
                                      توضیحات وارد کنید
                                    </h3>
                                    <span
                                      className="close cursor-pointer text-xl"
                                      onClick={closeModal}
                                    >
                                      &times;
                                    </span>
                                  </div>
                                </div>
                                <textarea
                                  value={textareaValue}
                                  onChange={handleChange}
                                  className="w-full min-h-28 border border-1 border-gray-300 rounded-lg outline-none p-2 text-sm"
                                  placeholder="توضیحات خود را وارد کنید ..."
                                ></textarea>
                                <div className="flex items-center justify-end">
                                  <button className=" bg-green-500 py-1 px-3 mt-5 rounded-lg text-sm text-color3">
                                    ذخیره و ارسال
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                      
                     
                      <div>
                        {/* {modalOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-50  flex justify-center items-center">
                          <div className="bg-white py-4 px-4 rounded-lg w-3/4 md:w-2/4 mx-auto">
                            <div className="flex items-center justify-end w-full pb-5">
                              <button
                                onClick={() => toggleModal(person.id)}
                                className="w-6 h-6 cursor-pointer rounded-full bg-slate-800 text-white flex items-center justify-center"
                              >
                                x
                              </button>
                            </div>
                            <p className="py-8">{person.dic}</p>
                          </div>
                        </div>
                      )}
                      {isModalOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-50  flex justify-center items-center">
                          <div className="bg-white py-4 px-4 rounded-lg w-3/4 md:w-2/4 mx-auto">
                            <div className="flex items-center justify-end w-full pb-5">
                              <div className="flex items-center justify-between w-full">
                                <h3 className="text-color1 text-base font-semibold">
                                  توضیحات وارد کنید
                                </h3>
                                <span
                                  className="close cursor-pointer text-xl"
                                  onClick={closeModal}
                                >
                                  &times;
                                </span>
                              </div>
                            </div>
                            <textarea
                              value={textareaValue}
                              onChange={handleChange}
                              className="w-full min-h-28 border border-1 border-gray-300 rounded-lg outline-none p-2 text-sm"
                              placeholder="توضیحات خود را وارد کنید ..."
                            ></textarea>
                            <div className="flex items-center justify-end">
                              <button className=" bg-green-500 py-1 px-3 mt-5 rounded-lg text-sm text-color3">
                                ذخیره و ارسال
                              </button>
                            </div>
                          </div>
                        </div>
                      )} */}
                      </div>
                    </tr>) }
                      })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col md:flex-row gap-3 items-center justify-end py-10">
        <button
          onClick={() => navigate("/")}
          className="w-2/3 md:w-1/6 py-1 bg-red-500 hover:bg-red-800 rounded-lg text-color3"
        >
          انصراف
        </button>
        <button
          onClick={handleSubmit}
          className="w-2/3 md:w-1/6 py-1 bg-green-500 hover:bg-green-800 rounded-lg text-color3"
        >
          ثبت
        </button>
      </div>
    </div>
  );
}
