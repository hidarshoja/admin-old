import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../axios-client";
import TabsComponentEdit from "../components/TabsComponentEdit";
import FormEdit from "../components/edit-user/FormEdit";
import TerminalForm from "../components/edit-user/TerminalForm";
import toast, { Toaster } from "react-hot-toast";
import { removeReapetedAsset } from "../utils/RemoveAsset";

export default function EditUser() {
  const { id: user_id } = useParams()
  const navigate = useNavigate();

  const [person, setPerson] = useState(null)
  const [items, setItems] = useState(null)
  const [terminalData, setTerminalData] = useState([]);

  const [localPerson, setLocalPerson] = useState();
  const [formAssets, setFormAssets] = useState([]);

  const [errors, setErrors] = useState(null);
  const [userShare, setUserShare] = useState([]);
  const [checkboxes, setCheckboxes] = useState([]);
  const [trueKeys, setTrueKeys] = useState([]);

  
  const [loading, setLoading] = useState(false)


  // ! fetch user info
  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axiosClient.get(`/admin/users/${user_id}`)
        setPerson(response.data.data)
        setLocalPerson(response.data.data)
        setDataToAsset(response.data.data.assets)
      } catch (error) {
        console.log(error)
      }
    }
    fetch()
  }, [user_id])


  const setDataToAsset = (items) => { 
    items.map((item) => {
      const formData = {
        asset_id: item.id,
        cashin_fee: item.pivot.cashin_fee,
        cashout_fee: item.pivot.cashout_fee,
        net_cashin_fee: item.pivot.net_cashin_fee,
        net_cashout_fee: item.pivot.net_cashout_fee,
        wtw: item.pivot.wtw,
        wtw_fee: item.pivot.wtw_fee,
        max_withdraw: item.pivot.max_withdraw,
        card_number: item.pivot.card_number,
      };
      
      setFormAssets((perv) => [...perv, formData]);
      if (item.pivot.status === 1) {
        setTrueKeys((perv) => [...perv, item.name]);
      }

    });
   }


  useEffect(() => {
    const fetchUser = async () => {
      try {

        const responseUserShare = await axiosClient.get("/admin/users/" + user_id);
        setUserShare(responseUserShare.data.data.share_fees);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []);

  const handleCheckboxChange = (item) => {
    const exist = localPerson.assets.some((asset) => asset.id === item?.id);

    if (!exist) {
      setLocalPerson((prevPerson) => ({
        ...prevPerson,
        assets: [...prevPerson.assets, item],
      }));
      setTrueKeys((perv) => [...perv, item.name]);

    } else {
      const updatedAssets = localPerson.assets.filter(
        (asset) => asset.id !== item.id && asset.pivot.status === 1
      );
  
      setLocalPerson((prevPerson) => ({
        ...prevPerson,
        assets: updatedAssets,
      }));

      setTrueKeys((prev) => prev.filter((name) => name !== item.name));
      setFormAssets((prev) => prev.filter((name) => name.asset_id !== item.id));
    }

  };



  const handleClick = async () => {

    setLoading(true)
    const body ={
      ...items,
      terminals:terminalData,
      assets:removeReapetedAsset(formAssets),
      status: 100,
    }

 
    try {

      await axiosClient.put(
        "/admin/users/" + person?.id,
        body
      );
      toast.success("عملیات با موفقیت انجام شد");
      setTimeout(() => {
        navigate("/accesslevel");
      }, 2000);

    } catch (error) {
      console.error("Error:", error);
      toast.error(error.response.data.message);
      setErrors(error.response.data.errors)
    }finally{
      setLoading(false)
    }
  };

  useEffect(() => {
    const getAssets = async () => {
      try {
        const response = await axiosClient.get("/admin/assets");
        setCheckboxes(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    getAssets();
  }, []);


  const changePassword = async (e) => {
    e.preventDefault();
    const formData = {
      password: document.getElementById("password").value,
    };
    try {
      const response = await axiosClient.put(
        "/admin/users/" + person?.id,
        formData
      );
      
      toast.success("عملیات با موفقیت انجام شد");
      setTimeout(() => {
        navigate("/buyGold");
      }, 3100);
    } catch (error) {
      
      console.log(error);
    }
  };

  return (
    <div>
      <div className="w-[95%] md:w-[80%] mx-auto">
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <FormEdit setItems={setItems} errors={errors} person={person}/>
          {/* اضافه نمودن پایانه بعدی  */}
          <TerminalForm terminalData={terminalData} setTerminalData={setTerminalData} person={person}/>

          {/* اتمام اضافه نمودن پایانه بعدی */}
          <div>
            <h2 className="block text-gray-700 text-lg font-bold mb-2 py-4 mt-8">
              فرم با چک باکس‌ها
            </h2>
            <div className="flex items-center justify-start flex-wrap gap-x-16 gap-y-5">
              {checkboxes.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-2 items-center justify-center"
                >
                  <input
                    type="checkbox"
                    id={item.id}
                    name={item.icon}
                    checked={localPerson?.assets?.some(
                      (asset) => asset.id === item.id
                    )}
                    onChange={() => handleCheckboxChange(item)}
                  />

                  <label htmlFor={item.id}>{item.name}</label>
                </div>
              ))}
            </div>
          </div>
          <div>
            {trueKeys.length > 0 && (
              <TabsComponentEdit
                trueKeys={trueKeys}
                setFormAssets={setFormAssets}
                formAssets ={formAssets}
                assets={person?.assets}
                userShare={userShare}
                setUserShare={setUserShare}
                person={person}
              />
            )}
            <div className="flex gap-2 mt-5">
              <button className="flex items-center justify-center w-1/2 bg-red-500 rounded-lg py-1 text-color3 hover:bg-red-700">
                انصراف
              </button>
              <button
                type="button"
                onClick={handleClick}
                disabled={loading}
                className="flex items-center justify-center w-full bg-green-500 rounded-lg py-1 text-color3 
                    disabled:bg-gray-500 hover:bg-green-700"
              >
                ثبت
              </button>
            </div>
          </div>
          <form className="w-full">
            <div className="flex items-center gap-1 justify-start">
            <h2 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
              ویرایش رمز
            </h2>
            
            </div>
            <div className="mb-4 w-full ">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="password"
              >
                پسورد
              </label>
              
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="password"
                type="text"
                placeholder="پسورد"
              />
            <span className="text-red-500 tesxt-[10px]">(پسورد حداقل باید هشت کاراکتر باشد)</span>
            </div>
            <button
              type="button"
              disabled={loading}
              className="flex items-center justify-center w-full bg-green-500 rounded-lg py-1 text-color3  hover:bg-green-700 disabled:bg-gray-500"
              onClick={changePassword}
            >
              تغییر رمز
            </button>
          </form>
        </div>
      </div>
      <Toaster
        position="top-left"
        reverseOrder={false} />
      {/* مدال */}

      {/* مدال */}
    </div>
  );
}
