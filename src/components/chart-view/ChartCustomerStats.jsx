
import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import axiosClient from "../../axios-client";
import UserBox from "../userBox";
import jalaali from 'jalaali-js';

import {
  Chart,
  LineElement,
  CategoryScale, // x axis
  LinearScale, // y axis
  PointElement,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

Chart.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler
);


const convertToJalali = (gregorianDate) => {
  const [year, month, day] = gregorianDate.split('-').map(Number);
  const { jy, jm, jd } = jalaali.toJalaali(year, month, day);
  return `${jy}-${jm}-${jd}`;
};



export default function ChartAllUsers() {
  const [receivedData1, setReceivedData1] = useState([]);
  const [receivedData2, setReceivedData2] = useState([]);
  const [dateValue, setDateValue] = useState([]);
  const [amount, setAmount] = useState(0);
  const [userId, setUserId] = useState(0);
  const [people, setPeople] = useState([]);
  const [selectedWallet, setSelectedWallet] = useState(1);
  const [jalaliDates, setJalaliDates] = useState([]);

  const convertDates = (dates) => {
    const convertedDates = dates.map(date => convertToJalali(date));
    setJalaliDates(convertedDates);
  };

  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosClient.get("/admin/users?per_page=200000");
        setPeople(res.data.data);
      } catch (error) {
        console.log("error in transaction: ", error);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosClient.get(`/admin/statistics/user-time-frame?start_date=1970-05-20 00:00:00&end_date=2999-05-20 23:59:59&asset_id=${selectedWallet}&user_id=`+userId);
         setChartValues(response.data.data)
       console.log("مقدار چارت", response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [userId ,selectedWallet ]);

  const setChartValues = (chart) => {
    const reversedChart = chart.reverse();
    setReceivedData1([]);
    setReceivedData2([]);
    setDateValue([])
    if (reversedChart.length > 0) {
      reversedChart?.map(items => {
       
            setReceivedData1(prev => [...prev,  items?.sum_deposits ]);
          
            setReceivedData2(prev => [...prev, items?.sum_withdraws ]);
            setDateValue(prev=> [...prev,items?.date] )
        });
      };
    }
 

  useEffect(() => {
    let totalAmount = 0;
    receivedData1.forEach(amount => {
      totalAmount += parseInt(amount);
    });
    setAmount(totalAmount);
  }, [receivedData1]);

 
useEffect(() => {
  convertDates(dateValue);
}, [dateValue?.length])


 const labels =jalaliDates
  const chartData1 = receivedData1
  const chartData2 = receivedData2


  const data = {
    labels: labels, // Use generated labels for x-axis
    datasets: [
      {
        label: "واریز",
        data: chartData1,
        borderColor: "#008000",
        borderWidth: 3,
        pointBorderColor: "#009000",
        pointBorderWidth: 3,
        tension: 0.5,
        fill: false,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "#ffff");
          gradient.addColorStop(1, "white");
          return gradient;
        },
      },
      {
        label: "برداشت",
        data: chartData2,
        borderColor: "#FF0000",
        borderWidth: 3,
        pointBorderColor: "#FF0000",
        pointBorderWidth: 3,
        tension: 0.5,
        fill: false,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          return gradient;
        },
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        labels: {
          font: {
            size: 15,
            family: "vazir",
          },
        },
      },
    },
    responsive: true,
    scales: {
      y: {
        ticks: {
          font: {
            size: 12,
            weight: "bold",
            family: "vazir",
          },
        },
        title: {
          display: true,
          text: "",
          padding: {
            bottom: 10,
          },
          font: {
            size: 14,
            family: "vazir",
          },
        },
        min: 50,
      },
      x: {
        ticks: {
          font: {
            size: 12,
            weight: "bold",
            family: "vazir",
          },
        },
        title: {
          display: true,
          text: "",
          padding: {
            top: 10,
          },
          font: {
            size: 14,
            family: "vazir",
          },
        },
      },
    },
  };

  const containerStyle = {
    width: "100%", // Set the width to 100%
    height: "100%",
    padding: "20px",
    cursor: "pointer",
  };

  const handleSelectChange = (e) => {
    const newValue = e.target.value;
    setSelectedWallet(newValue);
  };

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
            نگاه آماری کلی مشتری
          </h1>
        </div>
        <div className="flex flex-col md:flex-row gap-3 justify-between items-start md:items-center">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
            <span>انتخاب کاربر :</span>
            <UserBox setUserId={setUserId} people={people} />
          </div>
          <p className='flex items-center justify-center gap-2'>
            <span>موجودی کل : </span>
            <span className="block text-green-700">{new Intl.NumberFormat('fa-ir').format(amount)}</span>
            <span>ریال</span>
          </p>
            <div className="flex flex-col gap-1 md:flex-row items-center justify-end">
              <span className="px-1"> نوع کیف پول :</span>
              <select
                name="nameWallet"
                id="nameWallet"
                className="px-3 py-1.5 border border-gray-300 rounded w-[200px]"
                value={selectedWallet}
                onChange={handleSelectChange}
              >
                <option value="1">pos</option>
                <option value="2"> اینترنتی</option>
                <option value="3">حساب </option>
                <option value="4">چک</option>
                <option value="5">vip </option>
                <option value="6"> کارت</option>
              </select>
            </div>
        </div>
      </div>
      <div className="w-full mt-10">
        <div className="w-full flex flex-col">
          <h1 className="font-bold text-lg text-color1 text-center mt-10">
            نمودار امار کلی
          </h1>
        </div>
        <div className="w-full min-h-[180px] md:min-h-96  flex flex-col md:flex-row gap-5 items-center justify-between">
          <div className="w-full">
            <Line data={data} options={options} style={containerStyle}></Line>
          </div>
        </div>
      </div>
    </>
  );
}
