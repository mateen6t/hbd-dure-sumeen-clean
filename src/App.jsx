import React, { useState, useEffect, useRef } from "react";
import CountdownTimer from "./components/CountdownTimer";
import BirthdayPage from "./components/BirthdayPage";
import CakeCelebration from "./components/CakeCelebration";
import BirthdayWish from "./components/BirthdayWish";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("timer");
  const birthdayAudioRef = useRef(null);
  const countdownAudioRef = useRef(null);

  // Auto music control based on current page
  useEffect(() => {
    if (currentPage !== "timer" && birthdayAudioRef.current) {
      // Auto play music for all pages except timer
      birthdayAudioRef.current.volume = 0.7;
      birthdayAudioRef.current.play()
        .then(() => {
          console.log("Birthday music started automatically");
        })
        .catch(error => {
          console.log("Auto-play failed:", error);
          
          // Retry on user interaction
          const handleFirstInteraction = () => {
            if (currentPage !== "timer" && birthdayAudioRef.current) {
              birthdayAudioRef.current.play();
            }
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
          };
          
          document.addEventListener('click', handleFirstInteraction);
          document.addEventListener('touchstart', handleFirstInteraction);
        });
    } else if (currentPage === "timer" && birthdayAudioRef.current) {
      // Auto stop music on timer page
      birthdayAudioRef.current.pause();
    }
  }, [currentPage]);

  const handleBirthdayReached = () => {
    setCurrentPage("birthday");
  };

  const handleCelebrate = () => {
    setCurrentPage("cake");
  };

  const handleGoToWish = () => {
    setCurrentPage("wish");
  };

  return (
    <div className="App">
      {/* Hidden Birthday Background Music - Auto Control Only */}
      <audio 
        ref={birthdayAudioRef} 
        loop 
        preload="auto"
        style={{ display: 'none' }}
      >
        <source src="/birthday-music.mp3" type="audio/mpeg" />
        <source src="/birthday-music.ogg" type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {/* Hidden Countdown Sound */}
      <audio 
        ref={countdownAudioRef} 
        loop
        preload="auto"
        style={{ display: 'none' }}
      >
        <source src="/countdown-sound.mp3" type="audio/mpeg" />
        <source src="/countdown-sound.ogg" type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {currentPage === "timer" && (
        <CountdownTimer 
          onBirthdayReached={handleBirthdayReached}
          countdownAudioRef={countdownAudioRef}
        />
      )}

      {currentPage === "birthday" && (
        <BirthdayPage onCelebrate={handleCelebrate} />
      )}

      {currentPage === "cake" && <CakeCelebration onNext={handleGoToWish} />}

      {currentPage === "wish" && <BirthdayWish onReplay={() => setCurrentPage("birthday")} />}
    </div>
  );
}

export default App;