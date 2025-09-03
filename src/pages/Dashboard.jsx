import { useState, useEffect } from "react";
import BoxDashboard from "../components/boxDashboard";
import axiosClient from "../axios-client";
import { ThreeCircles } from "react-loader-spinner";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("walletBalance");
  const [cryptoWallets, setCryptoWallets] = useState([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    setLoading(true)
    axiosClient
      .get("/admin/dashboard")
      .then((response) => {
        const data = response.data;
       
        setCryptoWallets(data.data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching data in Dashbord:", error);
      });
  }, []);

  if (loading) {
    return (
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
    )
  }

  return (
    <div className="w-full">
      <div className="w-[95%] md:w-[80%] mx-auto flex items-center justify-around border border-1 p-3 rounded-lg bg-gray-200">
        <span
          className={`text-color1 rounded-lg py-2 text-[12px] lg:text-sm  text-center w-1/5 font-semibold cursor-pointer ${activeTab === "walletBalance" ? "bg-green-400 text-color3" : ""
            }`}
          onClick={() => setActiveTab("walletBalance")}
        >
          موجودی کیف ریال
        </span>
        <span
          className={`text-color1 rounded-lg py-2 text-[12px] lg:text-sm  text-center w-1/5 font-semibold cursor-pointer ${activeTab === "cryptoWallets" ? "bg-green-400 text-color3" : ""
            }`}
          onClick={() => setActiveTab("cryptoWallets")}
        >
          موجودی کیف های ارزی
        </span>
        <span
          className={`text-color1 rounded-lg py-2 text-[12px] lg:text-sm  text-center w-1/5 font-semibold cursor-pointer ${activeTab === "cryptoAssets" ? "bg-green-400 text-color3" : ""
            }`}
          onClick={() => setActiveTab("cryptoAssets")}
        >
          موجودی کیف های رمز ارزی
        </span>
        <span
          className={`text-color1 rounded-lg py-2 text-[12px] lg:text-sm  text-center w-1/5 font-semibold cursor-pointer ${activeTab === "goldWallets" ? "bg-green-400 text-color3" : ""
            }`}
          onClick={() => setActiveTab("goldWallets")}
        >
          موجودی کیف های طلا
        </span>
        <span
          className={`text-color1 rounded-lg py-2 text-[12px] lg:text-sm  text-center w-1/5 font-semibold cursor-pointer ${activeTab === "regularWallet" ? "bg-green-400 text-color3" : ""
            }`}
          onClick={() => setActiveTab("regularWallet")}
        >
          موجودی کیف پول
        </span>
      </div>
      <div className="mt-10 m-auto w-[98%] md:w-[79%]">
        {activeTab === "walletBalance" && (
          <div className="flex gap-5 items-center justify-center flex-wrap">
            {cryptoWallets.map((item) => {
              if (item.pivot.status == 1) {
                return (
                  <BoxDashboard
                    key={item.id}
                    icon={item.icon}
                    title={item.name}
                    price={item.pivot.amount}
                  />
                )
              }

            })}
          </div>
        )}
        {activeTab === "cryptoWallets" && (
          <div className="relative">
            <div className="flex gap-5 items-center justify-center flex-wrap  pointer-events-none">
              {cryptoWallets.map((item) => (
                <BoxDashboard
                  key={item.id}
                  icon={item.icon}
                  title={item.name}
                  price={item.pivot.amount}
                  id={item.id}
                />
              ))}
            </div>

            <img src="/img/dow.png" alt="" className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[350px]" />

            <div style={{ background: 'rgba(255, 255, 255, 0.8)' }} className="absolute top-0 left-0 w-full h-full bg-opacity-20 backdrop-filter backdrop-blur-md"></div>
          </div>
        )}
        {activeTab === "cryptoAssets" && (
          <div className="relative">
            <div className="flex gap-5 items-center justify-center flex-wrap  pointer-events-none">
              {cryptoWallets.map((item) => (
                <BoxDashboard
                  key={item.id}
                  icon={item.icon}
                  title={item.name}
                  price={item.pivot.amount}
                  id={item.id}
                />
              ))}
            </div>

            <img src="/img/dow.png" alt="" className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[350px]" />

            <div style={{ background: 'rgba(255, 255, 255, 0.8)' }} className="absolute top-0 left-0 w-full h-full bg-opacity-20 backdrop-filter backdrop-blur-md"></div>
          </div>
        )}
        {activeTab === "goldWallets" && (
          <div className="relative">
            <div className="flex gap-5 items-center justify-center flex-wrap  pointer-events-none">
              {cryptoWallets.map((item) => (
                <BoxDashboard
                  key={item.id}
                  icon={item.icon}
                  title={item.name}
                  price={item.pivot.amount}
                  id={item.id}
                />
              ))}
            </div>

            <img src="/img/dow.png" alt="" className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[350px]" />

            <div style={{ background: 'rgba(255, 255, 255, 0.8)' }} className="absolute top-0 left-0 w-full h-full bg-opacity-20 backdrop-filter backdrop-blur-md"></div>
          </div>
        )}
        {activeTab === "regularWallet" && (
          <div className="relative">
            <div className="flex gap-5 items-center justify-center flex-wrap  pointer-events-none">
              {cryptoWallets.map((item) => (
                <BoxDashboard
                  key={item.id}
                  icon={item.icon}
                  title={item.name}
                  price={item.pivot.amount}
                  id={item.id}
                />
              ))}
            </div>

            <img src="/img/dow.png" alt="" className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[350px]" />

            <div style={{ background: 'rgba(255, 255, 255, 0.8)' }} className="absolute top-0 left-0 w-full h-full bg-opacity-20 backdrop-filter backdrop-blur-md"></div>
          </div>
        )}
      </div>
    </div>
  );
}
