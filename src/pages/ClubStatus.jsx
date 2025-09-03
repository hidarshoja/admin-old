import { useState } from "react";
import { Outlet } from "react-router-dom";


const handleStatusColor = (stateView, state) => {
  if (stateView === "غیر فعال" && state === "غیر فعال") {
    return "bg-red-500";
  } else if (state === "فعال" && stateView === "فعال") {
    return "bg-green-500";
  } else if (state === "فعال" && stateView === "غیر فعال") {
    return "bg-purple-500";
  } else {
    return "bg-red-500"; 
  }
};

export default function ClubStatus() {
  const [users, setUsers] = useState([
    {
      id: 1,
      user: "وندا report-pos",
      state: "فعال",
      date: "1402/10/11",
      time: "20:12:55",
      stateView: "فعال",
    },
    {
      id: 2,
      user: "وندا درگاه report-pos",
      state: "فعال",
      date: "1402/10/11",
      time: "20:12:55",
      stateView: "غیر فعال",
    },
    {
      id: 3,
      user: "وندا pos برداشت",
      state: "غیر فعال",
      date: "1402/10/11",
      time: "20:12:55",
      stateView: "غیر فعال",
    },
  ]);


  const handleStatusChange = (index, newState) => {
    const updatedUsers = [...users];
    updatedUsers[index].stateView = newState;
    setUsers(updatedUsers);
  };
 
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div>
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          وضعیت شبکه club
        </h1>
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
                      نام API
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
                      تاریخ آخرین فراخانی
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      وضعیت فعالیت
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      چراغ
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {users.map((user, index) => (
                    <tr key={user.id}>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.user}
                      </td>

                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.state}
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        {user.time + " | " + user.date}
                      </td>
                      <td className="px-3 py-4 text-center  text-gray-900 flex items-center justify-center">
                        <select
                          id={`stateView-${user.id}`}
                          name={`stateView-${user.id}`}
                          className="mt-2 block w-[80px] rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 text-[10px] sm:leading-6"
                          value={user.stateView}
                          onChange={(e) =>
                            handleStatusChange(index, e.target.value)
                          }
                        >
                          <option value="فعال">فعال</option>
                          <option value="غیر فعال">غیر فعال</option>
                        </select>
                      </td>
                      <td className="px-3 py-4 relative">
                        <span
                          className={`block  border-2 border-gray-800  w-4 h-4 rounded-full text-white ${handleStatusColor(
                            user.stateView,
                            user.state
                          )}`}
                          style={{
                            position: "absolute",
                            top: "55%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                          }}
                        >
                          {/* Your content here */}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-center text-sm  text-gray-900">
                        <button className="border py-0.5 px-1 rounded-md text-[10px] bg-green-500 text-white">ارسال وضعیت</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {users.map((user, index) => (
        <div
          key={user.id}
          className="flex flex-col h-[240px] mt-6 lg:hidden w-full md:w-[60%] md:mx-auto border border-gray-400 rounded-lg  shadow-sm shadow-gray-400"
        >
          <div className="w-[1px] h-[240px] bg-gray-400 absolute left-1/2 translate-x-[-50%]"></div>
          <div className="w-full flex items-center justify-around  py-2">
            <div className="text-[12px] font-semibold">نام api</div>
            <div className="text-[10px]"> {user.user}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div  className="text-[12px] font-semibold">وضعیت</div>
            <div className="text-[10px]"> {user.state}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">تاریخ اخرین فراخانی</div>
            <div className="text-[10px]">{user.time + " | " + user.date}</div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">وضعیت فعالیت</div>
            <div>
              <select
                id={`stateView-${user.id}`}
                name={`stateView-${user.id}`}
                className="mt-2 block w-[80px] rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 text-[10px] sm:leading-6"
                value={user.stateView}
                onChange={(e) => handleStatusChange(index, e.target.value)}
              >
                <option value="فعال">فعال</option>
                <option value="غیر فعال">غیر فعال</option>
              </select>
            </div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">چراغ</div>
            <div className="relative">
              <span
                className={`block w-4 h-4 rounded-lg text-white ${handleStatusColor(
                  user.stateView,
                  user.state
                )}`}
                style={{
                  position: "absolute",
                  top: "55%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Your content here */}
              </span>
            </div>
          </div>
          <div className="w-full flex items-center justify-around border-t border-gray-400 py-2">
            <div className="text-[12px] font-semibold">عملیات</div>
            <div className="flex items-center justify-center">
            <button className="border py-0.5 px-1 rounded-md text-[10px] bg-green-500 text-white">ارسال وضعیت</button>
            </div>
          </div>
        </div>
      ))}
      <Outlet />
    </div>
  );
}
