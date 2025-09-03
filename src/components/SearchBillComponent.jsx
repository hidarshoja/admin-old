import { useEffect, useState } from "react";
import UserBox from "./userBox";
import axiosClient from "../axios-client";
import { useNavigate } from "react-router-dom";
import { errorMessage, successMessage } from "../utils/Toastiy";

export default function SearchBillComponent(
  { people, setData, setShowPage, userId, setUserId, formData, setFormData }
){
  const navigate = useNavigate();

  // ! set to state by name input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  const handleSubmitPrice = () => {
    if (userId == 0) {
      errorMessage('کاربری را انتخاب کنید')
      return
    }
    navigate(`/inventoryUser/${userId}`);
  };



  const handleSubmit = async () => {
    console.log(formData);
    try {

      let url = `/admin/transactions?f[user_id]=${userId}&&f[asset_id]=${formData.nameWallet}`;
      url += formData.transaction !== -2 ? `&&f[type]=${formData.transaction}` : '';
      url += formData.transaction === -1 ? '&&f[related_to]=10' : formData.transaction === -2 ? '&&f[related_to]=11' : '';

      const response = await axiosClient.get(url);
      console.log(response.data);
      setData(response.data.data);
    } catch (error) {

      console.error("Error:", error);
    }
  };


  return (
    <div className="flex flex-col md:flex-row items-center gap-1 p-1 border border-1 border-gray-400 rounded-lg">
      <div className="w-full md:w-1/2 flex gap-1">
        <UserBox setUserId={setUserId} people={people} />

        <select
          name="nameWallet"
          id="nameWallet"
          className="px-3 py-1.5 border border-gray-300 rounded w-1/3"
          onChange={handleChange}
        >
          <option value="1">pos</option>
          <option value="2"> اینترنتی</option>
          <option value="3">حساب </option>
          <option value="4">چک</option>
          <option value="5">vip </option>
          <option value="6"> کارت</option>
        </select>
      </div>
      <div className="w-full md:w-1/2 flex gap-1">
        <select
          name="transaction"
          id="transaction"
          className="px-3 py-1.5 border border-gray-300 rounded w-1/3"
          onChange={handleChange}
        >
          <option value="1">واریزی</option>
          <option value="-1">برداشت</option>
          <option value="-2">تبدیل</option>
          <option value="0">همه</option>
        </select>
        <select
          name="currency"
          id="currency"
          className="px-3 py-1.5 border border-gray-300 rounded w-1/3"
        >
          <option value="1">ریالی</option>
          <option value="2">ارزی</option>
          <option value="3">رمز ارز</option>
          <option value="4"> طلا</option>
        </select>
        <button
          onClick={handleSubmit}
          className="px-1 py-2 bg-green-500 text-white rounded hover:bg-green-600 w-1/3"
        >
          جستجو کردن
        </button>
        <button
          onClick={() => {
            setShowPage(perv => !perv);
          }}
          className="px-1 py-2 bg-red-500 text-white rounded hover:bg-red-600 w-1/3"
        >
          پاک کردن فیلتر
        </button>
      </div>
      <div>
        <button
          onClick={handleSubmitPrice}
          className="px-1 py-1 bg-blue-500 text-[12px] text-white rounded hover:bg-blue-600 w-full"
        >
          مشاهده موجودی
        </button>
      </div>
    </div>
  )
}
