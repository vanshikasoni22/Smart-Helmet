import { useState, useEffect } from 'react';
import type { Vehicle } from '../types';
import { INITIAL_VEHICLES } from '../data/mockData';

export type ScannerStatus = 'idle' | 'detecting' | 'processing' | 'ocr-matched' | 'locked';

export const useLiveScanner = (isActive: boolean) => {
  const [status, setStatus] = useState<ScannerStatus>('detecting');
  const [currentVehicle, setCurrentVehicle] = useState<Vehicle | null>(null);
  const [confidence, setConfidence] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(0);
  const [scannedCount, setScannedCount] = useState<number>(1248);
  const [targetBox, setTargetBox] = useState<{ x: number; y: number; w: number; h: number }>({ x: 25, y: 30, w: 50, h: 40 });

  useEffect(() => {
    if (!isActive) {
      setStatus('idle');
      return;
    }

    let timer: any;
    let sequenceStep = 0;

    const runSequence = () => {
      // Sequence: detecting -> processing -> ocr-matched -> locked -> (repeat with new plate)
      switch (sequenceStep) {
        case 0:
          // Detecting vehicle
          setStatus('detecting');
          setCurrentVehicle(null);
          setConfidence(0);
          setSpeed(Math.floor(Math.random() * 25) + 35); // 35-60 km/h
          setTargetBox({
            x: Math.floor(Math.random() * 20) + 15,
            y: Math.floor(Math.random() * 20) + 20,
            w: Math.floor(Math.random() * 20) + 40,
            h: Math.floor(Math.random() * 20) + 30,
          });
          timer = setTimeout(() => {
            sequenceStep = 1;
            runSequence();
          }, 2000);
          break;

        case 1:
          // Scanning & AI processing
          setStatus('processing');
          timer = setTimeout(() => {
            sequenceStep = 2;
            runSequence();
          }, 1800);
          break;

        case 2:
          // OCR Matched
          setStatus('ocr-matched');
          // Pick a random vehicle from database
          const randomVehicle = INITIAL_VEHICLES[Math.floor(Math.random() * INITIAL_VEHICLES.length)];
          setCurrentVehicle(randomVehicle);
          setConfidence(parseFloat((95 + Math.random() * 4.9).toFixed(1))); // 95% - 99.9%
          // 20% chance of high speed
          if (Math.random() < 0.25) {
            setSpeed(Math.floor(Math.random() * 30) + 75); // 75-105 km/h (speed violation)
          } else {
            setSpeed(Math.floor(Math.random() * 20) + 45); // 45-65 km/h
          }
          timer = setTimeout(() => {
            sequenceStep = 3;
            runSequence();
          }, 2000);
          break;

        case 3:
          // Target locked
          setStatus('locked');
          setScannedCount(prev => prev + 1);
          timer = setTimeout(() => {
            sequenceStep = 0;
            runSequence();
          }, 3000);
          break;
      }
    };

    runSequence();

    return () => {
      clearTimeout(timer);
    };
  }, [isActive]);

  return {
    status,
    currentVehicle,
    confidence,
    speed,
    scannedCount,
    targetBox,
  };
};
