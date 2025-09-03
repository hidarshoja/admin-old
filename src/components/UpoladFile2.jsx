import { useState } from "react";
import { Upload, Button, Space, Typography, Progress, Modal } from "antd";
import axiosClient from "../axios-client";
import { CloseOutlined } from '@ant-design/icons';

const UploadFileModal = ({ bankName, visible, onClose }) => {
  const [files, setFiles] = useState({});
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
    const formdata = {
      key: 1,
      file: file,
      pos_bank: "6",
    };

    axiosClient
      .post("/admin/pos-files", formdata)
      .then(() => {
        setUploadMessage({ text: "ارسال موفقیت‌آمیز بود", color: "green" });
      })
      .catch((error) => {
        console.error("Error details:", error.response?.data);
        setUploadMessage({ text: "ارسال با خطا مواجه شد", color: "red" });
      });
  };

  const handleFile = ({ file, onSuccess, onError }) => {
    const getFileObj = (progress, estimated) => ({
      name: file.name,
      uid: file.uid,
      progress: progress,
      estimated: estimated,
    });

    setFiles((prevFiles) => ({
      ...prevFiles,
      [file.uid]: getFileObj(0, 0),
    }));

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      if (progress < 1) {
        progress += 0.1;
        setFiles((prevFiles) => ({
          ...prevFiles,
          [file.uid]: getFileObj(progress, (1 - progress) * 10),
        }));
      } else {
        clearInterval(interval);
        onSuccess();
        handleSuccess();
        handleSubmit(file.name);
      }
    }, 500);

    // Simulate error
    setTimeout(() => {
      if (progress < 1) {
        clearInterval(interval);
        onError();
        handleError();
      }
    }, 5000);
  };

  const handleRemove = (file) => {
    setFiles((prevFiles) => {
      const updatedFiles = { ...prevFiles };
      delete updatedFiles[file.uid];
      return updatedFiles;
    });
  };

  return (
    <Modal
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>{bankName}</span>
          <CloseOutlined onClick={onClose} />
        </div>
      }
      visible={visible}
      footer={null}
      onCancel={onClose}
    >
      <div className="flex flex-col items-center justify-center h-auto w-full mt-6">
        <Space direction="vertical" style={{ width: "100%" }}>
          <Upload
            iconRender={() => null}
            showUploadList={{ showRemoveIcon: true }}
            accept=".csv, .pptx, .docx, .xlsm, .xlsx, .mp4"
            multiple
            listType="picture"
            customRequest={handleFile}
            onRemove={handleRemove}
          >
            <div className="w-full h-20 flex items-center justify-center border-2 border-dashed rounded-md">
              <Button className="bg-green-600 text-white">انتخاب فایل</Button>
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
      </div>
      {uploadMessage.text && (
        <p className="py-3" style={{ color: uploadMessage.color }}>
          {uploadMessage.text}
        </p>
      )}
    </Modal>
  );
};

export default UploadFileModal;
