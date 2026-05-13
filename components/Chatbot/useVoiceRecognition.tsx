import { useEffect, useRef, useState } from "react";

// Voice Recognition Hook
const useVoiceRecognition = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(false);
  const [micPermission, setMicPermission] = useState<
    "granted" | "denied" | "prompt"
  >("prompt");
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Check microphone permission status
  const checkMicrophonePermission = async () => {
    try {
      if (navigator.permissions) {
        const permissionStatus = await navigator.permissions.query({
          name: "microphone" as PermissionName,
        });
        setMicPermission(
          permissionStatus.state as "granted" | "denied" | "prompt"
        );

        // Listen for permission changes
        permissionStatus.onchange = () => {
          setMicPermission(
            permissionStatus.state as "granted" | "denied" | "prompt"
          );
        };
      }
    } catch (error) {
      console.log("Permission API not supported:", error);
      // Fallback: try to access microphone to check permission
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        stream.getTracks().forEach((track) => track.stop());
        setMicPermission("granted");
      } catch (micError) {
        setMicPermission("prompt");
      }
    }
  };

  // Test microphone access without showing browser permission dialog
  const testMicrophoneAccess = async (): Promise<
    "granted" | "denied" | "prompt"
  > => {
    try {
      // First try to get user media
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      return "granted";
    } catch (error: any) {
      if (error.name === "NotAllowedError") {
        return "denied";
      }
      return "prompt";
    }
  };

  // Request microphone permission
  const requestMicrophonePermission = async (): Promise<boolean> => {
    try {
      console.log("Requesting microphone permission...");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Stop the stream immediately as we just needed permission
      stream.getTracks().forEach((track) => track.stop());

      setMicPermission("granted");
      return true;
    } catch (error: any) {
      console.error("Microphone permission denied:", error);

      if (error.name === "NotAllowedError") {
        setMicPermission("denied");
        return false;
      } else if (error.name === "NotFoundError") {
        alert("No microphone found. Please check your microphone connection.");
        return false;
      } else if (error.name === "NotReadableError") {
        alert(
          "Microphone is being used by another application. Please close other applications and try again."
        );
        return false;
      } else {
        alert(
          "Unable to access microphone. Please check your browser settings and permissions."
        );
        return false;
      }
    }
  };

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      setIsSupported(true);

      // Check microphone permission on component mount
      checkMicrophonePermission();

      recognitionRef.current = new SpeechRecognition();

      const recognition = recognitionRef.current;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript((prev) => prev + finalTranscript);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);

        // Handle specific error cases
        if (event.error === "not-allowed") {
          setMicPermission("denied");
          // Don't show alert here, let the button handler deal with it
        } else if (event.error === "no-speech") {
          console.log("No speech detected");
          // Don't show alert for no speech - it's normal
        } else if (event.error === "audio-capture") {
          alert(
            "No microphone found. Please check your microphone connection."
          );
        } else if (event.error === "service-not-allowed") {
          alert(
            "Speech recognition service is not allowed. Please check your browser settings."
          );
        } else {
          console.log("Speech recognition error:", event.error);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      setIsSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = async () => {
    if (!isSupported) {
      alert(
        "Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari."
      );
      return;
    }

    // Test actual microphone access before starting
    const currentPermission = await testMicrophoneAccess();
    setMicPermission(currentPermission);

    if (currentPermission !== "granted") {
      const hasPermission = await requestMicrophonePermission();
      if (!hasPermission) {
        return;
      }
    }

    try {
      if (recognitionRef.current && !isListening) {
        // Store the current input text before starting voice recognition

        setTranscript(""); // Clear only the transcript, not the input
        recognitionRef.current.start();
      }
    } catch (error) {
      console.error("Error starting speech recognition:", error);
      alert("Unable to start voice recognition. Please try again.");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      // Keep the combined text in input, don't clear it
    }
  };
  useEffect(() => {
    return () => {
      // Cleanup: stop voice recognition when component unmounts
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
      }
    };
  }, [isListening]);

  return {
    isListening,
    transcript,
    isSupported,
    micPermission,
    startListening,
    stopListening,
    requestMicrophonePermission,
    testMicrophoneAccess,
  };
};

export default useVoiceRecognition;
