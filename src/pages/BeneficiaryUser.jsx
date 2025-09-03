import { useState, useEffect } from "react";
import axiosClient from "../axios-client";
import { ThreeCircles } from "react-loader-spinner";

export default function BeneficiaryUser() {
  const [searchTerm, setSearchTerm] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [activeTab, setActiveTab] = useState("bank");
  const [selectedUser, setSelectedUser] = useState([]);
  const [users, setUser] = useState([]);
  const [beneficiary, setBeneficiary] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    axiosClient
      .get("/admin/users")
      .then((response) => {
        const data = response.data;
        setUser(response.data.data)
        console.log(data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  useEffect(() => {
    const state = activeTab == 'bank' ? 2 : 1

    const typeOfBeneficiary = selectedUser?.filter(user => user.type == state)

    setBeneficiary(typeOfBeneficiary)

  }, [activeTab, searchTerm]);


  const handleChangeInput = (event) => {
    const { value } = event.target;
    setSearchTerm(value);

    const filteredResults = users.filter((user) => user.name.includes(value));
    setSearchResults(users); 


    setSearchResults(filteredResults);
};


  const handleSelectValue = async (value) => {
    setLoading(true)
    setInputValue(value);
    const selected = users.find((user) => user.id === value.id);
    try {
      const response = await axiosClient.get(`admin/users/${selected.id}?beneficiary=true`)

      setSelectedUser(response.data.data.beneficiaries);
      const typeOfBeneficiary = response.data.data.beneficiaries?.filter(user => user.type == 2)
      setBeneficiary(typeOfBeneficiary)
      setLoading(false)

    } catch (error) {
      console.log(error)
    }

    setSearchResults([]);
    setSearchTerm(value.name + ' ' + value.lastname);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-start">
        <h3 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          ذینفان کاربران
        </h3>
      </div>
      <div className="relative">
        <input
          type="text"
          className="py-1.5 border border-1 border-gray-400 outline-none rounded-md w-[50%] px-1"
          placeholder="جستجو..."
          value={searchTerm}
          onChange={handleChangeInput}
        />
        <div className="absolute top-8.5 right-1 z-10 w-48 border border-gray-300 bg-white rounded-md px-2">
          {searchResults.map((user) => (
            <div
              key={user.id}
              className="py-1 px-3 hover:bg-gray-300 hover:text-white"
              onClick={() => handleSelectValue(user)}
            >
              {user.name +' '+ user.lastname }
            </div>
          ))}
        </div>
      </div>
      {loading ? (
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
      ) : (
      <div>
        <div className="mt-10 flex gap-2 p-3 items-center bg-gray-900 rounded-lg">
          <button
            onClick={() => setActiveTab("bank")}
            className={`flex items-center justify-center w-1/2 ${activeTab === "bank" ? "bg-yellow-400" : "bg-gray-700"
              } text-gray-100 py-3 rounded-t-lg`}
          >
            حساب بانکی
          </button>
          <button
            onClick={() => setActiveTab("wallet")}
            className={`flex w-1/2 items-center justify-center ${activeTab === "wallet" ? "bg-yellow-400" : "bg-gray-700"
              } text-gray-100 py-3 rounded-t-lg`}
          >
            کیف پول
          </button>
        </div>
        <div className="mt-10">
          <div className="-mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
              <div className="overflow-hidden shadow border-b border-gray-200 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">

                  {activeTab === "bank" && (
                    <>
                      <thead>
                        <tr>

                          <th className="px-6 py-5 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            نام مشتری
                          </th>
                          <th className="px-6 py-5 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            شماره شبا
                          </th>
                          <th className="px-6 py-5 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            کدملی
                          </th>
                          <th className="px-6 py-5 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            نوع شخصیت
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {beneficiary.map((item, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.name + ' ' + item.lastname}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.sheba}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.national_code}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.user_type_text}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      </>
                  )}

                  {activeTab === "wallet" && (
                    <>
                      <thead>
                        <tr>

                          <th className="px-6 py-5 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            نام  مشتری
                          </th>
                          
                          <th className="px-6 py-5 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            شماره شبا
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {beneficiary.map((item, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.name +' '+item.lastname}
                            </td>
                            
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.sheba}
                            </td>
                          </tr>
                        ))}
                      </tbody></>
                  )}
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>)}
    </div>
  );
}
