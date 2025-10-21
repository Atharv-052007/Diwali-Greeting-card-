import { useState, useEffect, useRef } from 'react';
import { Sparkles, Flame, Github, Instagram } from 'lucide-react';
import { getRandomWish } from './wishesData';
import Fireworks from './Fireworks';

const FIRECRACKER_COUNT = 15;

function App() {
  const [userName, setUserName] = useState('');
  const [showCard, setShowCard] = useState(false);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [firecrackers, setFirecrackers] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const [audio] = useState(() => new Audio('/happy-diwali-jethalal-audio-meme-download.mp3'));
  const checkboxRef = useRef<HTMLInputElement>(null);
  const [randomWish, setRandomWish] = useState('');

  useEffect(() => {
    setRandomWish(getRandomWish());
  }, []);

  useEffect(() => {
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [audio]);

  const createFirecrackers = () => {
    const crackers = [];
    for (let i = 0; i < FIRECRACKER_COUNT; i++) {
      crackers.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2
      });
    }
    return crackers;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setRandomWish(getRandomWish());
      setShowCard(true);
      audio.loop = true;
    }
  };

  const handleCardClick = () => {
    if (!isCardOpen && checkboxRef.current) {
      checkboxRef.current.checked = true;
      setIsCardOpen(true);
      audio.loop = true;
      audio.play().catch(() => {});
      setFirecrackers(createFirecrackers());
    }
  };

  if (!showCard) {
    return (
      <div className="min-h-screen max-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center p-3 sm:p-4 overflow-hidden fixed inset-0" style={{ zIndex: 10 }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-cyan-400 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute bottom-20 right-20 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-purple-400 rounded-full opacity-20 animate-spin" style={{ animationDuration: '20s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-pink-400 rounded-full opacity-20 animate-ping"></div>
          <div className="absolute top-1/3 right-1/3 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-indigo-400 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="bg-gradient-to-br from-white via-purple-50 to-blue-50 backdrop-blur-sm rounded-3xl sm:rounded-[2rem] shadow-2xl p-5 sm:p-6 md:p-8 lg:p-12 max-w-md w-full mx-auto relative z-10 border-4 border-purple-500 shadow-purple-500/50">
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <Flame className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-purple-600 animate-bounce relative z-10" />
              <Sparkles className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-500 absolute -top-2 -right-2 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl font-bold text-center mb-2 sm:mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 leading-tight animate-pulse">
            ✨ Shubh Deepavali ✨
          </h1>

          <p className="text-gray-700 text-center mb-5 sm:mb-6 md:mb-8 text-sm xs:text-base sm:text-lg px-2 font-medium">
            🎊 Light up your festival with joy 🎊
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 text-sm xs:text-base sm:text-lg border-2 sm:border-3 border-purple-300 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white/80"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white py-3 px-4 sm:py-3.5 sm:px-5 md:py-4 md:px-6 rounded-xl sm:rounded-2xl text-base sm:text-lg md:text-xl font-semibold hover:from-purple-700 hover:via-blue-700 hover:to-cyan-700 transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-600/60"
            >
              🪔 Reveal Your Wishes 🪔
            </button>
          </form>

          <div className="mt-5 sm:mt-6 md:mt-8 flex justify-center space-x-2 sm:space-x-3">
            {[...Array(7)].map((_, i) => (
              <Flame
                key={i}
                className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 animate-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>

        {/* Social Media Buttons */}
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex gap-3">
          <a
            href="https://github.com/Atharv-052007"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-600 to-blue-600 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-600/60 transform hover:scale-110 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </a>
          <a
            href="https://www.instagram.com/atharv_8577/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-pink-500/50 hover:shadow-xl hover:shadow-pink-600/60 transform hover:scale-110 transition-all duration-300"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex items-center justify-center overflow-hidden fixed inset-0" style={{ zIndex: 10 }}>
      <label htmlFor="open" className="cursor-pointer" style={{ perspective: '2000px' }}>
        <input 
          id="open" 
          type="checkbox" 
          ref={checkboxRef}
          className="hidden"
          onChange={handleCardClick}
        />
        
        <div className="card-page pg1">
          <div className="w-full h-full bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 shadow-2xl flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 border-4 sm:border-6 border-cyan-400 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${5 + (i * 8)}%`,
                    top: `${15 + (i % 4) * 22}%`,
                    animation: 'float 4s ease-in-out infinite',
                    animationDelay: `${i * 0.25}s`
                  }}
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              ))}
            </div>
            
            <div className="relative z-10 text-center w-full px-3 sm:px-4">
              <div className="mb-3 sm:mb-4 md:mb-6 lg:mb-8 flex justify-center gap-2">
                <Flame className="icon-main text-cyan-300 animate-bounce" />
                <Flame className="icon-main text-purple-300 animate-bounce" style={{ animationDelay: '0.2s' }} />
                <Flame className="icon-main text-blue-300 animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
              
              <h2 className="happy-text text-white mb-1 sm:mb-2 drop-shadow-lg">
                Shubh
              </h2>
              <h2 className="diwali-text text-cyan-300 mb-3 sm:mb-4 md:mb-6 drop-shadow-2xl">
                Deepavali
              </h2>
              
              <p className="user-name-pg1 text-purple-100 mb-2 sm:mb-3 px-2 font-semibold">
                {userName}
              </p>
              
              <p className="click-text text-white/90 mt-4 sm:mt-6 md:mt-8 lg:mt-10 animate-bounce bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
                ☝️ Tap to Open ☝️
              </p>
            </div>
          </div>
        </div>

        <div className="card-page pg2">
          <div className="w-full h-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 shadow-2xl flex items-center justify-center relative overflow-hidden">
            <div className="content-pg2">
              <div className="diya-container absolute left-1/2 top-1/2 w-11/12 transform -translate-x-1/2 -translate-y-1/2 px-2 sm:px-4">
                <div className="flex justify-center items-center space-x-4 sm:space-x-6 md:space-x-8">
                  <Sparkles className="flame-icon-pg2 text-purple-500 animate-spin" style={{ animationDuration: '3s' }} />
                  <Flame className="flame-icon-pg2 text-indigo-600 animate-pulse" style={{ transform: 'scale(1.4)' }} />
                  <Sparkles className="flame-icon-pg2 text-blue-500 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
                </div>
                <div className="text-center mt-6 sm:mt-8 md:mt-12">
                  <p className="diya-text text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 font-bold">
                    दीपों का पर्व
                  </p>
                  <p className="text-purple-600 mt-3 sm:mt-4" style={{ fontSize: 'clamp(0.9rem, 2vw + 0.4rem, 1.8rem)', fontWeight: '600' }}>
                    Festival of Lights
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card-page pg3">
          <div className="w-full h-full bg-gradient-to-br from-purple-100 via-blue-50 to-cyan-50 shadow-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.2}s`
                  }}
                >
                  <Flame className="text-purple-500" style={{ width: `${12 + Math.random() * 15}px`, height: `${12 + Math.random() * 15}px` }} />
                </div>
              ))}
            </div>
            
            <div className="wish-content relative z-10 text-center w-full">
              <div className="mb-3 sm:mb-4 md:mb-6 lg:mb-8 flex justify-center gap-2">
                <Sparkles className="icon-small text-purple-600 animate-spin" style={{ animationDuration: '4s' }} />
                <Sparkles className="icon-small text-blue-600 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
              </div>
              
              <h2 className="greeting-title text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 mb-2 sm:mb-3 md:mb-4 px-3 sm:px-4 drop-shadow-lg">
                Happy Diwali,
              </h2>
              
              <h3 className="greeting-name text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 mb-3 sm:mb-4 md:mb-6 lg:mb-8 animate-pulse px-3 sm:px-4">
                {userName}!
              </h3>

              <p className="greeting-message text-gray-800 mb-2 sm:mb-3 md:mb-4 px-4 sm:px-6 md:px-8">
                {randomWish}
              </p>
              
              <p className="greeting-submessage text-indigo-700 px-4 sm:px-6 md:px-10 lg:px-12 mb-3 sm:mb-4 md:mb-5">
                May this Diwali illuminate your life with endless joy and prosperity! 🪔✨
              </p>

              <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 flex justify-center gap-2 sm:gap-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="relative">
                    <Sparkles 
                      className="flame-icon-pg3 text-purple-500 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  </div>
                ))}
              </div>

              <p className="text-indigo-600 text-center mt-4 sm:mt-5 md:mt-6 px-4" style={{ fontSize: 'clamp(0.75rem, 1.8vw + 0.3rem, 1.3rem)', fontWeight: '600', fontStyle: 'italic' }}>
                🎉 Warm wishes from Atharv Chougule 🎉
              </p>
            </div>
          </div>
        </div>
      </label>

      {isCardOpen && <Fireworks />}
      
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 flex gap-3" style={{ zIndex: 20 }}>
        <a
          href="https://github.com/Atharv-052007"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-600 to-blue-600 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-600/60 transform hover:scale-110 transition-all duration-300"
          aria-label="GitHub"
        >
          <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </a>
        <a
          href="https://www.instagram.com/atharv_8577/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-pink-500/50 hover:shadow-xl hover:shadow-pink-600/60 transform hover:scale-110 transition-all duration-300"
          aria-label="Instagram"
        >
          <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </a>
      </div>
      
      {isCardOpen && firecrackers.map((cracker) => (
        <div
          key={cracker.id}
          className="absolute animate-firecracker pointer-events-none"
          style={{
            left: `${cracker.x}%`,
            top: `${cracker.y}%`,
            animationDelay: `${cracker.delay}s`,
            maxWidth: '100vw',
            maxHeight: '100vh'
          }}
        >
          <div className="relative">
            <div className="absolute w-3 h-3 bg-purple-400 rounded-full animate-ping"></div>
            <div className="absolute w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-70 animate-bounce"></div>
          </div>
        </div>
      ))}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.6;
          }
        }
        
        @keyframes firecracker {
          0% {
            transform: translateY(100vh) scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: translateY(0) scale(1) rotate(180deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-30px) scale(1.5) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-firecracker {
          animation: firecracker 2.5s ease-out infinite;
        }
        
        /* Card Page Styles - Optimized for All Screen Sizes */
        .card-page {
          width: min(92vw, 350px);
          height: min(82vh, 500px);
          min-height: 450px;
          border: 2px solid #f3f4f6;
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          border-radius: 12px;
          overflow: hidden;
        }
        
        /* Small phones - Portrait */
        @media (max-width: 374px) {
          .card-page {
            width: 96vw;
            height: 86vh;
            min-height: 420px;
          }
        }
        
        /* Medium phones */
        @media (min-width: 375px) and (max-width: 575px) {
          .card-page {
            width: min(92vw, 360px);
            height: min(80vh, 540px);
            min-height: 450px;
          }
        }
        
        /* Large phones and small tablets */
        @media (min-width: 576px) and (max-width: 767px) {
          .card-page {
            width: min(85vw, 420px);
            height: min(78vh, 580px);
            min-height: 500px;
          }
        }
        
        /* Tablets - Portrait */
        @media (min-width: 768px) and (max-width: 991px) {
          .card-page {
            width: min(65vw, 450px);
            height: min(72vh, 650px);
            min-height: 550px;
          }
        }
        
        /* Tablets - Landscape and Small Desktops */
        @media (min-width: 992px) and (max-width: 1199px) {
          .card-page {
            width: 480px;
            height: 650px;
            min-height: 600px;
          }
        }
        
        /* Desktops - Normal (1200-1599px) */
        @media (min-width: 1200px) and (max-width: 1599px) {
          .card-page {
            width: 500px;
            height: 680px;
            min-height: 620px;
          }
        }
        
        /* Large Desktops (1600-1919px) */
        @media (min-width: 1600px) and (max-width: 1919px) {
          .card-page {
            width: 550px;
            height: 750px;
            min-height: 680px;
          }
        }
        
        /* Full HD (1920px-2559px) */
        @media (min-width: 1920px) and (max-width: 2559px) {
          .card-page {
            width: 600px;
            height: 820px;
            min-height: 740px;
          }
        }
        
        /* 2K and 4K screens */
        @media (min-width: 2560px) {
          .card-page {
            width: 700px;
            height: 950px;
            min-height: 850px;
          }
        }
        
        /* Landscape mode for small devices */
        @media (max-height: 650px) and (orientation: landscape) {
          .card-page {
            width: min(55vw, 500px);
            height: 88vh;
            min-height: 300px;
          }
        }
        
        /* Very short screens */
        @media (max-height: 500px) {
          .card-page {
            height: 90vh;
            min-height: 260px;
          }
        }
        
        /* Page 1 - Front Cover */
        .pg1 {
          transform-origin: left center;
          z-index: 40;
          background-color: #fff;
          transition: transform 1.2s ease, left 1.2s ease, opacity 0.3s ease 1s;
        }
        
        /* Page 2 - Middle */
        .pg2 {
          z-index: 30;
          background: #fff;
          transform-origin: left center;
          transition: transform 1.2s ease, left 1.2s ease, z-index 0s 0.6s;
        }
        
        .pg2 .content-pg2 {
          height: 100%;
          width: 100%;
          transform: rotateY(180deg);
        }
        
        /* Page 3 - Inside Message */
        .pg3 {
          z-index: 20;
          background: #fff;
          transform-origin: left center;
        }
        
        /* Open Animation */
        #open:checked ~ .pg1 {
          animation: openCardPg1 1.2s ease forwards;
        }
        
        #open:checked ~ .pg2 {
          animation: openCardPg2 1.2s ease forwards;
        }
        
        @keyframes openCardPg1 {
          0% {
            transform: translate(-50%, -50%) rotateY(0deg);
            z-index: 40;
          }
          50% {
            transform: translate(-50%, -50%) rotateY(-90deg);
            z-index: 40;
          }
          100% {
            transform: translate(-50%, -50%) rotateY(-180deg);
            z-index: 10;
            opacity: 0;
            pointer-events: none;
          }
        }
        
        @keyframes openCardPg2 {
          0% {
            transform: translate(-50%, -50%) rotateY(0deg);
            z-index: 30;
          }
          50% {
            transform: translate(-50%, -50%) rotateY(-90deg);
            z-index: 50;
          }
          100% {
            transform: translate(-50%, -50%) rotateY(-180deg);
            z-index: 10;
            opacity: 0;
            pointer-events: none;
          }
        }
        
        /* Responsive Text Scaling - Optimized for All Screens */
        .happy-text {
          font-size: clamp(2rem, 5vw + 1rem, 6.5rem);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.25);
          line-height: 1.05;
          font-weight: 700;
        }
        
        .diwali-text {
          font-size: clamp(1.6rem, 4vw + 0.8rem, 5.5rem);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.25);
          line-height: 1.05;
          font-weight: 700;
        }
        
        .user-name-pg1 {
          font-size: clamp(0.95rem, 2vw + 0.5rem, 2.2rem);
          line-height: 1.3;
          font-weight: 600;
        }
        
        .click-text {
          font-size: clamp(0.85rem, 1.8vw + 0.4rem, 1.8rem);
          text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
          font-weight: 500;
        }
        
        .diya-text {
          font-size: clamp(1.4rem, 3.5vw + 0.8rem, 5rem);
          font-weight: 700;
        }
        
        .greeting-title {
          font-size: clamp(1.2rem, 3vw + 0.6rem, 4.5rem);
          line-height: 1.2;
          font-weight: 700;
        }
        
        .greeting-name {
          font-size: clamp(1.5rem, 3.8vw + 0.8rem, 5.5rem);
          line-height: 1.1;
          word-break: break-word;
          hyphens: auto;
          font-weight: 800;
        }
        
        .greeting-message {
          font-size: clamp(0.85rem, 1.5vw + 0.4rem, 1.9rem);
          line-height: 1.5;
          font-weight: 600;
        }
        
        .greeting-submessage {
          font-size: clamp(0.75rem, 1.2vw + 0.3rem, 1.5rem);
          line-height: 1.6;
          font-weight: 400;
        }
        
        .wish-content {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: clamp(0.75rem, 2vw + 0.5rem, 3rem);
        }
        
        .icon-main {
          width: clamp(2.2rem, 4vw + 1rem, 6.5rem);
          height: clamp(2.2rem, 4vw + 1rem, 6.5rem);
        }
        
        .icon-small {
          width: clamp(1.6rem, 3vw + 0.6rem, 4.5rem);
          height: clamp(1.6rem, 3vw + 0.6rem, 4.5rem);
        }
        
        .flame-icon-pg2 {
          width: clamp(2.2rem, 3.5vw + 0.8rem, 6rem);
          height: clamp(2.2rem, 3.5vw + 0.8rem, 6rem);
        }
        
        .flame-icon-pg3 {
          width: clamp(0.9rem, 1.5vw + 0.4rem, 2.5rem);
          height: clamp(0.9rem, 1.5vw + 0.4rem, 2.5rem);
        }
      `}</style>
    </div>
  );
}

export default App;
