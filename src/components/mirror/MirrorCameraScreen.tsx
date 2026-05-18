import React, { useState, useRef, useEffect } from 'react';
import './mirror-camera-screen.module.css';

export interface AIDetectionData {
  height?: string;
  skinTone?: string;
  bodyType?: string;
  fitPreference?: string;
  confidence?: number;
}

export interface MirrorCameraScreenProps {
  onCapturePhoto?: (photoData: string) => void;
  isAnalyzing?: boolean;
  detectionData?: AIDetectionData;
}

export interface DetectionPoint {
  id: string;
  x: number;
  y: number;
  delay: number;
  label?: string;
}

const DETECTION_POINTS: DetectionPoint[] = [
  { id: 'head', x: 50, y: 15, delay: 0, label: 'Head' },
  { id: 'shoulders', x: 30, y: 30, delay: 0.1 },
  { id: 'chest', x: 50, y: 40, delay: 0.2, label: 'Chest' },
  { id: 'waist', x: 50, y: 55, delay: 0.3 },
  { id: 'hips', x: 50, y: 65, delay: 0.4 },
  { id: 'legs', x: 50, y: 80, delay: 0.5 },
  { id: 'left-shoulder', x: 25, y: 35, delay: 0.15 },
  { id: 'right-shoulder', x: 75, y: 35, delay: 0.25 },
];

export const MirrorCameraScreen: React.FC<MirrorCameraScreenProps> = ({
  onCapturePhoto,
  isAnalyzing = false,
  detectionData = {
    height: '5\'10"',
    skinTone: 'Medium',
    bodyType: 'Athletic',
    fitPreference: 'Relaxed Fit',
    confidence: 94,
  },
}) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [showCaptureEffect, setShowCaptureEffect] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Initialize camera access (for demo, we'll just show a placeholder)
    const initCamera = async () => {
      try {
        // In production, use: navigator.mediaDevices.getUserMedia({ video: true })
        // For demo purposes, we'll skip actual camera access
      } catch (err) {
        console.log('Camera access would be requested in production');
      }
    };

    initCamera();
  }, []);

  const handleCapturePhoto = () => {
    setIsCapturing(true);
    setShowCaptureEffect(true);

    // Simulate photo capture
    setTimeout(() => {
      setIsCapturing(false);
      setShowCaptureEffect(false);

      if (onCapturePhoto) {
        // In production, would get actual canvas data
        onCapturePhoto('photo-data');
      }
    }, 1200);
  };

  return (
    <div className="mirror-camera-container">
      {/* Background gradient */}
      <div className="camera-bg-gradient"></div>

      {/* Scanning border animation */}
      <div className={`scanning-border ${isAnalyzing ? 'active' : ''}`}>
        <div className="scan-line-top"></div>
        <div className="scan-line-right"></div>
        <div className="scan-line-bottom"></div>
        <div className="scan-line-left"></div>
      </div>

      {/* Main camera frame container */}
      <div className="camera-frame-wrapper">
        {/* Camera view */}
        <div className="camera-frame">
          <video
            ref={videoRef}
            className="camera-video"
            autoPlay
            playsInline
            muted
          />

          {/* Grid overlay */}
          <div className="grid-overlay">
            <div className="grid-line grid-vertical v1"></div>
            <div className="grid-line grid-vertical v2"></div>
            <div className="grid-line grid-horizontal h1"></div>
            <div className="grid-line grid-horizontal h2"></div>
          </div>

          {/* Detection points */}
          <div className="detection-points">
            {DETECTION_POINTS.map((point) => (
              <div
                key={point.id}
                className={`detection-point ${isAnalyzing ? 'scanning' : ''}`}
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  animationDelay: `${point.delay}s`,
                }}
              >
                <div className="point-core"></div>
                <div className="point-ring ring-1"></div>
                <div className="point-ring ring-2"></div>
                <div className="point-pulse"></div>
              </div>
            ))}
          </div>

          {/* Scanning circle animation */}
          {isAnalyzing && (
            <div className="scanning-circle">
              <div className="circle-line circle-1"></div>
              <div className="circle-line circle-2"></div>
              <div className="circle-line circle-3"></div>
            </div>
          )}

          {/* Capture effect flash */}
          {showCaptureEffect && (
            <div className="capture-flash">
              <div className="flash-pulse"></div>
            </div>
          )}
        </div>
      </div>

      {/* Left Panel - AI Detection Data */}
      <div className="ai-panel left-panel">
        <div className="panel-header">
          <div className="ai-icon">⚡</div>
          <h3 className="panel-title">AI Analysis</h3>
          <div className="confidence-badge">{detectionData.confidence}%</div>
        </div>

        <div className="detection-list">
          <div className="detection-item">
            <div className="item-label">Height</div>
            <div className="item-value">{detectionData.height}</div>
            <div className="item-bar">
              <div className="bar-fill" style={{ width: '85%' }}></div>
            </div>
          </div>

          <div className="detection-item">
            <div className="item-label">Skin Tone</div>
            <div className="item-value">{detectionData.skinTone}</div>
            <div className="color-indicator">
              <div className="color-swatch" style={{ backgroundColor: '#c9a876' }}></div>
            </div>
          </div>

          <div className="detection-item">
            <div className="item-label">Body Type</div>
            <div className="item-value">{detectionData.bodyType}</div>
            <div className="item-bar">
              <div className="bar-fill" style={{ width: '78%' }}></div>
            </div>
          </div>

          <div className="detection-item">
            <div className="item-label">Fit Preference</div>
            <div className="item-value">{detectionData.fitPreference}</div>
            <div className="badge-tag">{detectionData.fitPreference}</div>
          </div>
        </div>

        <div className="panel-footer">
          <div className="status-dot"></div>
          <span className="status-text">Analyzing...</span>
        </div>
      </div>

      {/* Right Panel - Camera Controls */}
      <div className="control-panel right-panel">
        <div className="panel-header">
          <h3 className="panel-title">Camera Control</h3>
        </div>

        <div className="control-section">
          <div className="instruction-text">
            Stand 3-5 feet away from the mirror for accurate body analysis
          </div>

          <button
            className={`capture-button ${isCapturing ? 'capturing' : ''}`}
            onClick={handleCapturePhoto}
            disabled={isCapturing || isAnalyzing}
            aria-label="Capture photo"
          >
            <div className="button-core">
              <div className="button-icon">📸</div>
              <span className="button-text">
                {isCapturing ? 'Capturing...' : 'Capture Photo'}
              </span>
            </div>
            <div className="button-glow"></div>
          </button>

          <div className="control-info">
            <div className="info-item">
              <span className="info-label">Resolution:</span>
              <span className="info-value">4K</span>
            </div>
            <div className="info-item">
              <span className="info-label">FPS:</span>
              <span className="info-value">60</span>
            </div>
            <div className="info-item">
              <span className="info-label">Latency:</span>
              <span className="info-value">&lt;100ms</span>
            </div>
          </div>
        </div>

        <div className="panel-footer">
          <div className="recording-indicator">
            <div className="recording-dot"></div>
            <span>Live</span>
          </div>
        </div>
      </div>

      {/* Corner indicators */}
      <div className="corner-indicator top-left">
        <div className="corner-marker"></div>
        <div className="corner-marker"></div>
      </div>
      <div className="corner-indicator top-right">
        <div className="corner-marker"></div>
        <div className="corner-marker"></div>
      </div>
      <div className="corner-indicator bottom-left">
        <div className="corner-marker"></div>
        <div className="corner-marker"></div>
      </div>
      <div className="corner-indicator bottom-right">
        <div className="corner-marker"></div>
        <div className="corner-marker"></div>
      </div>

      {/* Status bar at top */}
      <div className="status-bar">
        <div className="status-left">
          <div className="status-badge">AI MIRROR v4.2</div>
        </div>
        <div className="status-center">
          <div className="time-display" id="mirror-time">
            {new Date().toLocaleTimeString()}
          </div>
        </div>
        <div className="status-right">
          <div className="signal-indicator">
            <div className="signal-bar"></div>
            <div className="signal-bar"></div>
            <div className="signal-bar"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MirrorCameraScreen;
