import {motion} from "framer-motion";
import {useState} from "react";
import Modal from "../components/Modal";


export default function Contact(){


 const [show,setShow]=useState(false);



 return (

<section className="contact">


 <motion.div className="contact-inner">


  <p className="contact-label">
   CONTACT
  </p>


  <h2 className="contact-title">
   一起创造<br/>
   下一份作品
  </h2>


  <p className="contact-desc">
   如果你正在寻找一位 UI / 视觉设计师，
   <br/>
   欢迎与我交流新的设计可能。
  </p>



  <button
   className="contact-button"
   onClick={()=>setShow(true)}
  >
   开始合作
  </button>


 </motion.div>





 {
 show && (

 <Modal
  onClose={()=>setShow(false)}
 >




  <img
   className="qr-image"
   src="/images/qr.png"
   alt="二维码"
  />




  <h3>
   孙浩栋
  </h3>


  <p>
   19157033575
  </p>




 <button
   className="modal-close"
   onClick={()=>setShow(false)}
  >
   ×
  </button>

 </Modal>

 )
}


<div className="hero-number">

04

</div>




</section>

 )

}