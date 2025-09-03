import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../axios-client";
import { saveAs } from "file-saver";

const bankName = [
  {
    id: 1,
    name: "وندا Pos",
    price: 38999900,
    imageUrl: "/img/blu.png",
  },
  {
    id: 2,
    name: "کشاورزی",
    price: 23999900,
    imageUrl: "/img/keshavarzi.png",
  },
  {
    id: 3,
    name: "رفاه",
    price: 2300000,
    imageUrl: "/img/refah.png",
  },
  {
    id: 4,
    name: "ملت",
    price: 5590000,
    imageUrl: "/img/melat.png",
  },
  {
    id: 5,
    name: "وندا درگاه",
    price: 90000,
    imageUrl: "/img/shetab.png",
  },
  {
    id: 6,
    name: "پارسیان",
    price: 1000000,
    imageUrl: "/img/parsian.png",
  },
];

export default function FileUpload() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [currentUsers, setCurrentUsers] = useState([]);
  const [meta, setMeta] = useState({});
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axiosClient.get("/admin/pos-files");
        const data = response.data;
        setCurrentUsers(data.data);
        setMeta(data.meta);
        setLinks(data.links);
        setTotalPages(data.meta.last_page);
        setCurrentPage(data.meta.current_page);
    
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetch();
  }, []);

  const handlePageChange = async (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
    try {
      const response = await axiosClient.get(
        `/admin/pos-files?page=${pageNumber}`
      );
      const data = response.data;
      setCurrentUsers(data.data);

      setMeta(data.meta);
      setLinks(data.links);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Function to navigate to the upload page
  const openPage = (bank) => {
    navigate("/upolad-file-bank", { state: { bankName: bank.name } });
  };

  const startExcelDownload = async (id) => {
    // دریافت توکن دسترسی از localStorage
    const accessToken = localStorage.getItem('ACCESS_TOKEN');
    if (!accessToken) {
        console.error("No access token found in localStorage.");
        return;
    }

    try {
        // ارسال درخواست GET به آدرس مشخص شده با هدر Authorization
        const response = await axiosClient.get(
            `${import.meta.env.VITE_API_BASE_URL}/api/v1/admin/media/${id}/download`,
            {
                responseType: 'blob', // مشخص کردن نوع داده‌ها به صورت blob
                headers: {
                    'Authorization': `Bearer ${accessToken}`, // اضافه کردن توکن در هدر Authorization
                },
            }
        );

        // تعیین نام فایل بر اساس نوع MIME
        const mimeType = response.data.type;
        let fileName;
        if (mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
            fileName = 'file.xlsx';
        } else if (mimeType === 'text/csv') {
            fileName = 'file.csv';
        } else {
            fileName = 'file.csv'; // نام پیش‌فرض در صورت عدم تشخیص نوع MIME
        }

        // ایجاد Blob از داده‌های دریافتی و دانلود فایل
        const blob = new Blob([response.data], { type: mimeType });
        saveAs(blob, fileName);

    } catch (error) {
        console.error("Error starting Excel download:", error); // چاپ خطا در کنسول در صورت بروز مشکل
    }
};



  return (
    <div className="flex flex-col w-[95%] mx-auto">
      <h3 className="text-xl font-semibold py-8 text-[#333]">بارگذاری فایل</h3>
      <ul
        role="list"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6 w-full"
      >
        {bankName.map((bank) => (
          <li
            key={bank.id}
            className="col-span-1 divide-y divide-gray-200 rounded-lg bg-[#c7939375] border shadow-xl"
          >
            <div className="flex w-full items-center justify-center space-x-6 p-6">
              <img
                className="h-12 w-12 flex-shrink-0 rounded-full bg-gray-300 border-2 border-gray-400 p-2"
                src={bank.imageUrl}
                alt={bank.name}
              />
            </div>
            <div className="mt-8">
              <div className="-mt-px flex divide-x divide-gray-200">
                <div className="flex-1 truncate">
                  <div
                    onClick={() => openPage(bank)}
                    className="flex items-center cursor-pointer hover:bg-green-400 rounded-b-md justify-center space-x-3"
                  >
                    <button
                      type="button"
                      className="truncate text-base py-4 font-semibold text-gray-800"
                    >
                      {bank.name}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="px-4 sm:px-6 lg:px-8 mt-10">
        <div>
          <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4">
            وضعیت بارگذاری ها
          </h1>
        </div>
        <div className="mt-8">
          {currentUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-start">
              <img
                src="/img/notFile.jpg"
                alt="Empty"
                className="w-[50%] md:w-[30%] h-auto"
              />
              <p className="text-gray-500">هیچ فایلی بارگذاری نشده است.</p>
            </div>
          ) : (
            <div className="flow-root">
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
                            تاریخ و ساعت
                          </th>
                          <th
                            scope="col"
                            className="py-4 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
                          >
                           ترکنش های اینزرت شده
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                          >
                            نام فایل
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                          >
                            وضعیت
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                          >
                            بانک
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {currentUsers.map((user) => (
                          <tr key={user.id}>
                            <td className="px-3 py-4 text-center text-sm text-gray-900">
                              {user.created_at}
                            </td>
                            <td className="px-3 py-4 text-center text-sm text-gray-900">
                             {user.inserted_count}
                            </td>
                            <td className="px-3 py-4 text-center text-sm text-gray-900">
                              {Array.isArray(user.media) &&
                              user.media.length > 0 ? (
                                <button
                                  onClick={() =>
                                    startExcelDownload(user.media[0].id)
                                  }
                                  className="text-blue-600 hover:underline"
                                >
                                  {user.media[0].file_name}
                                </button>
                              ) : (
                                "No file"
                              )}
                            </td>
                            <td className="px-3 py-4 text-center text-sm text-gray-900">
                              {user.status_label}
                            </td>
                            <td className="px-3 py-4 text-center text-sm text-gray-900">
                              {user.pos_bank_label}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pagination controls */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 mx-1 text-white bg-blue-500 rounded-md disabled:opacity-50"
          >
            قبلی
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`px-4 py-2 mx-1 text-white bg-blue-500 rounded-md ${
                currentPage === i + 1 ? "bg-blue-700" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 mx-1 text-white bg-blue-500 rounded-md disabled:opacity-50"
          >
            بعدی
          </button>
        </div>
      </div>
    </div>
  );
}
