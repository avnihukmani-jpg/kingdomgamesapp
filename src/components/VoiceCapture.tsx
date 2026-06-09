"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, Square, Upload, Trash2, Play, Pause } from "lucide-react";

interface VoiceCaptureProps {
  onComplete: (blob: Blob, fileName: string) => void;
  onBack: () => void;
  videoTitle?: string;
}

export function VoiceCapture({ onComplete, onBack, videoTitle }: VoiceCaptureProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cleanup = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (recordedUrl) URL.revokeObjectURL(recordedUrl);
  }, [recordedUrl]);

  useEffect(() => () => cleanup(), [cleanup]);

  const startRecording = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordedBlob(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setDuration(0);
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch {
      setError("Microphone access denied. Please allow mic permissions or upload a file.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    cleanup();
    const url = URL.createObjectURL(file);
    setRecordedBlob(file);
    setRecordedUrl(url);
    setDuration(0);
  };

  const clearRecording = () => {
    cleanup();
    setRecordedBlob(null);
    setRecordedUrl(null);
    setDuration(0);
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (!audioRef.current || !recordedUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <div>
        <button onClick={onBack} className="mb-4 text-sm text-muted hover:text-foreground">
          ← Back to video selection
        </button>
        <h2 className="text-2xl font-bold">Add Your Voice</h2>
        <p className="mt-1 text-muted">
          Record over <span className="text-foreground">{videoTitle}</span> or upload an audio file
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card p-8">
        <div className="flex flex-col items-center gap-6">
          {!recordedBlob ? (
            <>
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`flex h-28 w-28 items-center justify-center rounded-full transition-all ${
                  isRecording
                    ? "animate-pulse bg-danger shadow-lg shadow-danger/30"
                    : "bg-primary shadow-lg shadow-primary/30 hover:scale-105"
                }`}
              >
                {isRecording ? (
                  <Square size={36} fill="white" />
                ) : (
                  <Mic size={40} />
                )}
              </button>
              <p className="text-lg font-medium">
                {isRecording ? `Recording… ${formatTime(duration)}` : "Tap to record"}
              </p>
            </>
          ) : (
            <>
              {recordedUrl && (
                <audio
                  ref={audioRef}
                  src={recordedUrl}
                  onEnded={() => setIsPlaying(false)}
                />
              )}
              <div className="flex items-center gap-4">
                <button
                  onClick={togglePlayback}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-primary"
                >
                  {isPlaying ? <Pause size={28} /> : <Play size={28} fill="white" />}
                </button>
                <button
                  onClick={clearRecording}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-card-hover text-muted hover:text-danger"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              <p className="text-muted">Voice track ready</p>
            </>
          )}

          <div className="flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm text-muted">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={handleUpload}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 rounded-xl border border-border bg-card-hover px-6 py-3 text-sm font-medium transition-colors hover:border-primary/50"
          >
            <Upload size={18} />
            Upload audio file
          </button>
        </div>
      </div>

      {recordedBlob && (
        <button
          onClick={() => onComplete(recordedBlob, "voice-recording.webm")}
          className="w-full rounded-xl bg-primary py-4 text-center font-semibold transition-colors hover:bg-primary-hover"
        >
          Continue to Mixing Deck →
        </button>
      )}
    </div>
  );
}
