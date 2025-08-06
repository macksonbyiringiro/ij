import { useState, useRef, useEffect, useCallback } from 'react';

const useVoiceRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const startRecording = useCallback(async () => {
    try {
      // First, check for permissions using the Permissions API if available
      if (navigator.permissions && navigator.permissions.query) {
        const permissionStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        if (permissionStatus.state === 'denied') {
          alert("Microphone access is blocked. To use the voice recording feature, please go to your browser's site settings and allow access to the microphone.");
          return;
        }
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        chunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        chunksRef.current = [];
        stream.getTracks().forEach(track => track.stop()); // Stop the microphone access
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = window.setInterval(() => {
        setRecordingTime(prevTime => prevTime + 1);
      }, 1000);

    } catch (err) {
      console.error("Failed to start recording", err);
      // This catch block will handle cases where the user denies permission in the prompt,
      // or if there's no microphone available.
      if (err instanceof Error) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError' || err.message.includes('Permission dismissed')) {
             alert("You have denied microphone access. Please allow microphone access in the prompt to use this feature.");
        } else if (err.name === 'NotFoundError') {
             alert("No microphone was found. Please connect a microphone and try again.");
        } else {
             alert("An error occurred while trying to access the microphone. Please check your browser settings and ensure you have a working microphone.");
        }
      } else {
        alert("An unknown error occurred while trying to start recording.");
      }
    }
  }, []);

  const stopRecording = useCallback((): Promise<string | null> => {
    return new Promise((resolve) => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(blob);
                setRecordedUrl(url);
                chunksRef.current = [];
                mediaRecorderRef.current?.stream.getTracks().forEach(track => track.stop());
                resolve(url);
            };
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        } else {
            resolve(null);
        }
    });
  }, [isRecording]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
       if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
        }
    };
  }, []);

  return { isRecording, startRecording, stopRecording, recordedUrl, recordingTime };
};

export default useVoiceRecorder;
