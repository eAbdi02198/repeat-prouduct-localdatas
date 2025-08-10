import About from "./pages/About";
import Home from "./pages/Home";
import NewUser from "./pages/NewUser";
import Prouduct from './pages/Prouduct'
import User  from "./pages/User";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { AccountCircle, Code, DesignServices, SupportAgent, TrendingUp, Security } from "@mui/icons-material";
import SpecialProuduct from './pages/SpecialProuduct'
import SpecialUser from "./pages/SpecialUser";
let routes=[
    {path:"/",element:<Home></Home>},
    {path:"/about",element:<About></About>},
    {path:"/prouduct",element:<Prouduct></Prouduct>},
    {path:"/user",element:<User></User>},
    {path:"/newuser",element:<NewUser></NewUser>},
    {path:"/specialuser/:id",element:<SpecialUser></SpecialUser>},
    {path:"/specialprouduct/:id",element:<SpecialProuduct></SpecialProuduct>},
]

export {routes}
///////////////////////////////////////////


const homecardinfos = [
  {
    id: 1,
    title: "Revenue",
    price: "114",
    rate: -120,
    desc: "Compare last month",
    icon: <ArrowDownwardIcon style={{ color: 'red', fontSize: 20 }} />
  },
  {
    id: 2,
    title: "Sales",
    price: "300",
    rate: 45,
    desc: "Compared to last week",
    icon: <ArrowUpwardIcon style={{ color: 'green', fontSize: 20 }} />
  },
  {
    id: 3,
    title: "Visitors",
    price: "800",
    rate: 10,
    desc: "Compared to yesterday",
    icon: <ArrowUpwardIcon style={{ color: 'green', fontSize: 20 }} />
  },
];
export {homecardinfos}
/////////////////////////////
const data = [
    { name: 'فروردین', sales: 4000, profit: 2400 },
    { name: 'اردیبهشت', sales: 3000, profit: 1398 },
    { name: 'خرداد', sales: 2000, profit: 9800 },
    { name: 'تیر', sales: 2780, profit: 3908 },
    { name: 'مرداد', sales: 1890, profit: 4800 },
    { name: 'شهریور', sales: 2390, profit: 3800 },
    { name: 'مهر', sales: 3490, profit: 4300 },
  ];
  export {data}
  ////////////////////
  let myuser = [
    {
        id: 1,
        image: "/images/m-1.jpg",
        name: "John Smith",
        icon: "😉",
        Position: "Frontend Developer"
    },
    {
        id: 2,
        image: "/images/m-2.jpg",
        name: "Emma Johnson",
        icon: "😉",
        Position: "UI/UX Designer"
    },
    {
        id: 3,
        image: "/images/m-3.jpg",
        name: "Michael Brown",
        icon: "😉",
        Position: "Marketing Manager"
    },
    {
        id: 4,
        image: "/images/m-4.jpg",
        name: "Sophia Williams",
        icon: "😉",
        Position: "Customer Support"
    },
    {
        id: 5,
        image: "/images/m-5.jpg",
        name: "David Wilson",
        icon: "😉",
        Position: "Cybersecurity Expert"
    },
    {
        id: 6,
        image: "/images/m-6.jpeg",
        name: "Olivia Davis",
        icon: "😉",
        Position: "HR Manager"
    }
];

export default myuser;
//////////////////////////
let lasttransitionusers = [
    { id: 1, name: "Ali", data: "2025-08-01", amount: "150000", status: "Completed" },
    { id: 2, name: "Sara", data: "2025-08-02", amount: "250000", status: "Pending" },
    { id: 3, name: "Reza", data: "2025-08-03", amount: "180000", status: "Completed" },
    { id: 4, name: "Maryam", data: "2025-08-04", amount: "300000", status: "Failed" },
    { id: 5, name: "Hassan", data: "2025-08-05", amount: "120000", status: "Completed" },
    { id: 6, name: "Fatemeh", data: "2025-08-06", amount: "210000", status: "Pending" }
];
export {lasttransitionusers}
///////////////////////////////////////////////////////////////
let userroutes = [
    { id: 1, username: "Sara", avatar: "/images/m-1.jpg", status: "active", tranzaction: "$129.52" },
    { id: 2, username: "Ali", avatar: "/images/m-5.jpg", status: "active", tranzaction: "$89.99" },
    { id: 3, username: "Mina", avatar: "/images/m-3.jpg", status: "active", tranzaction: "$45.00" },
    { id: 4, username: "Reza", avatar: "/images/m-4.jpg", status: "active", tranzaction: "$210.75" },
  ];
  export {userroutes}
  /////////////
  let prouducts = [
    { id: 1, name: "گوشی اپل", price: "1200$", avatar: "/images/appel-mobile.webp", stocke: "15" },
    { id: 2, name: "لپ تاپ ایسوز", price: "1500$", avatar: "/images/asus-laptop-2.webp", stocke: "10" },
    { id: 3, name: "تلویزیون سامسونگ", price: "800$", avatar: "/images/samsung-tv-.jpg", stocke: "8" },
    { id: 4, name: "کامپیوتر دسکتاپ", price: "1000$", avatar: "/images/computer.jpg", stocke: "5" },
  ];
  export {prouducts}