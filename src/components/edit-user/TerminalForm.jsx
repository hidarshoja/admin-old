import { TrashIcon } from '@heroicons/react/20/solid';
import React, { useEffect, useState } from 'react'
import { posBankName } from "../../constant/bankName";
import { useSelector } from 'react-redux';

const TerminalForm = ({ terminalData, setTerminalData,person }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState(null)
    const [error, setError] = useState('')
  

    useEffect(() => {
        person?.terminals.map(item=>{
            setTerminalData(prev=>[
              ...prev,
              {
                terminal_id: String(item.terminal_id),
                pos_bank : String(item.pos_bank)
              }
            ])
          })
    }, [person])


    const handleChange = (e) => {
        setData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const removeTerminal = (index) => {
        setTerminalData(prev => prev.filter((_, i) => i !== index));
    }

    const handleRegistration = () => {
        if (!data?.pos_bank || !data?.terminal_id) {
            setError('اطلاعات را کامل کنید')
            return
        }

        // for (const terminal of terminalData) {
        //     if (terminal?.pos_bank == data?.pos_bank) {
        //         setError('این بانک قبلا انتخاب شده است');
        //         return
        //     }
        // }

        setTerminalData(prev => {
            if (prev.length >= 5) {
                prev = prev.slice(1);
            }
            return [...prev, data];
        });
        setData(null)
        setError('')
        setIsOpen(false)
    };

    return (
        <>
            <div className="mt-8">
                <button
                    onClick={()=>setIsOpen(true)}
                    className="border-2  py-1.5 px-6 flex items-center gap-3 text-[#333] rounded-md border-[#908282]"
                >
                    <span>اضافه نمودن پایانه بعدی</span>
                    <span className="text-white bg-red-500 w-6 h-6 rounded-full flex items-center justify-center">
                        +
                    </span>
                </button>
            </div>
            <div className="w-full h-auto py-2 flex items-center justify-center mt-8">
                {terminalData.length > 0 && (
                    <table className="w-full">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="border border-gray-400 p-2">ترمینال ID</th>
                                <th className="border border-gray-400 p-2">نام بانک</th>
                                <th className="border border-gray-400 p-2">عملیات</th>
                            </tr>
                        </thead>

                        <tbody>
                            {terminalData.map((item, index) => (
                                <tr key={index}>
                                    <td className="border border-gray-400 p-2 text-center text-sm text-[#333]">
                                        {item.terminal_id}
                                    </td>
                                    <td className="border border-gray-400 p-2 text-center text-sm text-[#333]">
                                        {posBankName(String(item.pos_bank))}
                                    </td>

                                    <td className="border border-gray-400 p-2 text-center text-sm text-[#333]">
                                        <button onClick={() => removeTerminal(index)}>
                                            <TrashIcon className="w-5 text-red-500" />
                                        </button>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
            {isOpen && (
                <div className="fixed top-0 left-0 w-full h-full flex items-center text-[#333] justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-8 rounded-md">
                        <h2 className="text-xl font-bold mb-4 text-[#333]">
                            اضافه نمودن پایانه
                        </h2>
                        <div className="mb-4">
                            <label htmlFor="username" className="block mb-1 text-[#333]">
                                ترمینال ID:
                            </label>
                            <input
                                type="text"
                                id="username"
                                className="border border-gray-400 p-1 rounded w-full"
                                name="terminal_id"
                                onChange={(e) => handleChange(e)}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="role" className="block mb-1 text-[#333]">
                                نام بانک :
                            </label>
                            <select
                                id="role"
                                className="border w-full border-gray-400 p-1 rounded"
                                name="pos_bank"
                                onChange={(e) => handleChange(e)}
                            >
                                <option value="0">
                                    انتخاب کنید
                                </option>
                                <option value="1">وندا</option>
                                <option value="2">ملت</option>
                                <option value="3">پارسیان</option>
                                <option value="4">kaino</option>
                                <option value="5">رفاه</option>
                                <option value="6">کشاورزی</option>
                            </select>
                            <small className="text-red-500 text-center mt-4 mx-auto">{error}</small>
                        </div>
                        <div className="flex justify-between">
                            <button
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                                onClick={() => setIsOpen(false)}
                            >
                                انصراف
                            </button>
                            <button
                                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                                onClick={handleRegistration}
                            >
                                ثبت
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default TerminalForm