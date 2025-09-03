import { useState ,useEffect } from "react";
import { Bar } from "react-chartjs-2";
import axiosClient from "../../axios-client";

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

export default function ChartAllUsers() {
    const [receivedData , setReceivedData] = useState([]);
    const [amount , setAmount] = useState([]);
    const [selectedWallet, setSelectedWallet] = useState(1);
   const[price , setPrice] = useState(null)
    //statistics/total?asset_id=2&user_id=33
  //statistics/users-inventory?asset_id=1
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await axiosClient.get(`/admin/statistics/total?asset_id=${selectedWallet}`);
          const response2 = await axiosClient.get(`/admin/statistics/users-inventory?asset_id=${selectedWallet}`);
          setPrice(response.data.data)
         setChartValues(response2.data.data)
          console.log("response2.data.data" , response2.data.data);
  
          console.log("مقدار  چارت" , response.data);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };
      fetchData();
    }, [selectedWallet]);

    const setChartValues = (chart) => {
      setReceivedData([])
      if (chart.length > 0) {
        
       
        chart?.map(items => {
         
  
          
              setReceivedData(perv => [...perv, items.name])
              setAmount(perv => [...perv, items.amount])
              
            
          })
        }
      }
    

    const handleSelectChange = (e) => {
      const newValue = e.target.value;
      setSelectedWallet(newValue);
      
    };
   




  
    const labels = receivedData;
    const chartData = amount;
  
    const data = {
      labels: labels, // Use generated labels for x-axis
      datasets: [
        {
          label: "POS",
          data: chartData,
          backgroundColor: "#663388",
          borderColor: "#663388",
          borderWidth: 1,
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
  
    return (
      <>
       <div className="px-4 sm:px-6 lg:px-8">
   
   <div>
   <div className="flex items-center justify-between w-full">
      <h1 className="w-1/2 block text-gray-700 text-lg font-bold mb-2 py-4 ">
      مشاهده کل باقی مانده
      </h1>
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
        <span>موجودی کل : </span>
        <span className="block text-green-700">{new Intl.NumberFormat('fa-ir').format(price?.sum_deposits - price?.sum_withdraws)}</span>
        <span>ریال</span>
    </p>
    <p className='flex items-center justify-center gap-2 py-2'>
        <span> کل واریزی ها : </span>
        <span className="block text-green-700">{new Intl.NumberFormat('fa-ir').format(price?.sum_deposits)}</span>
        <span>ریال</span>
    </p>
    <p className='flex items-center justify-center gap-2'>
        <span> کل برداشت ها : </span>
        <span className="block text-green-700">{new Intl.NumberFormat('fa-ir').format(price?.sum_withdraws)}</span>
        <span>ریال</span>
    </p>
   </div>
  
 
     
      <div className="w-full mt-10">
      <div className="w-full flex flex-col">
          <h1 className="font-bold text-lg text-color1 text-center mt-10">
            نمودار کل
          </h1>
        </div>
        <div className="w-full min-h-[180px] md:min-h-96  flex flex-col md:flex-row gap-5 items-center justify-between">
          <div className="w-full">
            {/* <Line data={data} options={options} style={containerStyle}></Line> */}
            <Bar data={data} options={options} style={containerStyle}></Bar>
          </div>
        </div>
      </div>
    </div>
        
      </>
    );
}
