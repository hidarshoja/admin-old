import  { useState } from "react";
import ChartAllUsers from "../components/ChartAllUsers";
import ChartDailyStats from "../components/chart-view/ChartDailyStats2";
import ChartMonthlyStats from "../components/chart-view/ChartMonthlyStats";
import ChartCustomerStats from "../components/chart-view/ChartCustomerStats";
import ChartRemainingStats from "../components/chart-view/ChartRemainingStats";

export default function StatisticsLook() {
  const [activeSection, setActiveSection] = useState('chartAllUsers');

  const buttonClasses = (section) =>
    `text-sm px-3 py-2 text-gray-100 border rounded-md ${
      activeSection === section ? 'bg-green-800' : 'bg-green-500 hover:bg-green-800'
    }`;

  return (
    <>
      <div className="w-full px-4">
        <h1 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
          نگاه آماری
        </h1>
      </div>
      <div className="flex gap-3 px-3 my-5 flex-wrap justify-center">
        <button
          className={buttonClasses('chartAllUsers')}
          onClick={() => setActiveSection('chartAllUsers')}>
          مشاهده آمار کلی
        </button>
        <button
          className={buttonClasses('dailyStats')}
          onClick={() => setActiveSection('dailyStats')}>
          مشاهده امار روزانه
        </button>
        <button
          className={buttonClasses('monthlyStats')}
          onClick={() => setActiveSection('monthlyStats')}>
          مشاهده امار ماهانه
        </button>
        <button
          className={buttonClasses('customerStats')}
          onClick={() => setActiveSection('customerStats')}>
          مشاهده امار کلی مشتری
        </button>
        <button
          className={buttonClasses('remainingStats')}
          onClick={() => setActiveSection('remainingStats')}>
          مشاهده کل باقی مانده
        </button>
      </div>
      {activeSection === 'chartAllUsers' && (
        <div>
          
          <ChartAllUsers />
        </div>
      )}
      {activeSection === 'dailyStats' && (<div>
        <ChartDailyStats />
        </div>)}
      {activeSection === 'monthlyStats' && (<div>
        <ChartMonthlyStats />
         </div>)}
      {activeSection === 'customerStats' && (<div>
         <ChartCustomerStats />
      </div>)}
      {activeSection === 'remainingStats' && (<div>
        <ChartRemainingStats />
      </div>)}
    </>
  );
}

