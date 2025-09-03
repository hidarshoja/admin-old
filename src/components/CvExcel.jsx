import React, { useEffect, useState } from 'react'
import { CSVLink } from 'react-csv';
import axiosClient from '../axios-client';
import { changeDate } from '../utils/change-date';

const CvExcel = ({pages, nagative}) => {
    const [data2, setData2] = useState([]);

    // ! set initial per_page for first rendering
    useEffect(() => {
        const fetchUser2 = async () => {
            try {
                const response = await axiosClient.get(
                    "/admin/transactions?[related_to]=11&&per_page="+pages
                );
                setData2(response.data.data);
                console.log('set data with 1000: ', response.data.data)
            } catch (error) {
                console.log(error);
            }
        };
        fetchUser2();
    }, []);



    // ! set initial value of excel
    const csvData = data2.map((person) => ({
        تاریخ: changeDate(person.created_at).datePart,
        ساعت: changeDate(person.created_at).timePart,
        "نام مشتری": `${person.user.name} ${person.user.lastname}`,
        "نوع کیف پول": "ریالی",
        "نام کیف پول": person.asset.name,
        "نوع تراکنش": person.type_text,
        مبلغ: person.amount ?? "-",
        "پس از کسر کارمزد": person.amount_after_fee ?? "-",
        توضیحات: person.des ?? "-",
        "کد رهگیری سامانه": person.txid,
        "کد رهگیری بانک": person.bank_txid,
        کارمزد: person.fee ?? 0,
        وضعیت: person.status_text,
    }));

    return (
        <>
            {data2?.length ? (
                <CSVLink
                    data={csvData}
                    filename={"data.csv"}
                    className="bg-green-500 px-5 py-2 text-white rounded-lg text-sm cursor-pointer"
                >
                    خروجی اکسل
                </CSVLink>) : (
                <p className="bg-green-500 px-5 py-2 text-white rounded-lg text-sm cursor-pointer">در حال دریافت (
                    {nagative ? '- 1000' : '+ 1000'} 
                )...</p>
            )}
        </>

    )
}

export default CvExcel