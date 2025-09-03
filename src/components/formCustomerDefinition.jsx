import { useEffect, useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import Select from "react-select";
import { selectOptions } from "../constant/selectOption";
import { convertPersianToEnglish, toPersianDate } from "../constant/DateJalili";


export default function formCustomerDefinition({ setItems,errors }) {

  const [dateBirth, setDateBirth] = useState(null);

  useEffect(() => {
    setItems(prev => ({
      ...prev,
      register_date: toPersianDate(),
      pos_bank: 1
    }))
  }, [])

  const handleChangeRole = (selecteOption) => {
    let role =[]
    role =selecteOption.map(item => item.value);
   setItems(prev => ({
        ...prev,
        roles: role,
      }))
  };

  const handleChange = (e) => {
    setItems(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleDateChange = (selectedDate) => {
    setDateBirth(selectedDate);
    setItems(prev => ({
      ...prev,
      birth_date: convertPersianToEnglish(selectedDate?.toString())
    }));
    
  };
  return (
    <div>
      <div className="flex flex-col gap-2 md:flex-row items-center justify-between">
        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="name"
          >
            نام
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="name"
            type="text"
            placeholder="نام خود را وارد کنید"
            name="name"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.name}</small>
        </div>
        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="lastName"
          >
            نام خانوادگی
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="lastName"
            type="text"
            placeholder="نام خانوادگی خود را وارد کنید"
            name="lastname"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.lastname}</small>
        </div>
        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="customer"
          >
            نام پرفراژ
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="customer"
            type="text"
            placeholder="نام مشتری"
            name="customer_name"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.customer_name}</small>
        </div>
      </div>
      <div className="flex flex-col gap-2 md:flex-row items-center justify-between">
        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="Mobile"
          >
            شماره موبایل
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="Mobile"
            type="text"
            placeholder="شماره تماس خود را وارد کنید"
            name="mobile"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.mobile}</small>
        </div>
        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="code"
          >
            کدملی
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="code"
            type="text"
            placeholder="کد ملی کاربر"
            name="national_code"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.national_code}</small>
        </div>

        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            کلمه عبور
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="text"
            placeholder="کلمه عبور"
            name="password"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.password}</small>
        </div>
        <div className="mb-4 w-full md:w-1/3">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="terminal_ID"
          >
            تعریف terminalID
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="terminal_ID"
            type="text"
            placeholder="ترمینال آیدی"
            name="trerminal_id"
            onChange={(e) => handleChange(e)}
          />
          <small className="text-red-500 mt-2">{errors?.terminal_id}</small>
        </div>
      </div>
      <div className="flex flex-col gap-2 md:flex-row items-center md:items-center justify-between">
        <div className="w-full md:w-1/4">
          <span className="block text-gray-700 text-sm font-bold mb-2">
            تاریخ تولد{" "}
          </span>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            value={dateBirth}
            onChange={handleDateChange}
            calendarPosition="bottom-right"
            inputClass="custom-input"
          />
          <small className="text-red-500 mt-2">{errors?.birth_date}</small>
        </div>
        <div className="w-full md:w-1/4">
          <span className="block text-gray-700 text-sm font-bold mb-2">
            نام بانک
          </span>
          <select
            name="pos_bank"
            className="border border-1 border-gray-300 px-3 py-1.5 rounded-lg  outline-none w-full"
            onChange={(e) => handleChange(e)}
          >
            <option value="1">وندا</option>
            <option value="2">ملت</option>
            <option value="3">پارسیان</option>
            <option value="4">کاینو</option>
            <option value="5">رفاه</option>
          </select>
        </div>

        <div className="w-full md:w-1/4">
          <span className="block text-gray-700 text-sm font-bold mb-2">
            تاریخ عضویت{" "}
          </span>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="terminal_ID"
            type="text"
            placeholder="ترمینال آیدی"
            readOnly
            value={toPersianDate()}
            dir="ltr"
          />
        </div>
        <div className="w-full md:w-1/4">
          <span className="block text-gray-700 text-sm font-bold mb-2">
            نقش کاربر
          </span>

          <Select
            className="basic-multi-select"
            classNamePrefix="select"
            onChange={handleChangeRole}
            options={selectOptions}
            isMulti
          />
          <small className="text-red-500 mt-2">{errors?.roles}</small>
        </div>
      </div>
    </div>
  )
}
