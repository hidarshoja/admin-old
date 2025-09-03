import { createBrowserRouter , Navigate  } from "react-router-dom";
import App from "./App";
import Login from "./pages/login/page";
import { AuthLayout } from "./layouts/AuthLayout";
import Dashboard from "./pages/Dashboard";
import Deposit from "./pages/Deposit";
import CustomerDefinition from "./pages/CustomerDefinition";
import AccessLevel from "./pages/AccessLevel";
import Ticket from "./pages/SellGold";
import Report from "./pages/Report";
import ReceiveGold from "./pages/ReceiveGold";
import StatisticalView from "./pages/StatisticalView";
import BeneficiaryUser from "./pages/BeneficiaryUser";
import RegisterUsers from "./pages/registerUsers";
import Support from "./pages/Support";
import Chat from "./pages/Chat";
import StatisticsLook from "./pages/StatisticsLook";
import BillPage from "./pages/BillPage";
import EditUser from "./pages/EditUser";
import LogoutLayout from "./layouts/LogoutLayout";
import OtpPage from "./pages/login/OtpPage";
import InventoryUser from "./pages/InventoryUser";
import ClubStatus from "./pages/ClubStatus";
import BillWeb from "./pages/BillWeb";
import BankInventory from "./pages/BankInventory";
import FileUpload from "./pages/FileUpload";
import WebHarvest from "./pages/WebHarvest";
import UpoladFileBank from "./pages/UpoladFileBank";
import UpdateAgain from "./pages/UpdateAgain";
//import Contradiction from "./pages/Contradiction";

let users = [
    {
      id: 1,
      user: "علی شجاع",
      question: "نحوه خرید طلا چگونه است ؟",
      date: "1402/10/11",
      time: "20:12:55",
      state: "رد شده",
    },
    {
      id: 2,
      user: "علی احمدی",
      question: "نحوه خرید فروش چگونه است ؟",
      date: "1401/12/21",
      time: "10:22:05",
      state: "پاسخ داده",
    },
    {
      id: 3,
      user: "محمود رضایی",
      question: "نحوه  ثبت نام چگونه است ؟",
      date: "1400/02/11",
      time: "12:22:05",
      state: "در انتظار",
    },
  ];

export const route = createBrowserRouter([
    {
        path: '/',
        Component:App ,
        children:[
            {
                path: '/',
                Component: Dashboard
            },
            {
                path: '/clubStatus',
                Component: ClubStatus
            },
            {
                path: '/billWeb',
                Component: BillWeb
            },
            {
                path: 'deposit',
                Component: Deposit
            },
            {
                path: 'inventoryUser/:id',
                Component: InventoryUser
            },
            {
                path: 'BankInventory',
                Component: BankInventory
            },
            {
                path: 'fileUpload',
                Component: FileUpload
            },
            {
                path: 'WebHarvest',
                Component: WebHarvest
            },
            {
                path: 'CustomerDefinition',
                Component: CustomerDefinition
            },
            {
                path: 'accessLevel',
                Component: AccessLevel
            },
            {
                path: 'ticket',
                Component: Ticket
            },
            {
                path: 'report',
                Component: Report
            },
            {
                path: 'receive-gold',
                Component: ReceiveGold
            },
            // {
            //     path: 'contradiction',
            //     Component: Contradiction
            // },
            {
                path: 'statisticalView',
                Component: StatisticalView
            },
            {
                path: 'beneficiary',
                Component: BeneficiaryUser
            },
            {
                path: 'receive-gold',
                Component: ReceiveGold
            },
            {
                path: 'beneficiary',
                Component: StatisticalView
            },
            {
                path: 'registerUsers',
                Component: RegisterUsers
            },
            {
                path: 'upolad-file-bank',
                Component: UpoladFileBank
            },
            {
                path: 'support/chat/:id',
                Component: (props) => <Chat {...props} users={users} />
            },
            {
                path: 'StatisticsLook',
                Component: StatisticsLook
            },
            {
                path: 'bill',
                Component: BillPage
            },
            {
                path: 'support',
                Component:  (props) => <Support {...props} users={users} />
            },
            {
                path: 'editUser/:id',
                Component: EditUser
            },
            {
                path: 'update-again',
                Component: UpdateAgain
            },
        ]
    },
    {
        path: '/login',
        Component: AuthLayout,
        children:[
            {
                path: '',
                Component: Login
            }
            ,
            {
                path: 'otp',
                Component: OtpPage
            }
        ]
    },
    {
        path: '/logout',
        Component: LogoutLayout,
    },
    {
        path: '*',
        Component: () => <Navigate to="/login" />
      }
])

