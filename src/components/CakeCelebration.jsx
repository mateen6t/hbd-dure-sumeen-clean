import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./CakeCelebration.css";
import FireworksBackground from "./FireworksBackground";

const CakeCelebration = ({ onNext }) => {
  const steps = [
    { image: "/cake1.png", text: "Lets cut the cake " },
    { image: "/cake2.png", text: "Lets feed to Mateen" },
    { image: "/cake3.png", text: "Lets feed by Mateen" },
    { image: "/cake4.png", text: "Yayyy! Lets hug" },
    { image: "/cake5.png", text: "Your Birthday Wish!" }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    setShowFireworks(true);
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else if (onNext) {
      onNext();
    }
  };

  return (
    <section className="celebration-section">
      {showFireworks && <FireworksBackground />}
      {/* Animated Background */}
            <div className="animated-background">
              {/* Floating Hearts - Evenly Distributed */}
              <div className="floating-hearts">
                {[...Array(15)].map((_, i) => {
                  // Evenly distribute hearts across the screen
                  const sectionWidth = window.innerWidth / 15;
                  const initialX =
                    i * sectionWidth + Math.random() * sectionWidth * 0.8;
      
                  return (
                    <motion.div
                      key={`heart-${i}`}
                      className="heart"
                      initial={{
                        y: -100,
                        x: initialX,
                        scale: Math.random() * 0.5 + 0.5,
                      }}
                      animate={{
                        y: window.innerHeight + 100,
                        rotate: 360,
                        x: initialX + Math.random() * 80 - 40, // Small horizontal movement
                      }}
                      transition={{
                        duration: Math.random() * 4 + 3,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                        ease: "linear",
                      }}
                    >
                      ❤️
                    </motion.div>
                  );
                })}
              </div>
      
              {/* Floating Balloons - Evenly Distributed */}
              <div className="floating-balloons">
                {[...Array(12)].map((_, i) => {
                  // Evenly distribute balloons across the screen
                  const sectionWidth = window.innerWidth / 12;
                  const initialX =
                    i * sectionWidth + Math.random() * sectionWidth * 0.6;
                  const delay = Math.random() * 8;
                  const duration = Math.random() * 6 + 12;
                  const swingAmount = Math.random() * 150 + 50;
      
                  return (
                    <motion.div
                      key={`balloon-${i}`}
                      className="balloon"
                      initial={{
                        y: window.innerHeight + 100,
                        x: initialX,
                        scale: Math.random() * 0.4 + 0.6,
                      }}
                      animate={{
                        y: -150,
                        x: initialX + Math.random() * swingAmount - swingAmount / 2,
                        rotate: [0, 8, -8, 4, -4, 0],
                      }}
                      transition={{
                        duration: duration,
                        repeat: Infinity,
                        delay: delay,
                        ease: "easeInOut",
                      }}
                    >
                      🎈
                      {/* Balloon String */}
                      <motion.div
                        className="balloon-string"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 50,
                          opacity: 0.5,
                        }}
                        transition={{
                          duration: 0.8,
                          delay: 0.3,
                        }}
                        style={{
                          left: "50%",
                          transform: "translateX(-50%)",
                        }}
                      />
                    </motion.div>
                  );
                })}
              </div>
      
              {/* Additional Small Balloons */}
              <div className="floating-balloons small-balloons">
                {[...Array(8)].map((_, i) => {
                  const sectionWidth = window.innerWidth / 8;
                  const initialX =
                    i * sectionWidth + Math.random() * sectionWidth * 0.7;
                  const delay = Math.random() * 6 + 2;
                  const duration = Math.random() * 5 + 8;
      
                  return (
                    <motion.div
                      key={`small-balloon-${i}`}
                      className="balloon small"
                      initial={{
                        y: window.innerHeight + 50,
                        x: initialX,
                        scale: Math.random() * 0.3 + 0.3,
                      }}
                      animate={{
                        y: -100,
                        x: initialX + Math.random() * 100 - 50,
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: duration,
                        repeat: Infinity,
                        delay: delay,
                        ease: "easeInOut",
                      }}
                    >
                      🎈
                    </motion.div>
                  );
                })}
              </div>
      
              {/* Floating Stars */}
              <div className="floating-stars">
                {[...Array(10)].map((_, i) => {
                  const sectionWidth = window.innerWidth / 10;
                  const initialX =
                    i * sectionWidth + Math.random() * sectionWidth * 0.8;
      
                  return (
                    <motion.div
                      key={`star-${i}`}
                      className="star"
                      initial={{
                        y: -30,
                        x: initialX,
                        opacity: 0,
                        scale: Math.random() * 0.4 + 0.3,
                      }}
                      animate={{
                        y: window.innerHeight + 30,
                        opacity: [0, 0.8, 0],
                        rotate: 120,
                      }}
                      transition={{
                        duration: Math.random() * 4 + 3,
                        repeat: Infinity,
                        delay: Math.random() * 1.5,
                        ease: "easeInOut",
                      }}
                    >
                      ✨
                    </motion.div>
                  );
                })}
              </div>
            </div>
      <div className="background-flags">
        <img
          src="/birthday-flags.png"
          alt="Birthday Flags"
          className="flags-image"
        />
        <img
          src="/happy-birthday.png"
          alt="Happy Birthday"
          className="happy-birthday-image"
          
        />
      </div>

      {/* Fixed-size container for images */}
      <div className="image-container" style={{ position: "relative", height: "500px", width: "100%", overflow: "hidden" }}>
        <motion.img
          key={currentStep}
          src={steps[currentStep].image}
          alt="cake step"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "contain" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        />
      </div>
<motion.div
          className="button-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
      <motion.button
        className="celebration-button"
        whileHover={{
          scale: 1.05,
          boxShadow: "0 0px 50px rgba(255, 217, 0, 0.45)"
        }}
        whileTap={{ scale: 0.95 }}
        onClick={handleNext}
      >
        {steps[currentStep].text}
      </motion.button>
      </motion.div>
    </section>
  );
};

export default CakeCelebration;
