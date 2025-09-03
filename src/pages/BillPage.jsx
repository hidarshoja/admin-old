import { useEffect, useState } from "react";
import axiosClient from "../axios-client";
import TableBill from "../components/TableBill";
import Pagination from "../components/Pagination";
import CvExcel from "../components/CvExcel";
import UserBox from "../components/userBox";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from 'react-hot-toast';
import { saveAs } from 'file-saver';

export default function BillPage() {
  const [loading, setLoading] = useState(true);
  const [people, setPeople] = useState([]);
  const [data, setData] = useState([]);
  const [meta, setMeta] = useState({});
  const [pageCount, setPageCount] = useState(1);
  const [userId, setUserId] = useState(null); // Initialize as null
  const [type, setType] = useState(0);
  const [loading2, setLoading2] = useState(false);
  const [formData, setFormData] = useState({
    nameWallet: 1,
    transaction: 1,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get("/admin/users?per_page=200000");
        setPeople(response.data.data);
      } catch (error) {
        console.error("Error fetching users:", error);
        toast.error("خطا در بارگذاری کاربران");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const url = buildUrl();
        const response = await axiosClient.get(url);
        setData(response.data.data);
        setMeta(response.data.meta);
      } catch (error) {
        console.error("Error fetching transactions:", error);
        toast.error("خطا در بارگذاری تراکنش‌ها");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [pageCount, type, formData, userId]);

  const buildUrl = () => {
    let url = type === 0
      ? `/admin/transactions?[related_to]=11&page=${pageCount}`
      : `/admin/transactions?f[asset_id]=${formData.nameWallet}&&page=${pageCount}`;

    if (userId) {
      url += `&&f[user_id]=${userId}`;
    }

    if (type === 1) {
      url += formData.transaction !== "" ? `&&f[type]=${formData.transaction}` : '';
      url += formData.transaction === -1 ? '&&f[related_to]=10' : formData.transaction === -2 ? '&&f[related_to]=11' : '';
    }

    return url;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "userId" && value === "all") {
      setUserId(null); // Set userId to null for "all users"
    } else {
      setFormData({ ...formData, [name]: value });
      if (name === "userId") {
        setUserId(value); // Set userId based on selection
      }
    }
  };

  const handleSubmit = () => {
    setType(1);
    setPageCount(1); // Reset page count to 1 on filter change
  };

  const handleSubmitPrice = () => {
    if (userId === null) {
      toast.error('کاربری را انتخاب کنید');
      return;
    }
    navigate(`/inventoryUser/${userId}`);
  };

  const startExcelDownload = async () => {
    const accessToken = localStorage.getItem('ACCESS_TOKEN');
    if (!accessToken) {
        console.error("No access token found in localStorage.");
        toast.error("توکن دسترسی پیدا نشد");
        return;
    }

    setLoading2(true);
    const toastId = toast.loading("فایل اکسل در حال دانلود می باشد...");

    try {
        const response = await axios.get(
            `${import.meta.env.VITE_API_BASE_URL}/api/v1/admin/transactions?[related_to]=11&&excel=true&&per_page=99999999991`,
            {
                responseType: 'blob',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                },
            }
        );

        if (response.data) {
            const fileName = 'transactions.xlsx';
            const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            saveAs(blob, fileName);

            toast.success("دانلود فایل اکسل با موفقیت انجام شد", { id: toastId });
        } else {
            console.error("No file data in the response.");
            toast.error("فایل دانلود نشد", { id: toastId });
        }
    } catch (error) {
        console.error("Error starting Excel download:", error);
        toast.error("خطا در دانلود فایل اکسل", { id: toastId });
    } finally {
        setLoading2(false);
    }
  };

  return (
    <div className="w-[95%] md:w-[80%] mx-auto">
      <div className="flex items-center justify-between flex-col sm:flex-row">
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4">
          صورتحساب
        </h1>

        <div className="flex justify-center items-center gap-3 flex-col sm:flex-row mb-3">
          <CvExcel pages={1000} nagative={true} />
          <CvExcel pages={10000} nagative={false} />
          <button
            onClick={startExcelDownload}
            className={`bg-green-500 px-5 py-2 text-white rounded-lg text-sm cursor-pointer ${loading2 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={loading2}
        >
            {loading2 ? (
                <svg className="animate-spin h-5 w-5 mr-3 inline-block" viewBox="0 0 24 24">
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    ></circle>
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                </svg>
            ) : null}
            {loading2 ? 'در حال دانلود...' : 'دریافت تمام اکسل'}
        </button>
        </div>
      </div>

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
            <option value="2">اینترنتی</option>
            <option value="3">حساب</option>
            <option value="4">چک</option>
            <option value="5">vip</option>
            <option value="6">کارت</option>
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
            <option value="">همه</option>
          </select>
          <button
            onClick={handleSubmit}
            className="px-1 py-2 bg-green-500 text-white rounded hover:bg-green-600 w-1/3">
            جستجو کردن
          </button>
          <button
            onClick={() => {
              setPageCount(1);
              setType(0);
              navigate('/bill');
            }}
            className="px-1 py-2 bg-red-500 text-white rounded hover:bg-red-600 w-1/3">
            پاک کردن فیلتر
          </button>
        </div>
        <div>
          <button
            onClick={handleSubmitPrice}
            className="px-1 py-1 bg-blue-500 text-[12px] text-white rounded hover:bg-blue-600 w-full">
            مشاهده موجودی
          </button>
        </div>
      </div>

      <TableBill
        data={data}
        meta={meta}
        pageCount={pageCount}
        setData={setData}
        setMeta={setMeta}
        setLoading={setLoading}
        isLoading={loading} // Pass loading state to TableBill
      />
      <Pagination
        meta={meta}
        pageCount={pageCount}
        setPageCount={setPageCount}
        setLoading={setLoading}
      />

      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

