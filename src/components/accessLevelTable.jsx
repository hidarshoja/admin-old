import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../axios-client";
import { ThreeCircles } from "react-loader-spinner";

export default function accessLevelTable({
  people,
  setPeople,
  isChange,
  
}) {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get("/admin/users?per_page=1000");

        console.log("access level data: ", response.data.data);

        setPeople(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error in access level:", error);
      }
    };

    fetchData();
  }, [isChange]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ThreeCircles
          visible={true}
          height="100"
          width="100"
          color="#4fa94d"
          ariaLabel="three-circles-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    );
  }

  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                  >
                    uesr_id
                  </th>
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
                    نام و نام خانوادگی
                  </th>

                
                  <th
                    scope="col"
                    className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                  >
                    ترمینال ایدی
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                  >
                    کدملی
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                  >
                    شماره موبایل
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                  >
                    عملیات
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
                {people.reverse().map((person) => (
                  <tr key={person.id}>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {person.id}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {person.birth_date}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {person.name + " " + person.lastname}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <select className="bg-white border w-32 border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:border-blue-500">
                        {person.terminals.map((terminal) => (
                          <option
                            key={terminal.terminal_id}
                            value={terminal.terminal_id}
                          >
                            {terminal.terminal_id}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {person.national_code ?? "-"}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      {person.mobile}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <button
                        className="bg-green-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => navigate(`/editUser/${person.id}`)}
                      >
                        ویرایش
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                      <select
                        className="bg-white border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:border-blue-500"
                        defaultValue={person.status}
                        id="selected"
                      >
                        <option value="100">فعال</option>
                        <option value="-100">غیرفعال</option>
                        <option value="0">نمایش</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
