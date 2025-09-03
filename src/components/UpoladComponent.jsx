// import  { useState } from "react";
// import { Upload, Button, Space, Typography, Progress } from "antd";
// import axios from "axios";

// const UploadComponent = () => {
//   const [formData, setFormData] = useState({});
//   const [failedFiles, setFailedFiles] = useState([]);
//   const [uploadMessage, setUploadMessage] = useState({ text: "", color: "" });

//   const handleSuccess = () => {
//     setUploadMessage({ text: "بارگیری با موفقیت انجام شد", color: "green" });
//     setTimeout(() => setUploadMessage({ text: "", color: "" }), 10000);
//   };

//   const handleError = () => {
//     setUploadMessage({ text: "بارگیری با خطا انجام شد", color: "red" });
//     setTimeout(() => setUploadMessage({ text: "", color: "" }), 10000);
//   };

//   const handleFile = ({ file, onSuccess, onError }) => {
//     const getFileObj = (progress, estimated) => {
//       return {
//         name: file.name,
//         uid: file.uid,
//         progress: progress,
//         estimated: estimated,
//       };
//     };
//     axios
//       .post("https://jsonplaceholder.typicode.com/posts", file, {
//         onUploadProgress: (event) => {
//           try {
//             setFormData((prevFiles) => {
//               const updatedFiles = {
//                 ...prevFiles,
//                 [file.uid]: getFileObj(event.loaded / event.total, event.total),
//               };
//               return updatedFiles;
//             });
//             console.log(files);
//           } catch (error) {
//             console.log(error);
//           }
//         },
//       })
//       .then(() => {
//         onSuccess();
//         handleSuccess()
//       })
//       .catch(() => {
//         onError();
//         setFailedFiles((prevFailedFiles) => [...prevFailedFiles, file.uid]);
//         handleError();
//       });
//   };

//   const handleRemove = (file) => {
//     setFormData((prevFiles) => {
//       const updatedFiles = { ...prevFiles };
//       delete updatedFiles[file.uid];
//       return updatedFiles;
//     });
//     setFailedFiles((prevFailedFiles) =>
//       prevFailedFiles.filter((uid) => uid !== file.uid)
//     );
//   };

//   const handleRetryUpload = () => {
//     setFailedFiles([]);
//     Object.values(files).forEach((file) => {
//       handleFile({
//         file: { name: file.name, uid: file.uid },
//         onSuccess: () => {},
//         onError: () => {},
//       });
//     });
//   };

//   return (
//     <>
//       <div className="flex gap-3 items-center justify-center h-auto w-[100%] mt-6">
//         <Space direction="vertical" style={{ width: "100vw" }}>
//           <Upload
//             iconRender={() => null}
//             showUploadList={{ showRemoveIcon: true }}
//             accept=".csv, .pptx, .docx, .xlsm, .xlsx, .mp4"
//             multiple
//             listType="picture"
//             customRequest={handleFile}
//             onRemove={handleRemove}
//           >
//             <div className=" w-[142%] px-10 lg:px-0  h-20 flex items-center justify-center border-2 border-dashed rounded-md">
//               <Button>انتخاب فایل</Button>
//             </div>
//           </Upload>
//           {Object.values(files).map((file, index) => (
//             <Space
//               direction="vertical"
//               key={index}
//               style={{
//                 background: "rgba(0,0,0,0.05)",
//                 width: "100%",
//                 padding: 8,
//               }}
//             >
//               <Space>
//                 <Typography>{file.name}</Typography>
//                 <Typography.Text style={{ fontSize: 10 }} type="secondary">
//                   اتمام بارگذاری در{" "}
//                   {typeof file.estimated === "number" && !isNaN(file.estimated)
//                     ? Math.ceil(file.estimated)
//                     : 0}
//                   ثانیه
//                 </Typography.Text>
//               </Space>
//               <Progress percent={Math.ceil(file.progress * 100)} />
//             </Space>
//           ))}
//         </Space>
//         <div className="py-4 absolute w-1/2  left-8 flex items-center justify-end top-[90px]">
//           <div>
//             {failedFiles.length > 0 && (
//               <Space
//                 direction="vertical"
//                 style={{
//                   width: "18vw",
//                   "@media screen and (min-width: 1000px)": {
//                     width: "10vw",
//                   },
//                 }}
//               >
//                 <div className="w-[100%]  min-h-20 flex items-center justify-center border-2 border-dashed rounded-md">
//                   <Button
//                     className="text-sm text-red-400 h-auto"
//                     onClick={handleRetryUpload}
//                   >
//                     بارگذاری مجدد
//                   </Button>
//                 </div>
//               </Space>
//             )}
//           </div>
//         </div>
//       </div>
//       {uploadMessage.text && (
//         <p className="py-3" style={{ color: uploadMessage.color }}>{uploadMessage.text}</p>
//       )}

//     </>
//   );
// };

// export default UploadComponent;

// مثال دوم
// import { useState } from "react";
// import { Upload, Button, Space, Typography, Progress } from "antd";
// import axios from "axios";
// import axiosClient from "../axios-client";
// const UploadComponent = () => {
//   const [formData, setFormData] = useState({});
//   const [failedFiles, setFailedFiles] = useState([]);
//   const [uploadMessage, setUploadMessage] = useState({ text: "", color: "" });

//   const handleSuccess = () => {
//     setUploadMessage({ text: "بارگیری با موفقیت انجام شد", color: "green" });
//     setTimeout(() => setUploadMessage({ text: "", color: "" }), 10000);
//   };

//   const handleError = () => {
//     setUploadMessage({ text: "بارگیری با خطا انجام شد", color: "red" });
//     setTimeout(() => setUploadMessage({ text: "", color: "" }), 10000);
//   };

//   const handleFile = ({ file, onSuccess, onError }) => {
//     const getFileObj = (progress, estimated) => {
//       return {
//         type: file.name,
//         src: file.uid,
//         progress: progress,
//         estimated: estimated,
//       };
//     };
//     axios
//       .post("https://jsonplaceholder.typicode.com/posts", file, {
//         onUploadProgress: (event) => {
//           try {
//             setFormData((prevFiles) => {
//               const updatedFiles = {
//                 ...prevFiles,
//                 [file.uid]: getFileObj(event.loaded / event.total, event.total),
//               };
//               return updatedFiles;
//             });
//           } catch (error) {
//             console.log(error);
//           }
//         },
//       })
//       .then(() => {
//         onSuccess();
//         handleSuccess();
//       })
//       .catch(() => {
//         onError();
//         setFailedFiles((prevFailedFiles) => [...prevFailedFiles, file.uid]);
//         handleError();
//       });
//   };

//   const handleRemove = (file) => {
//     setFormData((prevFiles) => {
//       const updatedFiles = { ...prevFiles };
//       delete updatedFiles[file.uid];
//       return updatedFiles;
//     });
//     setFailedFiles((prevFailedFiles) =>
//       prevFailedFiles.filter((uid) => uid !== file.uid)
//     );
//   };

//   const handleRetryUpload = () => {
//     setFailedFiles([]);
//     Object.values(formData).forEach((file) => {
//       handleFile({
//         file: { name: file.name, uid: file.uid },
//         onSuccess: () => {},
//         onError: () => {},
//       });
//     });
//   };

//   // const handleSubmit = () => {

//   //   console.log("formData" , formData);

//   //   axiosClient
//   //     .post("/admin/pos-files", formData)
//   //     .then(() => {
//   //       setUploadMessage({ text: "ارسال موفقیت‌آمیز بود", color: "green" });
//   //     })
//   //     .catch(() => {
//   //       setUploadMessage({ text: "ارسال با خطا مواجه شد", color: "red" });
//   //     });
//   // };

//   const handleSubmit = () => {
//     const formData = new FormData();

//     Object.values(formData).forEach((file) => {
//       formData.append("formData[]", JSON.stringify({
//         key: "1",
//         type: "file",
//         src: `postman-cloud:///${file.uid}`,
//         disabled: true,
//         pos_bank : 1 ,
//         file : 1,
//         message : "سلام"

//       }));
//     });

//     // Debugging: Log formData content
//     for (const pair of formData.entries()) {
//       console.log(pair[0], pair[1]);
//     }

//     axiosClient
//       .post("/admin/pos-files", formData, {

//       })
//       .then(() => {
//         setUploadMessage({ text: "ارسال موفقیت‌آمیز بود", color: "green" });
//       })
//       .catch((error) => {
//         console.error('Error details:', error.response.data);
//         setUploadMessage({ text: "ارسال با خطا مواجه شد", color: "red" });
//       });
//   };

//   return (
//     <>
//       <div className="flex gap-3 items-center justify-center h-auto w-[100%] mt-6">
//         <Space direction="vertical" style={{ width: "100vw" }}>
//           <Upload
//             iconRender={() => null}
//             showUploadList={{ showRemoveIcon: true }}
//             accept=".csv, .pptx, .docx, .xlsm, .xlsx, .mp4"
//             multiple
//             listType="picture"
//             customRequest={handleFile}
//             onRemove={handleRemove}
//           >
//             <div className=" w-[142%] px-10 lg:px-0  h-20 flex items-center justify-center border-2 border-dashed rounded-md">
//               <Button>انتخاب فایل</Button>
//             </div>
//           </Upload>
//           {Object.values(formData).map((file, index) => (
//             <Space
//               direction="vertical"
//               key={index}
//               style={{
//                 background: "rgba(0,0,0,0.05)",
//                 width: "100%",
//                 padding: 8,
//               }}
//             >
//               <Space>
//                 <Typography>{file.name}</Typography>
//                 <Typography.Text style={{ fontSize: 10 }} type="secondary">
//                   اتمام بارگذاری در{" "}
//                   {typeof file.estimated === "number" && !isNaN(file.estimated)
//                     ? Math.ceil(file.estimated)
//                     : 0}
//                   ثانیه
//                 </Typography.Text>
//               </Space>
//               <Progress percent={Math.ceil(file.progress * 100)} />
//             </Space>
//           ))}
//         </Space>
//         <div className="py-4 absolute w-1/2  left-8 flex items-center justify-end top-[90px]">
//           <div>
//             {failedFiles.length > 0 && (
//               <Space
//                 direction="vertical"
//                 style={{
//                   width: "18vw",
//                   "@media screen and (min-width: 1000px)": {
//                     width: "10vw",
//                   },
//                 }}
//               >
//                 <div className="w-[100%]  min-h-20 flex items-center justify-center border-2 border-dashed rounded-md">
//                   <Button
//                     className="text-sm text-red-400 h-auto"
//                     onClick={handleRetryUpload}
//                   >
//                     بارگذاری مجدد
//                   </Button>
//                 </div>
//               </Space>
//             )}
//           </div>
//         </div>
//       </div>
//       {uploadMessage.text && (
//         <p className="py-3" style={{ color: uploadMessage.color }}>{uploadMessage.text}</p>
//       )}
//       <div className="py-4">
//         <Button
//           type="primary"
//           onClick={handleSubmit}
//           disabled={Object.keys(formData).length === 0}
//         >
//           ارسال فایل‌ها
//         </Button>
//       </div>
//     </>
//   );
// };

// export default UploadComponent;

import { useState } from "react";
import { Upload, Button, Space, Typography, Progress } from "antd";
import axios from "axios";
import axiosClient from "../axios-client";
const UploadComponent = () => {
  const [files, setFiles] = useState({});
  const [failedFiles, setFailedFiles] = useState([]);
  const [uploadMessage, setUploadMessage] = useState({ text: "", color: "" });

  const handleSuccess = () => {
    setUploadMessage({ text: "بارگیری با موفقیت انجام شد", color: "green" });
    setTimeout(() => setUploadMessage({ text: "", color: "" }), 10000);
  };

  const handleError = () => {
    setUploadMessage({ text: "بارگیری با خطا انجام شد", color: "red" });
    setTimeout(() => setUploadMessage({ text: "", color: "" }), 10000);
  };

  const handleSubmit = (file) => {
    console.log("file3", file);
    const formdata = {
      key: 1,
      file: file,
      pos_bank: "6",
    };
    console.log("formdata", formdata);

    axiosClient
      .post("/admin/pos-files", formdata)
      .then(() => {
        setUploadMessage({ text: "ارسال موفقیت‌آمیز بود", color: "green" });
      })
      .catch((error) => {
        console.log(formdata);
        console.error("Error details:", error.response?.data);
        setUploadMessage({ text: "ارسال با خطا مواجه شد", color: "red" });
      });
  };

  const handleFile = ({ file, onSuccess, onError }) => {
    console.log("file1", file);
    setFiles({ ...files, file: file.name });
    const getFileObj = (progress, estimated) => {
      return {
        name: file.name,
        uid: file.uid,
        progress: progress,
        estimated: estimated,
      };
    };
    axios
      .post("https://jsonplaceholder.typicode.com/posts", file, {
        onUploadProgress: (event) => {
          try {
            setFiles((prevFiles) => {
              const updatedFiles = {
                ...prevFiles,
                [file.uid]: getFileObj(event.loaded / event.total, event.total),
              };
              return updatedFiles;
            });
          } catch (error) {
            console.log(error);
          }
        },
      })
      .then(() => {
        onSuccess();
        handleSuccess();
      })
      .then(handleSubmit(file))
      .catch(() => {
        onError();
        setFailedFiles((prevFailedFiles) => [...prevFailedFiles, file.uid]);
        handleError();
      });
  };

  const handleRemove = (file) => {
    setFiles((prevFiles) => {
      const updatedFiles = { ...prevFiles };
      delete updatedFiles[file.uid];
      return updatedFiles;
    });
    setFailedFiles((prevFailedFiles) =>
      prevFailedFiles.filter((uid) => uid !== file.uid)
    );
  };

  const handleRetryUpload = () => {
    setFailedFiles([]);
    Object.values(files).forEach((file) => {
      handleFile({
        file: { name: file.name, uid: file.uid },
        onSuccess: () => {},
        onError: () => {},
      });
    });
  };

  return (
    <>
      <div className="flex gap-3 items-center justify-center h-auto w-[100%] mt-6">
        <Space direction="vertical" style={{ width: "100vw" }}>
          <Upload
            iconRender={() => null}
            showUploadList={{ showRemoveIcon: true }}
            accept=".csv, .pptx, .docx, .xlsm, .xlsx, .mp4"
            multiple
            listType="picture"
            customRequest={handleFile}
            onRemove={handleRemove}
            on
          >
            <div className=" w-[142%] px-10 lg:px-0  h-20 flex items-center justify-center border-2 border-dashed rounded-md">
              <Button>انتخاب فایل</Button>
            </div>
          </Upload>
          {Object.values(files).map((file, index) => (
            <Space
              direction="vertical"
              key={index}
              style={{
                background: "rgba(0,0,0,0.05)",
                width: "100%",
                padding: 8,
              }}
            >
              <Space>
                <Typography>{file.name}</Typography>
                <Typography.Text style={{ fontSize: 10 }} type="secondary">
                  اتمام بارگذاری در{" "}
                  {typeof file.estimated === "number" && !isNaN(file.estimated)
                    ? Math.ceil(file.estimated)
                    : 0}
                  ثانیه
                </Typography.Text>
              </Space>
              <Progress percent={Math.ceil(file.progress * 100)} />
            </Space>
          ))}
        </Space>
        <div className="py-4 absolute w-1/2  left-8 flex items-center justify-end top-[90px]">
          <div>
            {failedFiles.length > 0 && (
              <Space
                direction="vertical"
                style={{
                  width: "18vw",
                  "@media screen and (min-width: 1000px)": {
                    width: "10vw",
                  },
                }}
              >
                <div className="w-[100%]  min-h-20 flex items-center justify-center border-2 border-dashed rounded-md">
                  <Button
                    className="text-sm text-red-400 h-auto"
                    onClick={handleRetryUpload}
                  >
                    بارگذاری مجدد
                  </Button>
                </div>
              </Space>
            )}
          </div>
        </div>
      </div>
      {uploadMessage.text && (
        <p className="py-3" style={{ color: uploadMessage.color }}>
          {uploadMessage.text}
        </p>
      )}
      <div className="py-4">
        {/* <Button
          type="primary"
          onClick={handleSubmit}
          disabled={Object.keys(files).length === 0}
        >
          ارسال فایل‌ها
        </Button> */}
      </div>
    </>
  );
};

export default UploadComponent;
