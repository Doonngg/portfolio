import {useState,useEffect,useRef} from "react";
import {AnimatePresence,motion} from "framer-motion";
import Home from "./pages/Home";
import Works from "./pages/Works";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import Cursor from "./components/Cursor";



export default function App(){
 const [active,setActive]=useState(0);
 const pages=[
  {name:"主页",component:<Home setActive={setActive}/>},
  {name:"作品",component:<Works/>},
  {name:"关于",component:<About/>},
  {name:"联系",component:<Contact/>}
 ];
 const lock=useRef(false);
 const touchStart=useRef({x:0,y:0});

 const next=()=>{
  if(lock.current||active>=pages.length-1)return;
  lock.current=true; setActive(v=>v+1);
  setTimeout(()=>lock.current=false,900);
 };
 const prev=()=>{
  if(lock.current||active<=0)return;
  lock.current=true; setActive(v=>v-1);
  setTimeout(()=>lock.current=false,900);
 };

 useEffect(()=>{
  const wheel=e=>{
   if(Math.abs(e.deltaY)<20)return;
   const list=e.target.closest(".works-list");
   if(list){
    const canScroll=list.scrollWidth>list.clientWidth;
    const end=list.scrollLeft>=list.scrollWidth-list.clientWidth-2;
    const start=list.scrollLeft<=0;
    if(canScroll && ((e.deltaY>0&&!end)||(e.deltaY<0&&!start))){
     e.preventDefault();
     list.scrollLeft+=e.deltaY;
     return;
    }
   }
   e.preventDefault();
   if(e.deltaY>0)next(); else prev();
  };
  window.addEventListener("wheel",wheel,{passive:false});
  return()=>window.removeEventListener("wheel",wheel);
 },[active]);

 const touchDown=e=>{
  if(e.target.closest(".works-list"))return;
  touchStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY};
 };
 const touchMove=e=>{
  if(e.target.closest(".works-list"))return;
  const d=e.touches[0].clientX-touchStart.current.x;
  if(Math.abs(d)>70){
   d<0?next():prev();
   touchStart.current.x=e.touches[0].clientX;
  }
 };

 return <div className="app" onTouchStart={touchDown} onTouchMove={touchMove}>
  <Background/><Cursor/>
  <div className="viewport">
   <motion.div className="pages" animate={{x:`-${active*100}vw`}} transition={{duration:.9,ease:[.76,0,.24,1]}}>
    {pages.map((page,index)=>
     <section className="page" key={index}>
      <AnimatePresence mode="wait"><motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} transition={{duration:.7}}>{page.component}</motion.div></AnimatePresence>
     </section>
    )}
   </motion.div>
  </div>
  <Navbar pages={pages} active={active} setActive={setActive}/>
 </div>
}
