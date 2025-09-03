import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axiosClient from "../axios-client";
import { errorMessage, successMessage } from "../utils/Toastiy";
import { ToastContainer } from "react-toastify";
import DepositeTable from "../components/DepositeTable";

export default function Deposit() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [textareaValue, setTextareaValue] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("pos");
  const [priceValue, setPriceValue] = useState("");
  const [assetId, setAssetId] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [inputPriceValue, setInputPriceValue] = useState("");
  const [price, setPrice] = useState("");
  const [bankCodeManual, setBankCodeManual] = useState("");
  const [isChange, setIsChange] = useState(true);
  const [users, setUsers] = useState([]);

  // ! open model
  const toggleModalBtn = () => {
    setIsModalOpen(!isModalOpen);
  };

  // ! close model
  const closeModal = () => {
    setIsModalOpen(false);
    setTextareaValue("");
  };

  // ! fetch user
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosClient.get("/admin/users?per_page=10000");
        setUsers(response.data.data);
        
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);




  //! input search
  const handleChangeInput = (event) => {
    setSearchTerm(event.target.value);
    const filteredResults = users.filter((user) =>
      user.name.includes(event.target.value)
    );
    setSearchResults(filteredResults);
  };


  const handleSelectValue = (value, userId) => {
  
    
    setInputValue(value.name);

    setSelectedUserId(userId);
    setSearchResults([]);
    setSearchTerm(value.name);

    value.assets.map((asset) => {
      if (asset.pivot.asset_id == 1) {
        setPriceValue(asset.pivot.amount);
      } else {
        setPriceValue("کیف پول یافت نشد");
      }
    });
  };

  // اینپوت price
 
  const handleChangePrice = (event) => {
    const value = event.target.value;
    const priceWithoutCommas = value.replace(/\D/g, "");
    setPrice(+priceWithoutCommas);

    setInputPriceValue(
      value.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    );
  };


  
  const handlePaymentMethodChange = (e) => {
    setAssetId(e.target.value);
    const userFilter = users.filter((user) => user.id == selectedUserId);

    userFilter.map((assets) => {
     
      assets.assets.map((asset) => {
        if (asset.pivot.asset_id == assetId) {
          setPriceValue(asset.pivot.amount);
          
        } else {
          setPriceValue("کیف پول یافت نشد");
        }
      });
    });

    setSelectedPaymentMethod(e.target.value);
  };

 
  const handleSubmitBtn = async () => {
    try {
      const dataToSend = {
        type: -1,
        user_id: selectedUserId,
        asset_id: assetId,
        amount: price,
        bank_txid: bankCodeManual,
        des: textareaValue,
      };

      const response = await axiosClient.post(
        "/admin/assets/manual/input",
        dataToSend
      );
   

      if (price >= priceValue || price == 0) {
        errorMessage("مبلغ درخواستی از موجوی بیشتر است");
      }

      successMessage("عملیات با موفقیت انجام شد");
      setIsChange(!isChange);
    } catch (error) {
      console.error("Error:", error);
      errorMessage(error.response.data.message);
      // Handle error
    }
  };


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
          برداشت ها
        </h1>
      </div>
      <DepositeTable/>
     
      <div className="mt-3">
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          برداشت دستی
        </h1>
      </div>

      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                  

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      نام مشتری
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      userId
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      کیف برداشت
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      مبلغ موجودی
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      مبلغ برداشت
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      کد رهگیری
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      توضیحات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                   

                    <td className="flex flex-col relative whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center items-center justify-center">
                      <input
                        type="text"
                        className="py-[2px] border border-1 border-gray-400 outline-none rounded-md w-32 px-1"
                        placeholder="جستجو..."
                        value={searchTerm}
                        onChange={handleChangeInput}
                      />
                      <div className="mt-2 absolute top-8 h-auto max-h-32 overflow-y-auto z-5 w-36 border border-gray-400 bg-white rounded-md px-1">
                        {searchResults.map((user) => (
                          <div
                            key={user.id}
                            className="py-1 hover:bg-gray-400 hover:text-white"
                            onClick={() => handleSelectValue(user, user.id)}
                          >
                            {user.name + " " + user.lastname}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <input
                        type="text"
                        className="py-[2px] border border-1 border-gray-400 outline-none rounded-md w-32 px-1"
                        value={selectedUserId}
                        readOnly
                      />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <select
                        name="payment_method"
                        value={selectedPaymentMethod}
                        onChange={handlePaymentMethodChange}
                        className="border border-1 border-gray-400 rounded-lg w-24 outline-none"
                      >
                        <option value="1">POS</option>
                        <option value="2">درگاه</option>
                        <option value="3">حساب</option>
                        <option value="4">چک</option>
                        <option value="5">Vip</option>
                        <option value="6">کارت</option>
                   
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {priceValue}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <input
                        type="text"
                        className="py-[2px] border border-1 border-gray-400 outline-none rounded-md w-32 px-1"
                        value={inputPriceValue}
                        onChange={handleChangePrice}
                      />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <input
                        type="text"
                        className="py-[2px] border border-1 border-gray-400 outline-none rounded-md w-32 px-1"
                        value={bankCodeManual}
                        onChange={(e) => setBankCodeManual(e.target.value)}
                      />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <span
                        onClick={toggleModalBtn}
                        className="text-blue-500 cursor-pointer"
                      >
                        توضیحات
                      </span>
                    </td>
                    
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
                            onChange={(event)=>setTextareaValue(event.target.value)}
                            className="w-full min-h-28 border border-1 border-gray-300 rounded-lg outline-none p-2 text-sm"
                            placeholder="توضیحات خود را وارد کنید ..."
                          ></textarea>
                          <div className="flex items-center justify-end">
                            <button
                              className=" bg-green-500 py-1 px-3 mt-5 rounded-lg text-sm text-color3"
                              onClick={() => setIsModalOpen(false)}
                            >
                              ذخیره و ارسال
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-full flex flex-col md:flex-row gap-3 items-center justify-around py-10">
              <div className="w-3/6"></div>

              <button className="w-2/3 md:w-1/6 py-1 bg-red-500 hover:bg-red-800 rounded-lg text-color3">
                انصراف
              </button>

              <button
                onClick={handleSubmitBtn}
                className="w-2/3 md:w-1/6 py-1 bg-green-500 hover:bg-green-800 rounded-lg text-color3"
              >
                ثبت
              </button>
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
