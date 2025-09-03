export const navigation = [
    { name: "پیشخوان", href: "/", current: false },
    { name: "تعریف مشتری ",href: "/CustomerDefinition",current: false},
    { name: "سطوح دسترسی",href: "/accesslevel",current: false},
    { name: "نگاه آماری", href: "/statisticalView", current: false },
    { name: "پشتیبانی", href: "/support", current: false },
    { name: "صورتحساب", href: "/bill", current: false },
    { name :"ذینفان کاربر" , href:"/beneficiary" , current: false},
   // { name: "مغایرت ها", href: "/contradiction" , current: false },
    { name: "حسابداری ",current: false,
      children: [
        { name: "برداشت", href: "/deposit" },
        { name: "  تبدیل", href: "/receive-gold" },
        { name: "وضعیت شبکه کلاب", href: "/clubStatus" },
        { name: "برداشت از وب سرویس", href: "/WebHarvest" },
        { name: "صورتحساب وب سرویس", href: "/billWeb" },
        { name: "مانده بانک ها", href: "/BankInventory" },
        { name: "اپلود فایل", href: "/fileUpload" },
        { name: "آبدیت مجدد", href: "/update-again" },
       
      ],
    },
  ];