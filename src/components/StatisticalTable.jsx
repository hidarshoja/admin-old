import { useEffect, useState } from "react";
import axiosClient from "../axios-client";
import { changeDate } from "../utils/change-date";


export default function StatisticalTable({userId}) {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [people, setPeople] = useState();
    
  
    const toggleModal = (id) => {
      setSelectedId(id);
      setModalOpen(!modalOpen);
    };
    useEffect(() => {
      if (!userId && userId === 0) {
        return; 
      }
      
      const getUser = async () => {
        try {
          const response = await axiosClient.get('/admin/users/' + userId)
          setPeople([response.data.data]); 
        
        } catch (error) {
          console.log(error)
        }
      }
  
      getUser()
    }, [userId])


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
                  className="py-4 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
                >
                  تاریخ
                </th>
                <th
                  scope="col"
                  className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                >
                  ساعت
                </th>
                <th
                  scope="col"
                  className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                >
                  نام مشتری
                </th>

                <th
                  scope="col"
                  className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                >
                  توضیحات
                </th>
                <th
                  scope="col"
                  className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                >
                  کد رهگیری
                </th>
                <th
                  scope="col"
                  className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                >
                  کیف پول
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {people?.map((person) => (
                <tr key={person.id}>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                    {changeDate(person.created_at).datePart}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                    {changeDate(person.created_at).timePart}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                    {person.name + ' ' + person.lastname}
                  </td>
                  
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                    <span
                      onClick={() => toggleModal(person.id)}
                      className="text-blue-500 cursor-pointer"
                    >
                      مشاهده توضیحات
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                    {person.code}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                    {person.assets[0].name}
                  </td>

                  {modalOpen && selectedId === person.id && (
                    <div className="fixed inset-0 bg-black bg-opacity-50  flex justify-center items-center">
                      <div className="bg-white py-4 px-4 rounded-lg w-3/4 md:w-2/4 mx-auto">
                        <div className="flex items-center justify-end w-full pb-5">
                          <button
                            onClick={() => toggleModal(person.id)}
                            className="w-6 h-6 cursor-pointer rounded-full bg-slate-800 text-white flex items-center justify-center"
                          >
                            x
                          </button>
                        </div>
                        <p className="py-8">{person.dic}</p>
                      </div>
                    </div>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  )
}
