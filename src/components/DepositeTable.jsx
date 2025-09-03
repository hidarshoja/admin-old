import React, { useEffect, useState } from 'react'
import { changeDate } from '../utils/change-date';
import axiosClient from '../axios-client';
import { errorMessage, successMessage } from '../utils/Toastiy';

const DepositeTable = () => {
    const [status, setStatus] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [bankCode, setBankCode] = useState("");
    const [reject, setReject] = useState("");
    const [data, setData] = useState([]);
    const [isChange, setIsChange] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClient.get(
                    "/admin/transactions?f[type]=" + -1
                );
                const filter = response.data.data.filter(item => item.status !== 100 && item.status !== -100 && item.related_to !== 11)
                setData(filter);
                console.log("data for transaction : ", response.data.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, [isChange]);

    const changeStatus = (event, id) => {
        const newStatus = event.target.value;
        setData(prevData =>
            prevData.map(row =>
                row.id === id ? { ...row, status: newStatus } : row
            )
        );
        setStatus(event.target.value)
    };

    const toggleModal = (id) => {
        setSelectedId(id);
        setModalOpen(!modalOpen);
    };

    const handleSubmit = async (id) => {
        try {
            let postData = {};
            if (status != 100) {
                postData = {
                    status: +status, // -100,100
                    ext: {
                        reject_reason: reject,
                    },
                };
            } else {
                postData = {
                    status: +status, // -100,100
                    bank_txid: +bankCode,
                };
            }

            if (status == -10) {
                postData = {
                    status: +status, // -100,100
                    ext: {
                        back_reject: reject,
                    },
                };
            }

            const response = await axiosClient.put(
                `/admin/transactions/${id}/confirm`,
                postData
            );

            console.log("Data sent successfully:", response.data);
            successMessage("عملیات با موفقیت انجام شد");
            setIsChange(!isChange);
        } catch (error) {
            console.error("Error sending data:", error);
            errorMessage(error.response.data.message);
        }
    };
    return (
        <div className="mt-8 flow-root">
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-300">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th
                                        scope="col"
                                        className="py-4 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
                                    >
                                        تاریخ
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        ساعت
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        نام مشتری
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        نام ذینفع
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        شماره شبا
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        نوع کیف برداشت
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        مبلغ (ریال)
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        توضیحات
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        کد رهگیری
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        دلیل رد
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        نتیجه
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-3 py-4 text-center text-sm font-semibold text-gray-900"
                                    >
                                        عملیات
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {data.length > 0 ?
                                    data.map((person, index) => {
                                        return (
                                            <tr key={person.id}>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {changeDate(person.created_at).datePart}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {changeDate(person.created_at).timePart}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {person.user.name + " " + person.user.lastname}
                                                </td>

                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {person?.transactionable.beneficiary?.name}
                                                </td>

                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {person?.transactionable.beneficiary?.sheba}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {person.asset.name}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    {new Intl.NumberFormat("fa-IR").format(
                                                        person.amount
                                                    )}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    <span
                                                        onClick={() => toggleModal(person.id)}
                                                        className="text-blue-500 cursor-pointer"
                                                    >
                                                        مشاهده توضیحات
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    <input
                                                        type="number"
                                                        className="py-[2px] border border-1 border-gray-400 outline-none rounded-md w-20 px-1"
                                                        onChange={(e) => setBankCode(e.target.value)}
                                                    />
                                                </td>

                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    <textarea name="reject" id="" cols="20" rows="3" className="border border-gray-500 rounded p-3 "
                                                        onChange={(e) => setReject(e.target.value)}></textarea>
                                                </td>

                                                <td className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                                                    <select
                                                        value={person.status}
                                                        onChange={(event) =>
                                                            changeStatus(event,person.id)
                                                        }
                                                        name="payment_method"
                                                        className="border border-1 border-gray-300 rounded-lg w-24 outline-none"
                                                    >
                                                        <option
                                                            value="-100"
                                                        >
                                                            رد شده
                                                        </option>
                                                        <option value="0" >
                                                            در انتظار بررسی
                                                        </option>
                                                        <option value="-10" >
                                                            مشکل دار
                                                        </option>
                                                        <option
                                                            value="10"
                                                        >
                                                            درصف بانک
                                                        </option>
                                                        <option
                                                            value="100"

                                                        >
                                                            تایید شده
                                                        </option>
                                                    </select>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                    <span
                                                        className="px-2 py-1 rounded-lg bg-green-500 text-white cursor-pointer"
                                                        onClick={() => handleSubmit(person.id)}
                                                    >
                                                        ثبت
                                                    </span>
                                                </td>
                                                <td className="px-3 py-4 text-sm text-gray-500 text-center">
                                                    {modalOpen && selectedId === person.id && (
                                                        <div className="fixed inset-0 bg-black bg-opacity-50  flex justify-center items-center">
                                                            <div className="bg-white py-4 px-4 rounded-lg w-3/4 md:w-2/4 mx-auto">
                                                                <div className="flex items-center justify-end w-full pb-5">
                                                                    <button
                                                                        onClick={() => toggleModal(person.id)}
                                                                        className="w-6 h-6 cursor-pointer rounded-full bg-slate-800 text-white flex items-center justify-center"
                                                                    >
                                                                        x
                                                                    </button>
                                                                </div>
                                                                <p className="py-8">{person.des}</p>
                                                            </div>
                                                        </div>
                                                    )}

                                                </td>
                                            </tr>
                                        );

                                        return null;
                                    }) : (
                                        <tr>
                                            <td colSpan="13" className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                                                موردی یافت نشد
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DepositeTable