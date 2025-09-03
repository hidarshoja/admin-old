export  const bankName = [
    {
      id : 1 ,
      name: "وندا Pos",
      price: 38999900,
      imageUrl:
        "/img/blu.png",
    },
  
    {
      id : 2 ,
      name: "کشاورزی",
      price: 23999900,
      imageUrl:
        "/img/keshavarzi.png",
    },
    {
      id : 3 ,
      name: "رفاه",
      price: 2300000,
      imageUrl:
        "/img/refah.png",
    },
  
    {
      id : 4 ,
      name: "ملت",
      price: 5590000,
      imageUrl:
        "/img/melat.png",
    },
    {
      id : 5 ,
      name: "وندا درگاه",
      price: 90000,
      imageUrl:
        "/img/shetab.png",
    },
    {
      id : 6 ,
      name: "پارسیان",
      price: 1000000,
      imageUrl:
        "/img/parsian.png",
    },
  ];

  export const posBankName = (pos_bank) => {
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