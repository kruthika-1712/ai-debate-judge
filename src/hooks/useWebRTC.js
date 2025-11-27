import { useEffect, useRef, useState, useCallback } from 'react';

export const useWebRTC = () => {
  const mediaStream = useRef(null);
  const [isMicActive, setIsMicActive] = useState(false);
  const [isMicAvailable, setIsMicAvailable] = useState(true);
  const [error, setError] = useState(null);
  const audioContext = useRef(null);
  const analyser = useRef(null);

  const initMicrophone = useCallback(async () => {
    try {
      // Request microphone access from user
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      mediaStream.current = stream;

      // Create audio context to analyze sound levels
      if (!audioContext.current) {
        audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      }

      // Create analyser to track user speaking
      if (!analyser.current) {
        analyser.current = audioContext.current.createAnalyser();
        const source = audioContext.current.createMediaStreamSource(stream);
        source.connect(analyser.current);
      }

      setError(null);
      return stream;
    } catch (err) {
      setError('Microphone access denied. Please check permissions.');
      setIsMicAvailable(false);
      console.error('Microphone error:', err);
    }
  }, []);

  // mic on/off
  const toggleMic = useCallback(async () => {
    try {
      if (!isMicActive && !mediaStream.current) {
        await initMicrophone();
        setIsMicActive(true);
      } else if (isMicActive && mediaStream.current) {
        mediaStream.current.getTracks().forEach(track => track.stop());
        mediaStream.current = null;
        setIsMicActive(false);
      }
    } catch (err) {
      console.error('Toggle mic error:', err);
      setError('Failed to toggle microphone');
    }
  }, [isMicActive, initMicrophone]);

  const getSoundLevel = useCallback(() => {
    if (!analyser.current) return 0;

    const dataArray = new Uint8Array(analyser.current.frequencyBinCount);
    analyser.current.getByteFrequencyData(dataArray);

    const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
    return Math.min(100, (average / 255) * 100);
  }, []);

  useEffect(() => {
    return () => {
      if (mediaStream.current) {
        mediaStream.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return {
    isMicActive,
    isMicAvailable,
    error,
    toggleMic,
    getSoundLevel,
    mediaStream: mediaStream.current,
  };
};

export default useWebRTC;