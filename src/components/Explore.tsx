import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Explore.css";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  "01- MODEL",
  "02- CONCERT",
  "03- COMMERCIAL",
  "04- MOMENTS",
];

function Explore() {
  const exploreRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".explore-title-word",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: exploreRef.current,
            start: "top 75%",
          }
        }
      );
      
      gsap.fromTo(".category-item",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".explore-categories",
            start: "top 85%",
          }
        }
      );
    }, exploreRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section className="explore" ref={exploreRef}>
      <div className="explore-inner">
        <div className="explore-top">
          <span className="explore-small">MOVE THROUGH THE FRAME</span>
        </div>
        
        <div className="explore-content">
          <h2 className="explore-title" ref={textRef}>
            <div className="title-line">
              <span className="explore-title-word">What</span>
              <span className="explore-title-word">do</span>
            </div>
            <div className="title-line">
              <span className="explore-title-word">you</span>
              <span className="explore-title-word">see?</span>
            </div>
          </h2>
          
          <div className="explore-categories">
            {categories.map((cat, idx) => {
              const [number, label] = cat.split("- ");

              return (
                <div key={idx} className="category-item">
                  <span className="category-number">{number}</span>
                  <button className="category-btn">
                    <span className="btn-text">{label}</span>
                    <span className="btn-hover-text">{label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Explore;
