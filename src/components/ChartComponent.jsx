import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import axios from "axios";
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
import { PersianDate } from "persian-date";
import axiosClient from "../axios-client";

Chart.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler
);

export default function ChartComponent({receivedData , userId}) {


  const generateNext30DaysLabels = () => {
    const labels = [];
    const today = new Date();
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', calendar: 'persian' };
    for (let i = 30; i >= 0; i--) {
      const date = new Date(today);
      
      date.setDate(today.getDate() - i);
      labels.push(date.toLocaleDateString("fa-IR",options)); // Assuming you're using Persian (Farsi) locale
    }
    return labels;
  };

  const prepareChartData = (dataArray, labels) => {
    const chartData = Array(30).fill(0);

    dataArray.forEach((point) => {
      const formatterDate = convertToPersianAlphabet(point.x)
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
    labels: labels, // Use generated labels for x-axis
    datasets: [
      {
        label: "IPG",
        data: chartData,
        borderColor: "#999999",
        borderWidth: 3,
        pointBorderColor: "#999999",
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
    width: "100%", // Set the width to 100%
    height: "100%",
    padding: "20px",
    cursor: "pointer",
  };

  const [amount, setAmount] = useState({})
  useEffect(() => {
    const getMount = async () => {
      try {
        const response = await axiosClient.get('/admin/users/' + userId)
        console.log(response.data)
        setAmount(response.data.data.assets[1]?.pivot)
      } catch (error) {
        console.log(error)
      }
    }
    if (userId != 0) {
      getMount()
    }
    
  }, [])
  return (
    <>
      <div className="w-full flex flex-col">
        <h1 className="font-bold text-lg text-color1 text-center mt-10">
          نمودار IPG
        </h1>
        <p className="font-bold text-sm text-color1 text-center mt-10">موجودی قابل برداشت : {new Intl.NumberFormat('fa-IR').format(amount?.amount ?? 0)} تومان </p>
        <p className="font-bold text-sm text-color1 text-center mt-10">موجودی غیر قابل برداشت : {new Intl.NumberFormat('fa-IR').format(amount?.non_withdrawal ?? 0)} تومان </p>
      </div>
      <div className="w-full min-h-[180px] md:min-h-96  flex flex-col md:flex-row gap-5 items-center justify-between">
        <div className="w-full">
          <Line data={data} options={options} style={containerStyle}></Line>
        </div>
      </div>
    </>
  );
}
