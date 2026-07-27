import {motion} from "framer-motion";


export default function Background(){


return (

<div className="background">


<motion.div

className="blur-circle circle-one"


animate={{

x:[0,200,0],

y:[0,-120,0],

scale:[1,1.3,1]

}}

transition={{

duration:15,

repeat:Infinity,

ease:"easeInOut"

}}

/>



<motion.div

className="blur-circle circle-two"


animate={{

x:[0,-200,0],

y:[0,150,0],

scale:[1,1.5,1]

}}


transition={{

duration:18,

repeat:Infinity,

ease:"easeInOut"

}}


/>


</div>

)

}