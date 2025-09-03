import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { TfiWallet } from "react-icons/tfi";
import { TbCurrencyIranianRial } from "react-icons/tb";
import { CiMoneyCheck1 } from "react-icons/ci";
import { RiVipFill } from "react-icons/ri";
import { FaRegCreditCard } from "react-icons/fa6";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { useEffect } from "react";
import axiosClient from "../axios-client";

export default function InventoryUser() {
  const [state, setState] = useState(null)
  const {id} = useParams()

  useEffect(() => {
    const fetch = async() => { 
      try {
        const response = await axiosClient.get(`admin/users/${id}`);
        setState(response.data.data);
      } catch (error) {
        console.error("Error:", error);
      }
     }
     fetch()
  }, [])
  
 
  

  return (
    <div className="w-full">
      <div className=" my-5 flex justify-center items-center gap-x-2 text-lg">
        <h5 className="font-bold">نام صاحب کیف پول : </h5>
        <h5 className="font-bold text-green-500">{state?.name +' '+ state?.lastname}</h5>

      </div>
      <div className="flex items-center justify-center gap-5 flex-wrap w-[80%] mx-auto">

        <div>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className="w-full flex flex-col shadow-xl  justify-between p-4 md:w-[350px] h-[250px] rounded-lg bg-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-color1">کیف pos</p>
                <span className="text-color1">
                  <TfiWallet size="24px" />
                </span>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[0] ? new Intl.NumberFormat("fa-IR").format(state?.assets[0].pivot.amount) : 0}
                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی غیر قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[0] ? new Intl.NumberFormat("fa-IR").format(state?.assets[0].pivot.non_withdrawal) : 0}
                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              {state?.assets[0]?.pivot.status === -1 &&
                <span className="flex gap-x-2 items-center text-sm text-red-500">
                  <p className="size-7 rounded-full bg-red-500 flex justify-center items-center text-white">!</p> کیف پول غیر فعال است
                </span>
              }
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className="w-full flex flex-col shadow-xl  justify-between p-4 md:w-[350px] h-[250px] rounded-lg bg-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-color1">کیف درگاه اینترنتی</p>
                <span className="text-color1">
                  <FaMoneyBill1Wave size="24px" />
                </span>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[1] ? new Intl.NumberFormat("fa-IR").format(state?.assets[1].pivot.amount) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی غیر قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[1] ? new Intl.NumberFormat("fa-IR").format(state?.assets[1].pivot.non_withdrawal) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              {state?.assets[1]?.pivot.status === -1 &&
                <span className="flex gap-x-2 items-center text-sm text-red-500">
                  <p className="size-7 rounded-full bg-red-500 flex justify-center items-center text-white">!</p> کیف پول غیر فعال است
                </span>
              }
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className="w-full flex flex-col shadow-xl  justify-between p-4 md:w-[350px] h-[250px] rounded-lg bg-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-color1">کیف ریالی</p>
                <span className="text-color1">
                  <TbCurrencyIranianRial size="24px" />
                </span>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[2] ? new Intl.NumberFormat("fa-IR").format(state?.assets[2].pivot.amount) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی غیر قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[2] ? new Intl.NumberFormat("fa-IR").format(state?.assets[2].pivot.non_withdrawal) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              {state?.assets[2]?.pivot.status === -1 &&
                <span className="flex gap-x-2 items-center text-sm text-red-500">
                  <p className="size-7 rounded-full bg-red-500 flex justify-center items-center text-white">!</p> کیف پول غیر فعال است
                </span>
              }
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className="w-full flex flex-col shadow-xl  justify-between p-4 md:w-[350px] h-[250px] rounded-lg bg-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-color1">کیف ریالی چک</p>
                <span className="text-color1">
                  <CiMoneyCheck1 size="24px" />
                </span>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[3] ? new Intl.NumberFormat("fa-IR").format(state?.assets[3].pivot.amount) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی غیر قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[3] ? new Intl.NumberFormat("fa-IR").format(state?.assets[3].pivot.non_withdrawal) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              {state?.assets[3]?.pivot.status === -1 &&
                <span className="flex gap-x-2 items-center text-sm text-red-500">
                  <p className="size-7 rounded-full bg-red-500 flex justify-center items-center text-white">!</p> کیف پول غیر فعال است
                </span>
              }
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className="w-full flex flex-col shadow-xl  justify-between p-4 md:w-[350px] h-[250px] rounded-lg bg-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-color1">کیف vip</p>
                <span className="text-color1">
                  <RiVipFill size="24px" />
                </span>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[4] ? new Intl.NumberFormat("fa-IR").format(state?.assets[4].pivot.amount) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی غیر قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[4] ? new Intl.NumberFormat("fa-IR").format(state?.assets[4].pivot.non_withdrawal) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              {state?.assets[4]?.pivot.status === -1 &&
                <span className="flex gap-x-2 items-center text-sm text-red-500">
                  <p className="size-7 rounded-full bg-red-500 flex justify-center items-center text-white">!</p> کیف پول غیر فعال است
                </span>
              }
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className="w-full flex flex-col shadow-xl  justify-between p-4 md:w-[350px] h-[250px] rounded-lg bg-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-color1">کیف پول کارت</p>
                <span className="text-color1">
                  <FaRegCreditCard size="24px" />
                </span>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[5] ? new Intl.NumberFormat("fa-IR").format(state?.assets[5].pivot.amount) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="text-color1">موجودی غیر قابل برداشت :</span>
                  <span className="text-green-600">
                    {state?.assets[5] ? new Intl.NumberFormat("fa-IR").format(state?.assets[5].pivot.non_withdrawal) : 0}

                  </span>
                  <span className="text-color1">ریال</span>
                </p>
              </div>
              {state?.assets[5]?.pivot.status === -1 &&
                <span className="flex gap-x-2 items-center text-sm text-red-500">
                  <p className="size-7 rounded-full bg-red-500 flex justify-center items-center text-white">!</p> کیف پول غیر فعال است
                </span>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
