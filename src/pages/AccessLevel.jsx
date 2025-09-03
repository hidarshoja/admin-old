import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import AccessLevelTable from "../components/accessLevelTable";
import { ToastContainer } from "react-toastify";
import { useState } from "react";
import axiosClient from "../axios-client";

export default function AccessLevel() {
  const [people, setPeople] = useState([]);
  const [isChange, setIsChange] = useState(false)
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault(); // جلوگیری از رفرش شدن صفحه

    try {
      const response = await axiosClient.get(`/admin/users?f[terminals.terminal_id]=${searchTerm}`);
      console.log(`/admin/user&f[${searchTerm}]`);
      console.log(response.data);
      setPeople(response.data.data)
      // انجام کارهای لازم با داده‌های دریافت شده
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleDeleteSearchSubmit = async (e) => {
    e.preventDefault(); // جلوگیری از رفرش شدن صفحه

    setSearchTerm("")
    try {
      const response = await axiosClient.get(`/admin/users`);
      
      
      setPeople(response.data.data)
      // انجام کارهای لازم با داده‌های دریافت شده
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };


const search = (e) => { 
  const value = e.target.value.toLowerCase()

  if (value == "") {
    setIsChange(!isChange)
  }

  const filter = people.filter(item => item.name.toLowerCase().includes(value))
  setPeople(filter)
 }
 
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div>
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          سطوح دسترسی
        </h1>
        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 border border-1 border-gray-400 py-2 px-4 rounded-lg">
          <form className="relative flex flex-1" action="#" method="GET">
            <label htmlFor="search-field" className="sr-only">
              جستجو کردن
            </label>
            <MagnifyingGlassIcon
              className="absolute inset-y-0 left-0 h-full w-5 text-gray-400 cursor-pointer"
              aria-hidden="true"
            />
            <input
              id="search-field"
              className="block h-full w-full border-0 py-0 pl-8 pr-0 text-gray-900 placeholder:text-gray-400 outline-none sm:text-sm"
              placeholder="جستجو کنید..."
              type="search"
              name="search"
              onChange={search}
            />
          </form>
          
        </div>
        <div className="flex items-center mt-6 gap-3">
      <input
        id="search-field"
        className="block h-full w-4/6 border border-gray-400 rounded-lg  py-2 pl-3 pr-3 text-gray-900 placeholder:text-gray-400 outline-none sm:text-sm"
        placeholder="شماره ترمینال را وارد کنید..."
        type="text"
        value={searchTerm}
        onChange={handleSearchChange}
      />
      <button
        className="ml-2 w-1/6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        onClick={handleDeleteSearchSubmit}
      >
        پاک کردن فیلتر
      </button>
      <button
        className="ml-2 w-1/6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={handleSubmit}
      >
        جستجو
      </button>
    </div>
      </div>
      <AccessLevelTable 
        people={people} 
        setPeople={setPeople} 
        isChange={isChange} 
        setIsChange={setIsChange}
      />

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
