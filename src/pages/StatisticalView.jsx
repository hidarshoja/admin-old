import { useEffect, useState } from "react";
import ChartComponent from "../components/ChartComponent";
import ChartComponent2 from "../components/ChartComponent2";
import { Link } from "react-router-dom";
import axiosClient from "../axios-client";
import { ThreeCircles } from "react-loader-spinner";
import StatisticalTable from "../components/StatisticalTable";

export default function StatisticalView() {
 
  const [people, setPeople] = useState([])
  const [loading, setLoading] = useState(false)
  const [ipgChart, setIpgChart] = useState([])
  const [posChart, setPosChart] = useState([])
  const [userIdd, setUserIdd] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [items, setItems] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  //! get list of users
  useEffect(() => {
    const getUser = async () => {
      try {
        const response = await axiosClient.get('/admin/users?per_page=200000')
        setPeople(response.data.data)
       
       
      } catch (error) {
        console.log(error)
      }
    }
    getUser()
  }, [])

  // ! handle search input
  const handleChangeInput = (event) => {
    setSearchTerm(event.target.value);
    const filteredResults = people.filter((user) =>
      user.name.includes(event.target.value)
    );
    setSearchResults(filteredResults);

  
  };


  // ! handle selected users status
  const handleSelectValue = async (value, userId) => {
    setUserIdd(userId)
    setSearchTerm(value);
    setSearchResults([]);
    setLoading(true)
    try {
      const response = await axiosClient.get('/admin/transactions?f[user_id]=' + userId)
      const res = await axiosClient.get('/admin/statistics/statistical-view?user_id=' + userId)

      setChartValues(res.data.data)
      setItems(response.data.data)
     
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  };

  // ! search chart value to users data
  const setChartValues = (chart) => {
    if (chart.length > 0) {
      setIpgChart([])
      setPosChart([])
     
      chart?.map(items => {
        items.transactions.map(item => {
          const datePart = item.created_at.split(" ")[0];

          if (item.asset_id === 1) {
            setPosChart(perv => [...perv, { x: datePart, y: item.sum_amount }])
          } else if (item.asset_id === 2) {
            setIpgChart(perv => [...perv, { x: datePart, y: item.sum_amount }])
          }
        })
      })
    }
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          نگاه آماری
        </h1>
        <Link
          to="/StatisticsLook"
          className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm cursor-pointer"
        >
          مشاهده آمار 
        </Link>
      </div>
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 border border-1 border-gray-400 py-2 px-4 rounded-lg">

        <div className="flex flex-col relative whitespace-nowrap  text-sm text-gray-500 text-center items-center justify-center">
          <input
            type="text"
            className="py-[2px]  outline-none rounded-md  px-1"
            placeholder="جستجو..."
            value={searchTerm}
            onChange={handleChangeInput}
          />
          <div className="mt-2 absolute w-48 h-auto max-h-32 overflow-y-auto top-6 z-10  border border-gray-400 bg-white rounded-md px-1">
            {searchResults.map((user) => (
              <div
                key={user.id}
                className="py-1 hover:bg-gray-400 hover:text-white"
                onClick={() => handleSelectValue(user.name, user.id)}
              >
                {user.name + ' ' + user.lastname}
              </div>
            ))}
          </div>
        </div>
      </div>
           <StatisticalTable userId={userIdd}/> 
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
        <>
         
          <div className="flex flex-col gap-4 md:flex-row mt-10">
            <div className="w-full md:w-1/2">
             <ChartComponent receivedData={ipgChart} userId={userIdd}/>
            </div>
            <div className="w-full md:w-1/2">
              <ChartComponent2 receivedData={posChart} userId={userIdd}/>
            </div>
          </div>
        </>)}
    </div>
  );
}
