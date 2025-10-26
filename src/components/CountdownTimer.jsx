import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FireworksBackground from "./FireworksBackground";
import "./CountdownTimer.css";

const CountdownTimer = ({ onBirthdayReached, countdownAudioRef }) => {
  const [isButtonUnlocked, setIsButtonUnlocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [showFireworks, setShowFireworks] = useState(false);
  const [soundStarted, setSoundStarted] = useState(false);

  // Target date: 28th October 2025, 12:00 AM
  const birthdayDate = new Date("October 28, 2025 00:00:00").getTime();

  // Play countdown sound function
  const playCountdownSound = () => {
    if (countdownAudioRef.current && !soundStarted) {
      console.log("Attempting to play countdown sound...");
      
      countdownAudioRef.current.volume = 0.4;
      countdownAudioRef.current.loop = true;
      countdownAudioRef.current.currentTime = 0;
      
      const playPromise = countdownAudioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("Countdown sound started successfully");
            setSoundStarted(true);
          })
          .catch(error => {
            console.log("Auto-play failed:", error);
          });
      }
    }
  };

  // Stop countdown sound function
  const stopCountdownSound = () => {
    if (countdownAudioRef.current && soundStarted) {
      countdownAudioRef.current.pause();
      countdownAudioRef.current.currentTime = 0;
      setSoundStarted(false);
      console.log("Countdown sound stopped");
    }
  };

  // Auto-play sound on page load
  useEffect(() => {
    const now = new Date().getTime();
    const difference = birthdayDate - now;
    
    if (difference > 0) {
      // Page load के बाद immediately sound play करें
      const timeoutId = setTimeout(() => {
        playCountdownSound();
      }, 100);
      
      return () => clearTimeout(timeoutId);
    }
  }, []);

  // Update countdown every second
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = birthdayDate - now;

      if (difference <= 0) {
        // Countdown completed
        setIsButtonUnlocked(true);
        setShowFireworks(true);
        stopCountdownSound();
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      });

      // Ensure sound is playing if countdown is active
      if (difference > 0 && !soundStarted) {
        playCountdownSound();
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    
    return () => {
      clearInterval(timer);
    };
  }, [birthdayDate, soundStarted]);

  const handleButtonClick = () => {
    if (isButtonUnlocked) {
      stopCountdownSound();
      onBirthdayReached();
    }
  };

  return (
    <div className="countdown-section">
      {showFireworks && <FireworksBackground />}

      <div className="backgroundFlags">
        <img
          src="/birthday-flags.png"
          alt="Birthday Flags"
          className="flagsImage"
        />
      </div>
      
      {/* Animated Background */}
      <div className="animated-background">
        {/* Floating Hearts - Evenly Distributed */}
        <div className="floating-hearts">
          {[...Array(15)].map((_, i) => {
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
                  x: initialX + Math.random() * 80 - 40,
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

      {/* Main Content */}
      <div className="countdown-content">
        <div className="countdown-active">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="countdown-title"
          >
            Dur e Sumeen's Birthday ♥
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="countdown-subtitle"
          >
            Special Day Of My Love 28 October!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: "spring" }}
            className="countdown-timer"
          >
            <div className="countdown-grid">
              <div className="countdown-box">
                <motion.div
                  className="countdown-number"
                  key={timeLeft.days}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {timeLeft.days.toString().padStart(2, "0")}
                </motion.div>
                <div className="countdown-label">Days</div>
              </div>

              <div className="countdown-box">
                <motion.div
                  className="countdown-number"
                  key={timeLeft.hours}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {timeLeft.hours.toString().padStart(2, "0")}
                </motion.div>
                <div className="countdown-label">Hours</div>
              </div>

              <div className="countdown-box">
                <motion.div
                  className="countdown-number"
                  key={timeLeft.minutes}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {timeLeft.minutes.toString().padStart(2, "0")}
                </motion.div>
                <div className="countdown-label">Minutes</div>
              </div>

              <div className="countdown-box">
                <motion.div
                  className="countdown-number"
                  key={timeLeft.seconds}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {timeLeft.seconds.toString().padStart(2, "0")}
                </motion.div>
                <div className="countdown-label">Seconds</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="progress-container"
          >
            <p className="progress-text">
              Counting down to your special day...
            </p>
          </motion.div>
        </div>

        {/* Birthday Button */}
        <motion.div
          className="button-container"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <motion.button
            className={`birthday-button ${
              isButtonUnlocked ? "unlocked" : "locked"
            }`}
            onClick={handleButtonClick}
            whileHover={
              isButtonUnlocked
                ? {
                    scale: 1.05,
                    boxShadow: "0 0px 40px rgba(255, 215, 0, 0.6)",
                  }
                : {}
            }
            whileTap={isButtonUnlocked ? { scale: 0.95 } : {}}
            disabled={!isButtonUnlocked}
          >
            {isButtonUnlocked ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                Here is Your Surprise! <i className="bi bi-gift"></i>
              </motion.span>
            ) : (
              <span>🔒 Wait, Something special for you!</span>
            )}
          </motion.button>

          {!isButtonUnlocked && (
            <motion.p
              className="unlock-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              Button will unlock on October 28, 2025 at 12:00 AM
            </motion.p>
          )}
        </motion.div>

        {/* Footer Message */}
        <motion.footer
          className="countdown-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <p>Made with ❤️ for Dur e Sumeen's Birthday from Mateen</p>
        </motion.footer>
      </div>
    </div>
  );
};

export default CountdownTimer;