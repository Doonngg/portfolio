import { motion } from "framer-motion";


export default function Navbar({

pages,

active,

setActive

}){


return (

<nav className="navbar">


<div className="nav-glass">


{

pages.map((item,index)=>(


<button

key={index}

className={

active===index

?

"nav-item active"

:

"nav-item"

}


onClick={()=>setActive(index)}

>


<span>

{item.name}

</span>



{
active===index &&

<motion.i

layoutId="activeDot"

className="active-dot"

/>

}



</button>


))


}



</div>


</nav>

)


}