
import {  useNavigate } from "react-router-dom";
import { bankName } from "../constant/bankName";


export default function BankInventory() {
  const navigate = useNavigate();
  

  return (
    <div className="flex flex-col w-[95%] mx-auto">
        <h3 className="text-xl font-semibold py-8 text-[#333]">
            موجودی بانک ها
        </h3>
      <ul
        role="list"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full"
      >
        {bankName?.map((person) => (
          <li
            key={person.id}
            className="col-span-1 divide-y divide-gray-200 rounded-lg bg-[#c7939375] border shadow-xl"
          >
            <div className="flex w-full items-center justify-between space-x-6 p-6 xl:p-9">
              <div className="flex-1 truncate">
                <div className="flex items-center justify-between space-x-3">
                  <h3 className="truncate  text-base py-4 font-semibold text-gray-800">
                    {person.name}
                  </h3>
                 
                </div>
                <p className="mt-1 truncate text-sm text-gray-500 ">
                    مانده : 
                    <span className="px-3 text-green-600">
                    {new Intl.NumberFormat('fa-IR').format(person.price)}
                    </span>
                    تومان
                </p>
              </div>
              <img
                className="h-12 w-12 flex-shrink-0 rounded-full bg-gray-300 border-2 border-gray-400 p-2"
                src={person.imageUrl}
                alt=""
              />
            </div>
            <div className="mt-8">
              <div className="-mt-px flex divide-x divide-gray-200">
                <div className="flex w-0 flex-1 hover:bg-red-300 rounded-b-lg">
                  <button
                  onClick={() => navigate("/billWeb" , { state: person.name })}
                   
                    className="relative -mr-px inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-bl-lg border border-transparent py-4 text-sm font-semibold text-gray-900"
                  >
                    <img
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                      src="/img/reports.png"
                    />
                    صورتحساب
                  </button>
                </div>
                <div className="-ml-px flex w-0 flex-1 hover:bg-green-300 rounded-b-lg">
                  <button
                  onClick={() => navigate("/WebHarvest" , { state: person.name })}
                   
                    className="relative inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-br-lg border border-transparent py-4 text-sm font-semibold text-gray-900"
                  >
                      <img
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                      src="/img/convert.png"
                    />
                     برداشت
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
