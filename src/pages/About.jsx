import {
  motion
} from "framer-motion";



const skills = [

  "UI设计",
  
  "前端开发",

  "电商设计",

  "动效设计",

  "AI设计",

  "Web设计",

  "视觉设计",
  
  "平面设计"

];



const info = [

  {
    number:"80+",
    text:"设计项目"
  },

  {
    number:"50+",
    text:"服务客户"
  },

  {
    number:"7",
    text:"工作年限"
  }

];





export default function About(){


  return (

    <section className="about">


      <div className="about-inner">



        <motion.div

          className="about-left"

          initial={{

            opacity:0,

            x:-80

          }}

          whileInView={{

            opacity:1,

            x:0

          }}

          transition={{

            duration:.8

          }}

        >


          <p className="about-label">

            ABOUT ME

          </p>



          <h2>

            关于
            <br/>
            设计

          </h2>


        </motion.div>







        <motion.div

          className="about-right"


          initial={{

            opacity:0,

            x:80

          }}


          whileInView={{

            opacity:1,

            x:0

          }}


          transition={{

            duration:.8,

            delay:.2

          }}


        >




          <p className="about-desc">


            我是 孙浩栋，

            一名专注数字体验的 UI / 视觉设计师。


            <br/>
            <br/>


            通过视觉语言、

            交互逻辑与品牌思维，

            创造具有情感连接的数字产品。


          </p>





          <div className="skill-list">


            {

              skills.map(

                (item,index)=>(


                  <motion.span


                    key={index}


                    initial={{

                      opacity:0,

                      y:20

                    }}


                    whileInView={{

                      opacity:1,

                      y:0

                    }}


                    transition={{

                      delay:index*.08

                    }}


                  >

                    {item}


                  </motion.span>


                )


              )

            }


          </div>



        </motion.div>




      </div>







      <div className="about-data">


        {

          info.map(

            (item,index)=>(


              <motion.div

                className="data-item"

                key={index}


                initial={{

                  opacity:0,

                  y:30

                }}


                whileInView={{

                  opacity:1,

                  y:0

                }}


                transition={{

                  delay:index*.15

                }}


              >


                <strong>

                  {item.number}

                </strong>


                <p>

                  {item.text}

                </p>



              </motion.div>


            )


          )

        }



      </div>



<div className="hero-number">

03

</div>




    </section>

  )

}