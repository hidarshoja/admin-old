import { useState } from "react";
import TabsComponent from "./TabsComponent";
import axiosClient from "../axios-client";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function CustomerCheckbox({ items, terminalData, setErrors }) {
  const [formAssets, setFormAssets] = useState([]);
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [checkboxes, setCheckboxes] = useState({
    pos: false,
    درگاه: false,
    حساب: false,
    چک: false,
    کارت: false,
    Vip: false,
    USDT: false,
    Bitcoin: false,
    Eth: false,
    درهم: false,
    "حواله دلار": false,
    "حواله یورو": false,
    "طلای آب شده": false,
    سکه: false,
  });

  let trueKeys = Object.keys(checkboxes).filter((key) => checkboxes[key]);
  const handleCheckboxChange = (name) => {
    setCheckboxes({
      ...checkboxes,
      [name]: !checkboxes[name],
    });
  };

  const handleClick = async () => {
    setLoading(true)
    const body ={
      ...items,
      terminals:terminalData,
      assets:formAssets,
      status: 100,
    }

    try {
      console.log(body)
      const response = await axiosClient.post("/admin/users", body);

      console.log(response.data)

      toast.success('مشتری با موفقیت اضافه شد')

      setTimeout(() => {
        navigate("/registerUsers");
      }, 2000);
      
    } catch (error) {
      console.log(error)
      setErrors(error.response.data.errors)
      toast.error(error.response.data.errors.assets)
    }finally{
      setLoading(false)
    }
  }

  return (
    <div>
      <div>
        <h2 className="block text-gray-700 text-lg font-bold mb-2 py-4 mt-8">
          فرم با چک باکس‌ها
        </h2>
        <div className="flex items-center justify-start flex-wrap gap-x-16 gap-y-5">
          {Object.entries(checkboxes).map(([name, checked]) => (
            <div
              key={name}
              className="flex gap-2 items-center justify-center"
            >
              <input
                type="checkbox"
                id={name}
                name={name}
                checked={checked}
                onChange={() => handleCheckboxChange(name)}
              />

              <label htmlFor={name}>{name}</label>
            </div>
          ))}
        </div>
      </div>

      <div>
        {trueKeys.length > 0 && (
          <TabsComponent
            trueKeys={trueKeys}
            setFormAssets={setFormAssets}
            formAssets={formAssets}
          />
        )}
        <div className="flex gap-2 mt-5">
          <button className="flex items-center justify-center w-1/2 bg-red-500 rounded-lg py-1 text-color3 hover:bg-red-700">
            انصراف
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={handleClick}
            className="flex items-center justify-center w-full bg-green-500 rounded-lg py-1 text-color3  hover:bg-green-700 disabled:bg-gray-400"
          >
            ثبت
          </button>
        </div>
      </div>
    </div>
  )
}
