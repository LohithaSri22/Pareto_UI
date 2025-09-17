import { useEffect, useState } from 'react';

const WaveAnimation = () => {
  const [currentFrame, setCurrentFrame] = useState(1);
  const [availableFrames, setAvailableFrames] = useState<number[]>([]);
  const totalFrames = 126;

  useEffect(() => {
    // Preload and check which frames are available
    const checkFrames = async () => {
      const frames: number[] = [];
      const checkPromises: Promise<void>[] = [];
      
      // Check key frames first for faster initial load
      const keyFrames = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 65, 75, 85, 95, 105, 126];
      
      for (const frameNum of keyFrames) {
        checkPromises.push(
          new Promise<void>((resolve) => {
            const img = new Image();
            const frameNumber = frameNum.toString().padStart(3, '0');
            img.onload = () => {
              frames.push(frameNum);
              resolve();
            };
            img.onerror = () => resolve();
            img.src = `/animation/frame_${frameNumber}.webp`;
          })
        );
      }
      
      await Promise.all(checkPromises);
      
      if (frames.length > 0) {
        setAvailableFrames(frames.sort((a, b) => a - b));
      } else {
        // Fallback to just frame 1
        setAvailableFrames([1]);
      }
    };

    checkFrames();
  }, []);

  useEffect(() => {
    if (availableFrames.length === 0) return;

    const interval = setInterval(() => {
      setCurrentFrame(prev => {
        const currentIndex = availableFrames.findIndex(frame => frame === prev);
        const nextIndex = (currentIndex + 1) % availableFrames.length;
        return availableFrames[nextIndex];
      });
    }, 80); // Slower animation for smoother playback with fewer frames

    return () => clearInterval(interval);
  }, [availableFrames]);

  if (availableFrames.length === 0) {
    return (
      <div className="wave-container">
        <div className="w-full h-full bg-gradient-to-br from-pareto-mist to-background opacity-30" />
      </div>
    );
  }

  const frameNumber = currentFrame.toString().padStart(3, '0');

  return (
    <div className="wave-container w-full h-full" style={{ backgroundColor: 'transparent' }}>
      <img
        src={`/animation/frame_${frameNumber}.webp`}
        alt="Animated wave background"
        className="wave-animation w-full h-full object-cover"
        loading="eager"
        style={{ backgroundColor: 'transparent' }}
        onError={(e) => {
          // Fallback to first available frame
          const target = e.target as HTMLImageElement;
          const fallbackFrame = availableFrames[0].toString().padStart(3, '0');
          if (target.src !== `/animation/frame_${fallbackFrame}.webp`) {
            target.src = `/animation/frame_${fallbackFrame}.webp`;
          }
        }}
      />
    </div>
  );
};

export default WaveAnimation;