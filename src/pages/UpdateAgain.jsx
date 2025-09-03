import { useState, useEffect } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import axiosClient from "../axios-client";
import { ThreeCircles } from "react-loader-spinner";
import {  successMessage } from "../utils/Toastiy";

export default function UpdateAgain() {
  const [dateBirth, setDateBirth] = useState(new DateObject());
  const [dateBirth2, setDateBirth2] = useState(new DateObject());
  const [terminalNumber, setTerminalNumber] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(true);

  const [transactions, setTransactions] = useState([]);
  const [tracenumbers, setTracenumbers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleStatusChange = (tracenumber, isChecked) => {
    setTracenumbers((prevTracenumbers) =>
      isChecked
        ? [...prevTracenumbers, tracenumber]
        : prevTracenumbers.filter((number) => number !== tracenumber)
    );
  };

  const getTransactions = async () => {
    setLoading(true);
    
    try {
      const startDate = dateBirth
        .format("YYYY-MM-DD")
        .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
      const endDate = dateBirth2
        .format("YYYY-MM-DD")
        .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
     

      const url = `/admin/vanda/transactions?pin=${pin}&terminal_id=${terminalNumber}&start_date=${startDate}&end_date=${endDate}`;
      const response = await axiosClient.get(url);
      const transactionsData = response.data.data.transactions;
     
      
      setTransactions(transactionsData);

      const tracenumbersArray = transactionsData.map(
        (transaction) => transaction.tracenumber
      );
      setTracenumbers(tracenumbersArray);
   
     
    } catch (error) {
     
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTransactions();
  }, [dateBirth, dateBirth2]); // Add dependencies

  const handleSubmit = () => {
    getTransactions();
  };

  const handleAdd = async () => {
    try {
      const payload = {
        tracenumbers: tracenumbers,
      };

      const startDate = dateBirth
        .format("YYYY-MM-DD")
        .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
      const endDate = dateBirth2
        .format("YYYY-MM-DD")
        .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
      const url = `/admin/vanda/transactions?pin=${pin}&terminal_id=${terminalNumber}&start_date=${startDate}&end_date=${endDate}`;

      const response = await axiosClient.post(url, payload);

      successMessage("عملیات با موفقیت انجام شد")
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleNextPage = () => {
    if (currentPage < Math.ceil(transactions.length / itemsPerPage)) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  return (
    <div className="px-2 md:px-6 lg:px-10">
      <h1 className=" text-2xl font-bold pb-10">آبدیت مجدد</h1>
      <div className="flex flex-col md:flex-row w-full gap-4 ">
        <div className="w-full md:w-1/4">
          <label
            htmlFor="terminal-number"
            className="block text-sm font-medium leading-6 text-header2 text-right"
          >
            شماره ترمینال
           
          </label>

          <div className="mt-2">
            <input
              id="terminal-number"
              name="terminalNumber"
              type="text"
              dir="ltr"
              autoComplete="off"
              required
              className="block w-full rounded-md border-0 pl-2 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              value={terminalNumber}
              onChange={(e) => setTerminalNumber(e.target.value)}
            />
          </div>
        </div>
        <div className="w-full md:w-1/4">
          <label
            htmlFor="pin"
            className="block text-sm font-medium leading-6 text-header2 text-right"
          >
            pin
           
          </label>
          <div className="mt-2">
            <input
              id="pin"
              name="pin"
              type="text"
              dir="ltr"
              autoComplete="off"
              required
              className="block w-full rounded-md border-0 pl-2 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
            />
          </div>
        </div>
        <div className="w-full md:w-1/4">
          <label
            htmlFor="date-picker"
            className="block text-sm font-medium leading-6 py-1 text-right"
          >
            از تاریخ :
           
          </label>
          <DatePicker
            id="date-picker"
            calendar={persian}
            locale={persian_fa}
            value={dateBirth}
            onChange={setDateBirth}
            calendarPosition="bottom-right"
            inputClass="block w-full rounded-md border-0 pr-2 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          />
        </div>
        <div className="w-full md:w-1/4">
          <label
            htmlFor="date-picker"
            className="block text-sm font-medium leading-6 py-1 text-right"
          >
            تا تاریخ :
          </label>
          <DatePicker
            id="date-picker"
            calendar={persian}
            locale={persian_fa}
            value={dateBirth2}
            onChange={setDateBirth2}
            calendarPosition="bottom-right"
            inputClass="block w-full rounded-md border-0 pr-2 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          />
        </div>
      </div>
      <div className="my-2 pr-4">
        <ul className="list-disc text-red-500 text-xs">
          <li>
            در صورت وارد کردن  pin و ترمینال آیدی بازه سی روزه خواهد بود 
          </li>
          <li>
            در صورت وارد نکردن pin و ترمینال ایدی بازه باید کمتر از هفت روز باشد .
          </li>
        </ul>
      </div>
      <div className="flex mt-8 ">
        <div className="w-1/2"></div>
        <div className="w-1/2 flex gap-3 justify-end">
          <button className="bg-red-500 text-white px-4 py-2 rounded-md shadow hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500">
            انصراف
          </button>
          <button
            className="bg-green-500 text-white px-4 py-2 rounded-md shadow hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
            onClick={handleSubmit}
          >
            جستجو
          </button>
        </div>
      </div>
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
              {loading ? (
                <div className="flex justify-center items-center h-[50vh]">
                  <ThreeCircles
                    visible={true}
                    height="100"
                    width="100"
                    color="#4fa94d"
                    ariaLabel="three-circles-loading"
                  />
                </div>
              ) : (
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                      >
                        تاریخ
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
                        نام مشتری
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                      >
                        نام کیف پول
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                      >
                         شماره ترمینال
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                      >
                        وضعیت
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {paginatedTransactions.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center"
                        >
                          مقدار جهت نمایش وجود ندارد
                        </td>
                      </tr>
                    ) : (
                      paginatedTransactions?.map((transaction, index) => (
                        <tr key={index}>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                            {transaction.exactdatetimestamp.split(" ")[0]}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                            {new Intl.NumberFormat("fa-IR").format(
                              transaction.amount
                            )}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                         {transaction.user ? `${transaction.user.name} ${transaction.user.lastname}` : '-'}
                        </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                            pos
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                            {transaction.terminal_number}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                            <input
                              type="checkbox"
                              checked={tracenumbers.includes(
                                transaction.tracenumber
                              )}
                              onChange={(e) =>
                                handleStatusChange(
                                  transaction.tracenumber,
                                  e.target.checked
                                )
                              }
                              className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}

              <div className="flex items-center justify-center gap-3">
                {paginatedTransactions.length > 0 && (
                  <div className="mt-4 flex items-center justify-between">
                    <button
                      className={`px-4 py-2 rounded-md shadow ${
                        currentPage === 1
                          ? "bg-gray-300"
                          : "bg-blue-500 text-white"
                      }`}
                      onClick={handlePreviousPage}
                      disabled={currentPage === 1}
                    >
                      صفحه قبل
                    </button>
                    <span className="text-sm text-gray-500 px-3">
                      صفحه {currentPage} از{" "}
                      {Math.ceil(transactions.length / itemsPerPage)}
                    </span>
                    <button
                      className={`px-4 py-2 rounded-md shadow ${
                        currentPage ===
                        Math.ceil(transactions.length / itemsPerPage)
                          ? "bg-gray-300"
                          : "bg-blue-500 text-white"
                      }`}
                      onClick={handleNextPage}
                      disabled={
                        currentPage ===
                        Math.ceil(transactions.length / itemsPerPage)
                      }
                    >
                      صفحه بعد
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex mt-8 ">
        <div className="w-1/2"></div>
        <div className="w-1/2 flex gap-3 justify-end">
          <button className="bg-red-500 text-white px-4 py-2 rounded-md shadow hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500">
            انصراف
          </button>
          <button
            className="bg-green-500 text-white px-4 py-2 rounded-md shadow hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
            onClick={handleAdd}
          >
            اضافه شود
          </button>
        </div>
      </div>
    </div>
  );
}
