import CustomerDefinitionForm from "../components/formCustomerDefinition";
import { Toaster } from "react-hot-toast";
import NextTerminal from "../components/NextTerminal";
import CustomerCheckbox from "../components/CustomerCheckbox";
import { useState } from "react";
export default function CustomerDefinition() {
  const [items, setItems] = useState(null)
  const [terminalData, setTerminalData] = useState([]);
  const [errors, setErrors] = useState(null);

  return (
    <div>
      <div className="w-[95%] md:w-[80%] mx-auto">
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <h2 className="block text-gray-700 text-lg font-bold mb-2 py-4 ">
            تعریف مشتری{" "}
          </h2>
          <CustomerDefinitionForm setItems={setItems} errors={errors}/>
          <NextTerminal 
              setTerminalData={setTerminalData} terminalData={terminalData}
          />
          <CustomerCheckbox 
              items={items} 
              terminalData={terminalData}
              setErrors={setErrors}  
          />
        </div>
      </div>
      <Toaster
        position="top-left"
        reverseOrder={false} />
    </div>
  );
}
