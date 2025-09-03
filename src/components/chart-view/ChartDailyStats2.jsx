import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2"; // Import Bar instead of Line
import axiosClient from "../../axios-client";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import UserBox from "../UserBox";

import 'moment/locale/fa';

import {
  Chart,
  BarElement, // Import BarElement
  CategoryScale, // x axis
  LinearScale, // y axis
  Legend,
  Tooltip,
} from "chart.js";
import { formatDate } from "../../utils/change-date";

Chart.register(
  BarElement, // Register BarElement
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip
);

export default function ChartAllUsers() {
  const [receivedData, setReceivedData] = useState([]);
  const [xDataDeposits, setXDataDeposits] = useState([]);
  const [xDataWithdraws, setXDataWithdraws] = useState([]);
  const [amount, setAmount] = useState(0);
  const [dateBirth, setDateBirth] = useState(new DateObject());
  const [userId, setUserId] = useState(0);
  const [people, setPeople] = useState([]);
  const [selectedWallet, setSelectedWallet] = useState(1);


  useEffect(() => {
    const fetchData = async () => {
      setReceivedData([]);
      setXDataDeposits([]);
      setXDataWithdraws([]);
      const { formattedDateFrom, formattedDateTo } = formatDate(dateBirth, dateBirth);
      const url = `/admin/statistics/time-frame?start_date=${formattedDateFrom} 00:00:00&end_date=${formattedDateFrom} 23:59:59&transaction_type=1&asset_id=${selectedWallet}${userId ? `&user_id=${userId}` : ''}`;
      const url1 = `/admin/statistics/time-frame?start_date=${formattedDateFrom} 00:00:00&end_date=${formattedDateFrom} 23:59:59&transaction_type=-1&asset_id=${selectedWallet}${userId ? `&user_id=${userId}` : ''}`;
      console.log(url);
      console.log(userId);
      try {
        const responseDeposits = await axiosClient.get(url);
        const responseWithdraws = await axiosClient.get(url1);
        setChartValues(responseDeposits.data.data, responseWithdraws.data.data);
        console.log("مقدار چارت", responseDeposits.data, responseWithdraws.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [dateBirth, userId , selectedWallet]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosClient.get("/admin/users?per_page=200000");
        setPeople(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []);

  const setChartValues = (deposits, withdraws) => {
    const names = deposits.map(item => item.user.name);
    const depositValues = deposits.map(item => item.sum_deposits);
    const withdrawValues = withdraws.map(item => item.sum_withdraws);

    setReceivedData(names);
    setXDataDeposits(depositValues);
    setXDataWithdraws(withdrawValues);
  };

  useEffect(() => {
    let totalAmount = 0;
    xDataDeposits.forEach(amount => {
      totalAmount += parseInt(amount);
    });
    setAmount(totalAmount);
  }, [xDataDeposits]);

  const labels = receivedData;
  const data = {
    labels: labels, // Use generated labels for x-axis
    datasets: [
      {
        label: "واریز",
        data: xDataDeposits,
        backgroundColor: "#008000",
        borderColor: "#009000",
        borderWidth: 1,
        barThickness: 30,
        barPercentage: 5.0,

      },
      {
        label: "برداشت",
        data: xDataWithdraws,
        backgroundColor: "#FF0000",
        borderColor: "#FF0000",
        borderWidth: 1,
        barThickness: 30,
        barPercentage: 5.0,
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
          <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4">
            نگاه آماری روزانه
          </h1>
          <div className="w-full flex justify-between items-center">
            <UserBox setUserId={setUserId} people={people} />
            <div className="flex flex-col gap-2 lg:flex-row justify-center items-center">
              <div className="w-full flex flex-col items-center md:flex-row">
                <span className="block text-gray-700 text-sm font-bold  w-28">
                  انتخاب روز :
                </span>
                <DatePicker
                  calendar={persian}
                  locale={persian_fa}
                  value={dateBirth}
                  onChange={setDateBirth}
                  calendarPosition="bottom-right"
                  inputClass="custom-input"
                />
              </div>
              <div className="w-full flex flex-col gap-1 md:flex-row items-center justify-end">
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
        </div>

        <div className="w-full mt-10">
          <div className="w-full flex flex-col">
            <h1 className="font-bold text-lg text-color1 text-center mt-10">
              نمودار روزانه
            </h1>
          </div>
          <div className="w-full min-h-[180px] md:min-h-96 flex flex-col md:flex-row gap-5 items-center justify-between">
            <div className="w-full">
              <Bar data={data} options={options} style={containerStyle}></Bar>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
