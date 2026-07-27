import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import './style.css';

// Cone Images
import i1 from '../assets/images/i1.png'; // Blueberry
import i2 from '../assets/images/i2.png'; // Orange
import i3 from '../assets/images/i3.png'; // Strawberry
import i4 from '../assets/images/i4.png'; // Pista
import i5 from '../assets/images/i5.png'; // Chocolate

// Topping Images
import blueberrySlice from '../assets/images/blueberry slice.png';
import orangeSlice from '../assets/images/orange slice.png';
import strawberrySlice from '../assets/images/strawberry slice.png';
import pistaSlice from '../assets/images/pista slice.png';
import chocolatePiece from '../assets/images/chocolate piece.png';

const allFlavors = [
  {
    id: 'blueberry',
    name: 'Blueberry Lagoon',
    desc: 'Dive into a swirl of wild blueberry creaminess. A refreshing, fruity escape that melts in every bite. Made with real blueberries for a taste that is as dreamy as a summer lagoon.',
    gradient: 'linear-gradient(135deg, #3a2db9 0%, #1e1378 100%)',
    coneImg: i1,
    toppingImg: blueberrySlice
  },
  {
    id: 'chocolate',
    name: 'Choco Fudge',
    desc: 'Deep, dark chocolate swirled with ribbons of fudge. Rich, indulgent, unapologetically decadent — for the serious chocolate lover.',
    gradient: 'linear-gradient(135deg, #5c3a21 0%, #301d0f 100%)',
    coneImg: i5,
    toppingImg: chocolatePiece
  },
  {
    id: 'pista',
    name: 'Pistachio Dream',
    desc: 'Roasted pistachios blended into a smooth, nutty scoop. Earthy, rich and just sweet enough — a quiet favorite for the ones who know.',
    gradient: 'linear-gradient(135deg, #8ba87e 0%, #56724a 100%)',
    coneImg: i4,
    toppingImg: pistaSlice
  },
  {
    id: 'orange',
    name: 'Orange Sunset',
    desc: 'Tangy and sweet citrus sorbet mixed with creamy vanilla. Like a summer sunset bursting with flavor on your tongue.',
    gradient: 'linear-gradient(135deg, #e67026 0%, #a23d02 100%)',
    coneImg: i2,
    toppingImg: orangeSlice
  },
  {
    id: 'strawberry',
    name: 'Strawberry Bliss',
    desc: 'Classic sweet strawberry blended to perfection with luscious cream. A timeless favorite for every sweet moment.',
    gradient: 'linear-gradient(135deg, #d83d5a 0%, #87162b 100%)',
    coneImg: i3,
    toppingImg: strawberrySlice
  }
];

const getPos = (index) => {
  const isMobile = window.innerWidth <= 1024;

  if (isMobile) {
    // Balanced Mobile Layout centered on phone screens
    switch(index) {
      case 0: return { x: "-50%", y: "-10%", scale: 1.15, zIndex: 10, opacity: 1, filter: "brightness(1)" };
      case 1: return { x: "40%", y: "-35%", scale: 0.50, zIndex: 9, opacity: 1, filter: "brightness(0.95)" };
      case 2: return { x: "90%", y: "-38%", scale: 0.38, zIndex: 8, opacity: 1, filter: "brightness(0.85)" };
      case 3: return { x: "130%", y: "-40%", scale: 0.28, zIndex: 7, opacity: 1, filter: "brightness(0.75)" };
      case 4: return { x: "160%", y: "-41%", scale: 0.20, zIndex: 6, opacity: 1, filter: "brightness(0.65)" };
      default: return { x: "200%", y: "-50%", scale: 0, zIndex: 1, opacity: 0 };
    }
  }

  // Desktop Layout matching exact reference photo positions & scaling
  switch(index) {
    case 0: return { x: "0%", y: "-12%", scale: 1.70, zIndex: 10, opacity: 1, filter: "brightness(1)" };
    case 1: return { x: "135%", y: "-45%", scale: 0.52, zIndex: 9, opacity: 1, filter: "brightness(0.95)" };
    case 2: return { x: "195%", y: "-48%", scale: 0.40, zIndex: 8, opacity: 1, filter: "brightness(0.85)" };
    case 3: return { x: "245%", y: "-50%", scale: 0.30, zIndex: 7, opacity: 1, filter: "brightness(0.75)" };
    case 4: return { x: "285%", y: "-51%", scale: 0.22, zIndex: 6, opacity: 1, filter: "brightness(0.65)" };
    default: return { x: "330%", y: "-50%", scale: 0, zIndex: 1, opacity: 0 };
  }
};

const Home = () => {
  const [flavorsList, setFlavorsList] = useState(allFlavors);
  const activeFlavor = flavorsList[0];
  const toppingRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Initial setup of cones without animation
    flavorsList.forEach((flavor, i) => {
      const pos = getPos(i);
      gsap.set(`#cone-${flavor.id}`, pos);
    });

    // Initial topping eruption
    animateToppings();
  }, []);

  const animateToppings = () => {
    if (!toppingRef.current) return;

    const topping = toppingRef.current;
    gsap.killTweensOf(topping);

    const isMobile = window.innerWidth <= 1024;
    const targetY = isMobile ? -110 : -160;

    // Reset single topping position
    gsap.set(topping, {
      xPercent: -50,
      left: "50%",
      y: 10,
      scale: 0.5,
      opacity: 0,
      rotation: 0
    });

    // Animate single topping upward to float above top scoop with clear space
    gsap.to(topping, {
      y: targetY,
      scale: 1,
      opacity: 1,
      rotation: gsap.utils.random(-8, 8),
      duration: 0.5,
      ease: "back.out(1.7)",
      onComplete: () => {
        // Continuous floating bobbing motion
        gsap.to(topping, {
          y: "-=12",
          rotation: `+=${gsap.utils.random(-6, 6)}`,
          duration: 2.0,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        });
      }
    });
  };

  const handleConeClick = (clickedFlavorId) => {
    const index = flavorsList.findIndex(f => f.id === clickedFlavorId);
    if (index === 0) return; // Already active in center

    // Kill any active tweens on cone wrappers to prevent offset stack
    allFlavors.forEach(f => gsap.killTweensOf(`#cone-${f.id}`));

    // Animate out current single topping quickly
    if (toppingRef.current) {
      gsap.killTweensOf(toppingRef.current);
      gsap.to(toppingRef.current, {
        y: "-=30",
        opacity: 0,
        scale: 0.3,
        duration: 0.2,
        ease: "power2.in"
      });
    }

    // Text fade out quickly
    gsap.to(textRef.current, {
      opacity: 0,
      x: -30,
      duration: 0.2,
      ease: "power2.in"
    });

    const newFlavors = [...flavorsList.slice(index), ...flavorsList.slice(0, index)];

    // Animate cones to new positions faster & snappier
    newFlavors.forEach((flavor, i) => {
      const pos = getPos(i);
      gsap.to(`#cone-${flavor.id}`, {
        x: pos.x,
        y: pos.y,
        scale: pos.scale,
        zIndex: pos.zIndex,
        opacity: pos.opacity,
        filter: pos.filter,
        duration: 0.45,
        ease: "power2.out"
      });
    });

    setTimeout(() => {
      setFlavorsList(newFlavors);

      // Text animate in snappily
      gsap.to(textRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.35,
        ease: "power2.out"
      });

      // Erupt new toppings for the new active center flavor
      setTimeout(() => {
        animateToppings();
      }, 30);
    }, 220);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (flavorsList.length > 1) {
        handleConeClick(flavorsList[1].id);
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, [flavorsList]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="home-container"
      style={{ background: activeFlavor.gradient }}
    >
      

      <div className="left-panel">
        <div ref={textRef}>
          <h1 style={{ color: '#fff' }}>
            {activeFlavor.name.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                {word}<br/>
              </React.Fragment>
            ))}
          </h1>
          <p>{activeFlavor.desc}</p>
          <button className="cta-button">Order Now</button>
        </div>
      </div>

      <div className="right-panel">
        <div className="cones-container">
          {/* Render all cones */}
          {allFlavors.map((flavor) => (
            <div 
              key={flavor.id}
              id={`cone-${flavor.id}`}
              className="cone-wrapper"
              onClick={() => handleConeClick(flavor.id)}
            >
              {flavor.id === activeFlavor.id && (
                <div className="toppings-container">
                  <img 
                    key={`topping-${activeFlavor.id}`}
                    src={activeFlavor.toppingImg}
                    alt="topping"
                    className="single-topping-item"
                    ref={toppingRef}
                  />
                </div>
              )}
              <img 
                src={flavor.coneImg} 
                alt={flavor.name} 
                className="cone-image"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
