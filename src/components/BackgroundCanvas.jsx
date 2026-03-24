import React, { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';

const frameCount = 240;

const BackgroundCanvas = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  
  const { scrollYProgress } = useScroll(); // tracks window scroll
  
  // Preload frames
  useEffect(() => {
    const loadedImages = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/images/herosection/ezgif-frame-${paddedIndex}.png`;
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        paintFrame(scrollYProgress.get());
      }
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [images]);

  const paintFrame = (progress) => {
    if (images.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const logicalWidth = window.innerWidth;
    const logicalHeight = window.innerHeight;
    const ctx = canvas.getContext("2d");
    
    let frameIndex = Math.floor(progress * (frameCount - 1));
    if (frameIndex < 0) frameIndex = 0;
    if (frameIndex >= frameCount) frameIndex = frameCount - 1;
    
    const img = images[frameIndex];
    if (img && img.complete) {
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      const hRatio = logicalWidth / img.width;
      const vRatio = logicalHeight / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (logicalWidth - img.width * ratio) / 2;
      const centerShift_y = (logicalHeight - img.height * ratio) / 2;
      
      ctx.drawImage(
        img, 
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    }
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    paintFrame(latest);
  });

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none', backgroundColor: '#000' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      {/* Semi-transparent overlay to ensure text is highly legible */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)' }} />
    </div>
  );
};

export default BackgroundCanvas;
