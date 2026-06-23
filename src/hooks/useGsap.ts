import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useGsap() {

  useEffect(() => {

    gsap.utils
      .toArray(".reveal")
      .forEach((item: any) => {

        gsap.from(item, {
          opacity: 0,
          y: 100,

          scrollTrigger: {
            trigger: item,
            start: "top 80%"
          }
        });

      });

  }, []);
}