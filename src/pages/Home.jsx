import {
motion
}
from "framer-motion";



export default function Home({setActive}){



return (

<section className="home">



<div className="hero-content">



<motion.div

className="avatar"

initial={{

opacity:0,

scale:.6

}}

animate={{

opacity:1,

scale:1

}}

transition={{

duration:1

}}

>


<img

src="/images/avatar.png"

alt="Norman"

/>


</motion.div>





<motion.p

className="welcome"


initial={{

opacity:0,

y:20

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:.3

}}


>


你好，欢迎来到我的设计空间


</motion.p>






<motion.h1

className="name"


initial={{

opacity:0,

y:50

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:.45

}}


>


专注UI设计


</motion.h1>






<motion.p

className="role"


initial={{

opacity:0

}}


animate={{

opacity:1

}}


transition={{

delay:.7

}}


>


UI / UX 设计师

<span>
·
</span>

视觉设计师


</motion.p>






<motion.h2

className="hero-title"


initial={{

opacity:0,

scale:.9

}}


animate={{

opacity:1,

scale:1

}}


transition={{

delay:.9,

duration:1

}}


>


孙浩栋


</motion.h2>







<motion.p

className="hero-desc"


initial={{

opacity:0

}}

animate={{

opacity:1

}}


transition={{

delay:1.2

}}


>


专注 UI设计、视觉与电商设计，

<br/>

探索设计与技术之间的无限可能。


</motion.p>






<motion.button

className="hero-button"

onClick={()=>setActive&&setActive(1)}


whileHover={{

scale:1.08

}}


>


查看作品


</motion.button>





</div>





<div className="hero-number">

01

</div>




</section>

)


}