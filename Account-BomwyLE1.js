import{k as e,u as t,a as s,r as i,j as a,L as l,h as r}from"./index-DJBp9CDb.js";import{B as o}from"./button-4PFFw4ym.js";import{u as n}from"./useUser-BfEdI1fM.js";import{B as c}from"./BottomNavigation-ew97DNYZ.js";import{C as d}from"./chevron-left-B_L4DfUm.js";import{m as x}from"./proxy-CfvR2bKp.js";import{U as m}from"./user-CBRpzeS5.js";import{S as u}from"./shield-DZ4yxI5S.js";import{H as h}from"./history-axscS2U5.js";import{M as p}from"./message-square-BMrnKQpV.js";import{L as b}from"./log-out-Dikn4HCA.js";import"./apiClient-C5zAGQ5w.js";import"./wallet-Bn85A23v.js";

function f(){const navigate=t(),{toast}=s(),{user,loading}=n();const[giftCode,setGiftCode]=i.useState(""),[isClaiming,setIsClaiming]=i.useState(!1);
const MenuCard=({icon,label,desc,onClick,color="text-blue-500"})=>a.jsx(x.div,{whileTap:{scale:.98},onClick:onClick,className:"bg-[#1a1a1a] p-4 rounded-2xl flex items-center gap-3 border border-white/5 active:bg-white/5 transition-all cursor-pointer",children:a.jsxs("div",{className:"flex flex-col flex-1",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("i",{className:r(icon,"w-5 h-5",color)}),a.jsx("span",{className:"text-sm font-bold",children:label})]}),a.jsx("span",{className:"text-[10px] text-gray-500",children:desc})]})});

return a.jsxs("div",{className:"min-h-screen bg-[#050505] text-white pb-24 font-sans",children:[
a.jsxs("div",{className:"bg-gradient-to-b from-[#d4af37] to-[#b8860b] p-6 pt-10 rounded-b-[3rem] shadow-xl relative",children:[
a.jsxs("div",{className:"flex items-center gap-4",children:[
a.jsx("div",{className:"w-20 h-20 rounded-full border-4 border-white/20 overflow-hidden bg-white/10",children:a.jsx("img",{src:`https://api.dicebear.com/7.x/avataaars/svg?seed=${(user?.display_name)||"Player"}`,alt:"avatar",className:"w-full h-full"})}),
a.jsxs("div",{className:"space-y-1",children:[
a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("h2",{className:"text-xl font-black text-black/90",children:(user?.display_name)||"Player"}),
a.jsxs("div",{className:"bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1",children:[a.jsx("i",{className:"ri-vip-crown-fill text-xs text-white"}),a.jsx("span",{className:"text-[10px] font-bold text-white",children:"VIP0"})]})]}),
a.jsxs("div",{className:"bg-black/20 backdrop-blur-md px-3 py-1 rounded-lg inline-flex items-center gap-2",children:[
a.jsxs("span",{className:"text-[10px] font-bold text-white/80",children:["UID | ",(user?.user_id)||"000000"]}),
a.jsx("i",{className:"ri-file-copy-line text-xs text-white/60 cursor-pointer",onClick:()=>{user?.user_id&&(navigator.clipboard.writeText(user.user_id),toast({title:"Copied",description:"UID copied to clipboard"}))}})]}),
a.jsx("p",{className:"text-[10px] text-black/60 font-bold",children:["Last login: ",new Date().toLocaleString()]})]})]})]}),
a.jsxs("div",{className:"p-4 -mt-8 space-y-4",children:[
a.jsxs("div",{className:"bg-[#1e1e1e] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden",children:[
a.jsxs("div",{className:"relative z-10 flex items-center justify-between",children:[
a.jsxs("div",{className:"space-y-1",children:[a.jsx("p",{className:"text-gray-400 text-xs font-bold uppercase tracking-wider",children:"Total balance"}),
a.jsxs("h2",{className:"text-3xl font-black flex items-center gap-1",children:[a.jsx("span",{className:"text-xl text-yellow-500",children:"₹"}),(user?.balance)||0,a.jsx("i",{className:"ri-refresh-line text-sm ml-2 text-gray-500"})]})]}),
a.jsx(l,{to:"/wallet",children:a.jsxs("button",{className:"bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-5 py-2 rounded-full font-black text-sm shadow-lg",children:["Enter wallet"]})})]}),
a.jsxs("div",{className:"mt-6 grid grid-cols-4 gap-2",children:[
{icon:"ri-wallet-3-fill",label:"ARWallet",color:"text-red-500"},{icon:"ri-add-circle-fill",label:"Deposit",color:"text-orange-500"},{icon:"ri-bank-card-fill",label:"Withdraw",color:"text-blue-500"},{icon:"ri-vip-diamond-fill",label:"VIP",color:"text-emerald-500"}
].map((item,idx)=>a.jsxs("div",{className:"flex flex-col items-center gap-2",children:[a.jsx("div",{className:"w-12 h-12 bg-[#2a2a2a] rounded-2xl flex items-center justify-center text-xl",children:a.jsx("i",{className:r(item.icon,item.color)})}),a.jsx("span",{className:"text-[10px] font-bold text-gray-400",children:item.label})]},idx)) ]})]})]})],
a.jsxs("div",{className:"p-4 space-y-4",children:[
a.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[
a.jsx(MenuCard,{icon:"ri-gamepad-fill",label:"Game History",desc:"My game history",color:"text-blue-500",onClick:()=>navigate("/my-bets")}),
a.jsx(MenuCard,{icon:"ri-file-list-3-fill",label:"Transaction",desc:"My transaction history",color:"text-emerald-500",onClick:()=>navigate("/transactions")}),
a.jsx(MenuCard,{icon:"ri-download-2-fill",label:"Deposit",desc:"My deposit history",color:"text-red-500",onClick:()=>navigate("/transactions?type=deposit")}),
a.jsx(MenuCard,{icon:"ri-upload-2-fill",label:"Withdraw",desc:"My withdraw history",color:"text-orange-500",onClick:()=>navigate("/transactions?type=withdrawal")})
]}),
a.jsxs("div",{className:"bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/5",children:[
{icon:"ri-notification-3-fill",label:"Notification",color:"text-yellow-600"},{icon:"ri-gift-fill",label:"Gifts",color:"text-yellow-600"},{icon:"ri-bar-chart-fill",label:"Game statistics",color:"text-yellow-600"},{icon:"ri-global-fill",label:"Language",extra:"English",color:"text-yellow-600"}
].map((item,idx)=>a.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/5 active:bg-white/5 transition-all cursor-pointer",children:[
a.jsxs("div",{className:"flex items-center gap-4",children:[a.jsx("i",{className:r(item.icon,item.color,"text-lg")}),a.jsx("span",{className:"text-sm font-bold text-gray-300",children:item.label})]}),
a.jsxs("div",{className:"flex items-center gap-2",children:[item.extra&&a.jsx("span",{className:"text-xs text-gray-500",children:item.extra}),a.jsx("i",{className:"ri-arrow-right-s-line text-gray-600 text-lg"})]})]},idx))]}),
a.jsx(x.div,{whileTap:{scale:.98},children:a.jsxs("button",{onClick:async()=>{try{await fetch("/backend/api/auth/logout.php",{method:"POST",credentials:"include"})}catch{}localStorage.removeItem("auth_token"),toast({title:"Logged Out"}),window.location.href="/login"},className:"w-full py-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl font-black flex items-center justify-center gap-2 mt-4",children:[a.jsx("i",{className:"ri-logout-box-r-line"}),"LOG OUT"]})})
]}) , a.jsx(c,{}) ]})}export{f as default};
