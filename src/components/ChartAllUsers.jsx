import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import axiosClient from "../axios-client";
import UserBox from "../components/userBox";
import {
  Chart,
  LineElement,
  CategoryScale,
  LinearScale,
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

export default function ChartAllUsers() {
  const [receivedData, setReceivedData] = useState([]);
  const [amount, setAmount] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(1);
  const [userId, setUserId] = useState(null);
  const [people, setPeople] = useState([]);
  
  const fetchData = async () => {
    try {
      const response = await axiosClient.get(`/admin/statistics/statistical-view`);
      setChartValues(response.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData2 = async (userId, selectedWallet) => {
    try {
      let url = `/admin/statistics/statistical-view`;
      let hasParams = false;
    
      if (userId) {
        url += `?user_id=${userId}`;
        hasParams = true;
      }
    
      if (selectedWallet) {
        url += `${hasParams ? '&' : '?'}asset_id=${selectedWallet}`;
      }
    
      console.log(url);
      const [response, amountResponse] = await Promise.all([
        axiosClient.get(url),
        axiosClient.get(userId ? `/admin/statistics/total?user_id=${userId}&asset_id=${selectedWallet}` : `/admin/statistics/total`)
      ]);

      setAmount(amountResponse.data.data);
      setChartValues(response.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData2(userId, selectedWallet);
  }, [userId, selectedWallet]);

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

  const setChartValues = (chart) => {
    setReceivedData([]);
    if (chart.length > 0) {
      chart?.forEach(items => {
        items.transactions.forEach(item => {
          const datePart = item.created_at.split(" ")[0];
          if (item.asset_id === parseInt(selectedWallet)) {
            setReceivedData(prev => [...prev, { x: datePart, y: item.sum_amount }]);
          }
        });
      });
    }
  };

  const generateNext30DaysLabels = () => {
    const labels = [];
    const today = new Date();
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', calendar: 'persian' };

    for (let i = 30; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      labels.push(date.toLocaleDateString("fa-IR", options));
    }
    return labels;
  };

  const prepareChartData = (dataArray, labels) => {
    const chartData = Array(30).fill(0);

    dataArray.forEach((point) => {
      const formatterDate = convertToPersianAlphabet(point.x);
      const modifiedDatePart = formatterDate.replace(/-/g, "/");
      const dateIndex = labels.indexOf(modifiedDatePart);

      if (dateIndex !== -1) {
        chartData[dateIndex] = parseFloat(point.y);
      }
    });
    return chartData;
  };

  function convertToPersianAlphabet(inputDate) {
    const persianAlphabet = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    let persianDate = '';

    for (let char of inputDate) {
      if (!isNaN(parseInt(char))) {
        persianDate += persianAlphabet[parseInt(char)];
      } else {
        persianDate += char;
      }
    }

    return persianDate;
  }

  const labels = generateNext30DaysLabels();
  const chartData = prepareChartData(receivedData, labels);

  const data = {
    labels: labels,
    datasets: [
      {
        label: "POS",
        data: chartData,
        borderColor: "#008000",
        borderWidth: 3,
        pointBorderColor: "#009000",
        pointBorderWidth: 3,
        tension: 0.5,
        fill: true,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "#ffff");
          gradient.addColorStop(1, "white");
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
    width: "100%",
    height: "100%",
    padding: "20px",
    cursor: "pointer",
  };

  const handleSelectChange = (e) => {
    const newValue = e.target.value;
    setSelectedWallet(newValue);
  };

  const walletLabels = {
    "1": "POS",
    "2": "اینترنتی",
    "3": "حساب",
    "4": "چک",
    "5": "VIP",
    "6": "کارت"
  };

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="w-1/2 block text-gray-700 text-lg font-bold mb-2 py-4">
            نمودار آمار کلی
          </h1>
          <div className="flex items-center justify-between w-full px-2">
            <UserBox setUserId={setUserId} people={people} />
            <div className="w-1/2 flex flex-col gap-1 md:flex-row items-center justify-end">
              <span className="px-1">انتخاب نوع کیف پول :</span>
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
          <p className='flex items-center justify-center gap-2'>
            <span> جمع کل واریزی  : </span>
            <span className="block text-green-700">
              {amount ? new Intl.NumberFormat('fa-ir').format(amount.sum_deposits) : "در حال بارگذاری..."}
            </span>
            <span>ریال</span>
          </p>
        </div>

        <div className="w-full mt-10">
          <div className="w-full flex flex-col">
            <h1 className="font-bold text-lg text-color1 text-center mt-10">
              نمودار {walletLabels[selectedWallet] || "مقدار نامشخص"}
            </h1>
          </div>
          <div className="w-full min-h-[180px] md:min-h-96 flex flex-col md:flex-row gap-5 items-center justify-between">
            <div className="w-full">
              <Line data={data} options={options} style={containerStyle}></Line>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
