import { useState } from "react";
import { useLocation , useNavigate } from "react-router-dom";
import axios from "axios";
import { PhotoIcon } from "@heroicons/react/24/solid";
import toast, { Toaster } from "react-hot-toast";

function UploadFileBank() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bankName } = location.state || {};
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const bankNameToPosBank = (bankName) => {
    switch (bankName) {
      case "وندا pos":
        return "1";
      case "رفاه":
        return "2";
      case "پارسیان":
        return "3";
      case "ملت":
        return "4";
      case "وندا درگاه":
        return "5";
      case "کشاورزی":
        return "6";
      default:
        return "";
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.name.endsWith(".xlsx")) {
      setFile(selectedFile);
      toast.success("فایل با موفقیت انتخاب شد");
    } else {
      toast.error("فرمت فایل فقط باید اکسل باشد");
      setFile(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (file) {
      setLoading(true);  // شروع لودینگ
      
      const formData = {
        key: 1,
        file: file,
        pos_bank: bankNameToPosBank(bankName),
      };

      const accessToken = localStorage.getItem("ACCESS_TOKEN");
      try {
        await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/v1/admin/pos-files`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
       

        toast.success("عملیات با موفقیت انجام شد");
        setTimeout(() => {
          navigate("/fileUpload");
        }, 4000);
      } catch (error) {
        console.log(formData);
        console.error("Error uploading file:", error);
        toast.error("ارسال با خطا مواجه شد");
      } finally {
        setLoading(false);  // پایان لودینگ
      }
    } else {
      alert("No file selected");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "100px",
      }}
    >
        <label
          htmlFor="cover-photo"
          className="block text-xl py-10 font-medium leading-6 text-gray-900"
        >
         {bankName && bankName}
        </label>
      <div className="col-span-full">
        <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
          <div className="text-center">
            <PhotoIcon
              className="mx-auto h-12 w-12 text-gray-300"
              aria-hidden="true"
            />
            <div className="mt-4 flex text-sm leading-6 text-gray-600">
              <label
                htmlFor="file-upload"
                className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
              >
                <span>انتخاب فایل</span>
                <input
                  type="file"
                  id="file-upload"
                  accept=".xlsx, .xls" 
                  onChange={handleFileChange}
                  style={{ marginBottom: "20px" }}
                  className="hidden"
                />
            <p className="text-xs leading-5 text-gray-600">
             فرمت فایل حتما باید اکسل باشد .
            </p>
              </label>
              
            </div>
            <p className="text-xs leading-5 text-gray-600">
              {file && file.name}
            </p>
          </div>
        </div>
      </div>

      {file && (
        <button
        className="py-2 px-5 bg-green-500 text-white border-none rounded-lg cursor-pointer mt-6 hover:bg-green-700 flex items-center justify-between gap-8"
          onClick={handleSubmit}
          disabled={loading}
         
        >
         {loading && (
  <div
    style={{
      display: 'inline-block',
      width: '24px',
      height: '24px',
      border: '3px solid rgba(255, 255, 255, 0.1)',
      borderTop: '4px solid white',
      borderRadius: '50%',
      animation: 'spin 1.5s linear infinite',
      marginRight: '8px',
    }}
  />
)}
          <span>
          ارسال فایل
          </span>
        </button>
      )}
        <Toaster
        position="top-left"
        reverseOrder={false} />
     
    </div>
    
  );
}

export default UploadFileBank;
