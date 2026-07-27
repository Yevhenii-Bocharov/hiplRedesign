import React from "react";
import { motion } from "framer-motion";
import styles from "./PortfolioHero.module.scss";

interface PortfolioHeroProps {
  theme?: "dark" | "light";
}


export function PortfolioHero({
  theme = "dark",
}: PortfolioHeroProps) {

  const isLight = theme === "light";


  return (

    <section
      className={
        isLight
          ? styles.containerLight
          : styles.container
      }
    >

      <div className={styles.contentContainer}>

        <div className={styles.contentTextBox}>


          <motion.h1

            className={
              isLight
                ? styles.titleLight
                : styles.title
            }


            initial={{
              opacity:0,
              y:30,
              filter:"blur(10px)",
            }}


            whileInView={{
              opacity:1,
              y:0,
              filter:"blur(0px)",
            }}


            viewport={{
              once:true,
              margin:"-100px",
            }}


            transition={{
              duration:1,
              ease:[0.16,1,0.3,1],
            }}

          >
            Selected Work
          </motion.h1>



          <motion.p

            className={
              isLight
                ? styles.subtitleLight
                : styles.subtitle
            }


            initial={{
              opacity:0,
              y:20,
              filter:"blur(8px)",
            }}


            whileInView={{
              opacity:0.85,
              y:0,
              filter:"blur(0px)",
            }}


            viewport={{
              once:true,
              margin:"-100px",
            }}


            transition={{
              duration:1,
              delay:.15,
              ease:[0.16,1,0.3,1],
            }}

          >

            A collection of digital experiences built for businesses
            that want to stand out, perform better, and grow.

          </motion.p>


        </div>


      </div>


    </section>

  );
}


export default PortfolioHero;