import {motion} from "framer-motion";
import {useState} from "react";
import Modal from "../components/Modal";


const works=[
 {title:"奶茶点单",type:"小程序",year:"2026",image:"/images/01.jpg"},
 {title:"期货财经",type:"APP",year:"2026",image:"/images/02.jpg"},
 {title:"618抽奖",type:"网页",year:"2025",image:"/images/03.jpg"},
 {title:"课堂管理",type:"电视大屏",year:"2025",image:"/images/04.jpg"},
 {title:"数据大屏",type:"数据可视化",year:"2025",image:"/images/05.jpg"},
 {title:"VIP落地页",type:"网页",year:"2025",image:"/images/06.jpg"},
 {title:"农牧场游戏",type:"APP",year:"2025",image:"/images/07.jpg"}
];


function WorkCard({item,onClick}){

 return (
  <motion.article 
    className="work-card"
    onClick={onClick}
    whileHover={{y:-8}}
  >

   <div className="work-image">
    <img src={item.image} alt={item.title}/>
    <div className="spotlight"/>
   </div>


   <div className="work-info">
    <div>
     <h3>{item.title}</h3>
     <p>{item.type}</p>
    </div>

    <span>{item.year}</span>
   </div>


  </motion.article>
 )
}



export default function Works(){

 const [open,setOpen]=useState(null);


 return (

 <section className="works">


  <div className="works-header">
   <p>SELECTED WORKS</p>
   <h2>精选作品</h2>
  </div>



  <div className="works-scroll">

   <div className="works-list auto-scroll">

    {[...works,...works].map((item,i)=>(

     <WorkCard
      key={i}
      item={item}
      onClick={()=>setOpen(item)}
     />

    ))}

   </div>

  </div>



  <div className="works-more">

   <a
    className="all-works-btn"
    href="https://www.figma.com/design/ZgONXIn5KiXYqvZq7msexS/%E4%BD%9C%E5%93%81%E9%9B%86?node-id=0-1&t=xbxheLqCmbBR6RVj-1"
    target="_blank"
    rel="noreferrer"
   >
    查看全部作品
   </a>

  </div>




  {
   open && (

    <Modal
     onClose={()=>setOpen(null)}
    >



     <img
      className="work-preview"
      src={open.image}
      alt={open.title}
     />


     <button
      className="modal-close"
      onClick={()=>setOpen(null)}
     >
      ×
     </button>


    </Modal>

   )
  }


<div className="hero-number">

02

</div>




 </section>

 )

}