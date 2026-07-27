import {useEffect,useState} from "react";
import {motion,useMotionValue,useSpring} from "framer-motion";
export default function Cursor(){
 const x=useMotionValue(-100),y=useMotionValue(-100);
 const sx=useSpring(x,{stiffness:1200,damping:35}),sy=useSpring(y,{stiffness:1200,damping:35});
 const [hover,setHover]=useState(false);
 useEffect(()=>{const m=e=>{x.set(e.clientX);y.set(e.clientY);setHover(!!e.target.closest('a,button,.clickable'))};window.addEventListener('mousemove',m);return()=>window.removeEventListener('mousemove',m)},[]);
 return <motion.div className={'cursor '+(hover?'cursor-hover':'')} style={{x:sx,y:sy}}><span>{hover?'·':'·'}</span></motion.div>
}
