// import { useState, useEffect } from "react";
// import DatePicker, { DateObject } from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";
// import axiosClient from "../axios-client";

// export default function Contradiction() {
//   const codes = [
//     5944033, 5584404, 55555, 4494440, 666660,
//     5505505, 444044, 85585, 48484, 8448484,
//     484848, 484848, 48448, 55575
//   ];
//   const [dateBirth, setDateBirth] = useState(new DateObject());
//   const [dateBirth2, setDateBirth2] = useState(new DateObject());
//   const [checkedItems, setCheckedItems] = useState(new Array(codes.length).fill(false));

//   const handleSelectAllChange = (event) => {
//     const checked = event.target.checked;
//     setCheckedItems(new Array(codes.length).fill(checked));
//   };

//   const handleCheckboxChange = (index) => (event) => {
//     const newCheckedItems = [...checkedItems];
//     newCheckedItems[index] = event.target.checked;
//     setCheckedItems(newCheckedItems);
//   };

//   return (
//     <div className='p-2 md:p-4 lg:p-10'>
//       <h1 className='text-lg font-bold lg:text-2xl text-[#333] py-3'>
//         مغایرت گیری براساس بازه زمانی
//       </h1>
//         <div className='flex items-center py-1 mt-8 gap-2'>
//           <input
//             type="checkbox"
//             id="select-all"
//             onChange={handleSelectAllChange}
//             checked={checkedItems.every(Boolean)}
//             className='mr-2'
//           />
//           <label htmlFor="select-all" className='text-[#333] font-bold'>
//             Select All
//           </label>
//         </div>
//      <div className='flex flex-col md:flex-row gap-6'>
//      <div className='w-full md:w-1/3 border border-[#797878] h-64 overflow-y-auto custom-scrollbar'>
//         <div>
//           {codes.map((code, index) => (
//             <div key={index} className='flex items-center py-1 gap-2'>
//               <input
//                 type="checkbox"
//                 id={`checkbox-${code}`}
//                 onChange={handleCheckboxChange(index)}
//                 checked={checkedItems[index]}
//                 className='mr-2'
//               />
//               <label htmlFor={`checkbox-${code}`} className='text-[#333] text-sm'>
//                 {code}
//               </label>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="w-full md:w-1/3 flex flex-col gap-3">
//       <div className=" w-full">
//           <label
//             htmlFor="date-picker"
//             className="block text-sm font-medium leading-6 py-1 text-right"
//           >
//             از تاریخ :
//             <span className="text-[8px] text-red-500">
//               (بازه نباید بیشتر از یک ماه باشد)
//             </span>
//           </label>
//           <DatePicker
//             id="date-picker"
//             calendar={persian}
//             locale={persian_fa}
//             value={dateBirth}
//             onChange={setDateBirth}
//             calendarPosition="bottom-right"
//             inputClass="block w-full rounded-md border-0 pr-2 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//           />
//         </div>
//         <div className="w-full">
//           <label
//             htmlFor="date-picker"
//             className="block text-sm font-medium leading-6 py-1 text-right"
//           >
//             تا تاریخ :
//           </label>
//           <DatePicker
//             id="date-picker"
//             calendar={persian}
//             locale={persian_fa}
//             value={dateBirth2}
//             onChange={setDateBirth2}
//             calendarPosition="bottom-right"
//             inputClass="block w-full rounded-md border-0 pr-2 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//           />
//         </div>
//       </div>
//         <div className="w-full md:w-1/3 flex flex-col gap-3 justify-start">
//           <button className="bg-red-500 mt-8 text-white px-4 py-2 rounded-md shadow hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500">
//             انصراف
//           </button>
//           <button
//             className="bg-green-500 text-white px-4 py-2 rounded-md shadow hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          
//           >
//             جستجو
//           </button>
//         </div>
//      </div>
    
//     </div>
//   );
// }
