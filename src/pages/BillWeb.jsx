import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function BillWeb() {
  const location = useLocation();
  const state = location.state;

  const [users, setUsers] = useState([
    {
      id: 1,
      user: "رضا اسدی",
      price: 2000000,
      date: "1402/10/11",
      shaba: "8234567890.9",
      time: "20:12:55",
      stateView: "فعال",
      code: "123444",
      bank: "ملی",
    },
    {
      id: 2,
      user: "میلاد فاضلیان",
      price: 6000000,
      date: "1402/10/11",
      shaba: "9234567890.9",
      time: "20:12:55",
      stateView: "غیر فعال",
      code: "923444",
      bank: "صادرات",
    },
    {
      id: 3,
      user: "حیدر شجاع",
      price: 9000000,
      date: "1402/10/11",
      shaba: "6234567890.9",
      time: "20:12:55",
      stateView: "غیر فعال",
      code: "723444",
      bank: "ملی",
    },
  ]);

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between w-full">
        <h3 className="w-1/2  block text-gray-700 text-lg font-bold mb-2 py-4 ">
          صورتحساب وب سرویس
        </h3>
        <h3 className="w-1/2  text-left pl-3 block text-gray-700 text-base font-bold mb-2 py-4 ">
          صورت حساب {state}
        </h3>
      </div>
      <div className="hidden mt-8 lg:flow-root">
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
                      تاریخ
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      درخواست کننده
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      شبا مقصد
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
                      کدرهگیری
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
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.date}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.user}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.shaba}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {new Intl.NumberFormat("fa-IR").format(user.price)}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.code}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.stateView}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.bank}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {users.map((user) => (
        <div
          key={user.id}
          className="flex flex-col h-[250px] mt-6 lg:hidden w-full md:w-[60%] md:mx-auto border border-gray-400 rounded-lg  shadow-sm shadow-gray-400"
        >
          <div className="w-[1px] h-[250px] bg-gray-400 absolute left-1/2 translate-x-[-50%]"></div>
          <div className="w-full flex items-center justify-around  py-2">
            <div className="text-[12px] font-semibold">تاریخ </div>
            <div className="text-[10px]"> {user.date}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">درخواست کننده</div>
            <div className="text-[10px]"> {user.user}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">شبا مقصد</div>
            <div className="text-[10px]">{user.shaba}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">مبلغ</div>
            <div className="text-[10px]">
              {new Intl.NumberFormat("fa-IR").format(user.price)}
            </div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">کدرهگیری</div>
            <div className="text-[10px]">{user.code}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">وضعیت</div>
            <div className="text-[10px]"> {user.stateView}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">بانک</div>
            <div className="text-[10px]">{user.bank}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
