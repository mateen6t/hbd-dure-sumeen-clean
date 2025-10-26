import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FireworksBackground from "./FireworksBackground";
import "./BirthdayWish.css";

const BirthdayWish = ({ onReplay }) => {
  const [showFireworks, setShowFireworks] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [typingComplete, setTypingComplete] = useState(false);

  const fullText = `Happy birthday, my favorite person, my love! 💖 Honestly, I'm not very good at writing long paragraphs, and I don't even have the perfect words to describe how amazing you are 😘✨ But still Happy birthday, My love! 🥳💐

I'm sure this year will be an amazing one for you, InshaAllah 🌸💫 I know I've made many mistakes during this time 😔 but I never did any of them intentionally. Sometimes, we just have misunderstandings, and that's what causes problems between us 💭💔 But I truly hope everything stays fine from now on 🤍

Having you in my life means everything to me 🥺💞 I can't even explain it properly… The way you've handled and understood me all this time no one else could ever do that 🫶 You're truly one of a kind, so genuine, so sweet 💐 Maybe that's exactly why I'm with you… and why I love you so much 😘❤️

You think I don't miss you, but honestly, I don't have to miss you because your presence never leaves me 💫 Whenever I want to talk to you, you're always there for me 💌 You've never left me alone, not even once 🥹 You're truly a blessing in my life a priceless gift 💝

This was just a small surprise for you 🎁 that I made straight from my heart 💞 I really wanted to do so much more, but I couldn't this time 😔 I still hope you liked it 🥰 Compared to all that you do for me, this is nothing — but I did it with pure love 💗

Every moment we've spent together has been beautiful 🌷 and I'm sure the future will be even better, InshaAllah 💫 Problems happen sometimes maybe I'm wrong, maybe I don't always understand things, or maybe it's just small stuff but everything's fine now, so don't stress about anything 🕊️

I know I've annoyed you many times 😅 but please don't ever be upset 💕 For all the mistakes I've made and for any, I'm truly, deeply sorry 💖

You're my cutie pie 🍓 my happiness 💕 Always stay happy, keep smiling, and never lose that beautiful heart of yours, Thank You for always with me! 🥰💐

💝 Once again, Happy Birthday my LOML💝😘🎂💫💋❤️🎉`;

  useEffect(() => {
    setShowFireworks(true);
  }, []);

  const handleReveal = () => {
    setRevealed(true);
    startTypingAnimation();
  };

  const startTypingAnimation = () => {
    setDisplayText("");
    setTypingComplete(false);

    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        setTypingComplete(true);
      }
    }, 30); // Adjust typing speed here
  };

  return (
    <div className="birthday-wish-container">
      {showFireworks && <FireworksBackground />}
      <div className="animated-background"></div>

      <motion.h1
        className="birthday-message"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        A Wish For You
      </motion.h1>

      <motion.p
        className="WishSubtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Wishing you a day full of happiness, love, and surprises.
      </motion.p>

      {/* Paragraph box with reveal overlay */}
      <motion.div
        className="birthday-paragraph-box"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {!revealed && (
          <motion.div
            className="reveal-layer"
            onClick={handleReveal}
            initial={{ opacity: 1 }}
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="reveal-text">🎁 Tap to Reveal</span>
          </motion.div>
        )}

        {revealed && (
          <div className="message-content">
            <h4>Happy Birthday Sumeen <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-cake"
              viewBox="0 0 16 16"
            >
              <path d="m7.994.013-.595.79a.747.747 0 0 0 .101 1.01V4H5a2 2 0 0 0-2 2v3H2a2 2 0 0 0-2 2v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4a2 2 0 0 0-2-2h-1V6a2 2 0 0 0-2-2H8.5V1.806A.747.747 0 0 0 8.592.802zM4 6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v.414a.9.9 0 0 1-.646-.268 1.914 1.914 0 0 0-2.708 0 .914.914 0 0 1-1.292 0 1.914 1.914 0 0 0-2.708 0A.9.9 0 0 1 4 6.414zm0 1.414c.49 0 .98-.187 1.354-.56a.914.914 0 0 1 1.292 0c.748.747 1.96.747 2.708 0a.914.914 0 0 1 1.292 0c.374.373.864.56 1.354.56V9H4zM1 11a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v.793l-.354.354a.914.914 0 0 1-1.293 0 1.914 1.914 0 0 0-2.707 0 .914.914 0 0 1-1.292 0 1.914 1.914 0 0 0-2.708 0 .914.914 0 0 1-1.292 0 1.914 1.914 0 0 0-2.708 0 .914.914 0 0 1-1.292 0L1 11.793zm11.646 1.854a1.915 1.915 0 0 0 2.354.279V15H1v-1.867c.737.452 1.715.36 2.354-.28a.914.914 0 0 1 1.292 0c.748.748 1.96.748 2.708 0a.914.914 0 0 1 1.292 0c.748.748 1.96.748 2.707 0a.914.914 0 0 1 1.293 0Z" />
            </svg></h4>
            <div className="typing-container">
              <p className="typed-text">
                {displayText}
                {!typingComplete && <span className="typing-cursor">|</span>}
              </p>
            </div>
          </div>
        )}
      </motion.div>

      <motion.div
        className="next-button-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <motion.button
          className="next-button unlocked"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0px 50px rgba(255, 217, 0, 0.45)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={onReplay}
        >
          Replay <i className="bi bi-arrow-repeat"></i>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default BirthdayWish;
