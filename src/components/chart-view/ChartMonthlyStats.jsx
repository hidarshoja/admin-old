import { useState } from "react";

import DatePicker, { DateObject } from "react-multi-date-picker";

import DepositChart from "./DepositChart";
import WithdrawalChart from "./WithdrawalChart";

import "moment/locale/fa";

import {
  Chart,
  BarElement, // Import BarElement
  CategoryScale, // x axis
  LinearScale, // y axis
  Legend,
  Tooltip,
} from "chart.js";

Chart.register(
  BarElement, // Register BarElement
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip
);

export default function ChartAllUsers() {


  const [activeChartType, setActiveChartType] = useState("deposit");

  const handleChartTypeChange = (type) => {
    setActiveChartType(type);
  };

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4">
          نگاه آماری ماهانه
        </h1>

        <div className="w-full mt-10">
          <div className="w-full flex text-center">
            <div
              className={`w-1/2 border-b-2 py-2 text-white border-green-700 cursor-pointer ${
                activeChartType === "deposit" ? "bg-green-600" : "bg-green-400"
              }`}
              onClick={() => handleChartTypeChange("deposit")}
            >
              واریز
            </div>
            <div
              className={`w-1/2 border-b-2 py-2 text-white border-green-700 cursor-pointer ${
                activeChartType === "withdrawal" ? "bg-red-600" : "bg-red-400"
              }`}
              onClick={() => handleChartTypeChange("withdrawal")}
            >
              برداشت
            </div>
          </div>

          <div className="w-full flex flex-col">
            <h1 className="font-bold pb-6 text-lg text-color1 text-center mt-10">
              نمودار ماهانه
            </h1>
          </div>
          <div className="w-full min-h-[180px] md:min-h-96  flex flex-col md:flex-row gap-5 items-center justify-between">
            {activeChartType === "deposit" && <DepositChart />}
            {activeChartType === "withdrawal" && <WithdrawalChart />}
          </div>
        </div>
      </div>
    </>
  );
}
