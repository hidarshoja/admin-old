
import { changeDate } from "../utils/change-date";
import { ThreeCircles } from "react-loader-spinner";

export default function TableBill({ data, isLoading }) {
  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
            {isLoading ? (
              <div className="flex justify-center items-center h-[50vh]">
                <ThreeCircles
                  visible={true}
                  height="100"
                  width="100"
                  color="#4fa94d"
                  ariaLabel="three-circles-loading"
                />
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                      تاریخ
                    </th>
                    <th className="py-4 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                      ساعت
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      نام مشتری
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      نوع کیف پول
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      نام کیف پول
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      نوع تراکنش
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      مبلغ
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      پس از کسر کارمزد
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      توضیحات
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      کد رهگیری سامانه
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      کد رهگیری بانک
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      کارمزد
                    </th>
                    <th className="px-3 py-4 text-center text-sm font-semibold text-gray-900">
                      وضعیت
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {data.length > 0 ? (
                    data.map((person) => (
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
                          ریالی
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.asset.name}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.related_to == 11
                            ? person.related_to_text
                            : person.type_text}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {new Intl.NumberFormat("fa-IR").format(person.amount)}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {new Intl.NumberFormat("fa-IR").format(
                            person.amount_after_fee
                          )}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.des ?? "-"}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.txid}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.bank_txid}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.fee ?? 0}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                          {person.status_text}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="13" className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                        موردی یافت نشد
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
