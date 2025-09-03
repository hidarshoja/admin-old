import React from 'react'

export default function Terminal({terminalData , }) {

    const posBankName = (pos_bank) => {
        switch (pos_bank) {
          case "1":
            return "وندا";
          case "2":
            return "ملت";
          case "3":
            return "پارسیان";
          case "4":
            return "کانیو";
          case "5":
            return "رفاه";
          case "6":
            return "کشاورزی";
          default:
            return "";
        }
      };
      
  return (
    <div>
         <div className="w-full h-auto py-2 flex items-center justify-center mt-8">
            {terminalData.length > 0 && (
              <table className="w-full">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border border-gray-400 p-2">ترمینال ID</th>
                    <th className="border border-gray-400 p-2">نام بانک</th>
                  </tr>
                </thead>
             
                <tbody>
                  {(() => {
                    const slicedTerminalData = terminalData.slice(-5); 
                    const renderedRows = [];
                    for (let i = 0; i < slicedTerminalData.length; i++) {
                      const terminal = slicedTerminalData[i];
                      renderedRows.push(
                        <tr key={terminal.id}>
                          <td className="border border-gray-400 p-2 text-center text-sm text-[#333]">
                            {terminal.terminal_id}
                          </td>
                          <td className="border border-gray-400 p-2 text-center text-sm text-[#333]">
                            {posBankName(terminal.pos_bank)}{" "}
                    
                          </td>
                        </tr>
                      );
                    }
                    return renderedRows;
                  })()}
                </tbody>
              </table>
            )}
          </div>
    </div>
  )
}
