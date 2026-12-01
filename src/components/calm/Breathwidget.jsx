import { useState, useEffect } from "react";
import { Clock, RefreshCw } from "lucide-react";
import "./CalmPulse.css";

const PHASES = [
    { label: "Inhale", duration: 4 },
    { label: "Hold", duration: 4 },
    { label: "Exhale", duration: 4 },
    { label: "Hold", duration: 4},
];

const TOTAL_SESSION_SECONDS = 300;
const CIRCLE_CIRCUMFERENCE = 264;

function Breathwidget({ isPlaying }) {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [secondsInPhase, setSecondsInPhase] =useState(0);
    const [remainingSession, setRemainingSession] = useState(TOTAL_SESSION_SECONDS);

    useEffect(() => {
        if (!isPlaying) return;

        const timer = setInterval(() => {
            setRemainingSession ((prev) => (prev > 0 ? prev - 1 : 0));

            setSecondsInPhase((prevSec) => {
                const currentPhaseDuration = PHASES[phaseIndex].duration;
                if (prevSec + 1 >= currentPhaseDuration) {
                    setPhaseIndex((prevIdx) => (prevIdx + 1) % PHASES.length);
                    return 0;
                }
                return prevSec + 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isPlaying, phaseIndex]);

const currentPhase = PHASES[phaseIndex];
const timeLeftInPhase = currentPhase.duration - secondsInPhase;

const progressRatio = (secondsInPhase + 1) / currentPhase.duration;
const strokeDashoffset =
    currentPhase.label === "Exhale"
    ? CIRCLE_CIRCUMFERENCE * progressRatio
    : CIRCLE_CIRCUMFERENCE * (1 - progressRatio);

const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
};
    return (
        <div className="breathing-container">
            <div className="circle-wrapper">
                <svg className="progress-ring" viewBox="0 0 100 100">
                    <circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="ring-background"
                        strokeWidth="3"
                        fill="transparent"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="ring-progress"
                        strokeWidth="3"
                        strokeDasharray={CIRCLE_CIRCUMFERENCE}
                        strokeDashoffset={isPlaying ? strokeDashoffset : CIRCLE_CIRCUMFERENCE}
                        strokeLinecap="round"
                        fill="transparent"
                        style={{ transition: "stroke-dashoffset 1s linear"}}
                    />
                </svg>

                <div className="circle-content">
                    <span className="state-label">
                        {isPlaying ? currentPhase.label : "Ready"}
                    </span>
                    <span className="time-display">
                        {isPlaying ? `${timeLeftInPhase}s` : "--"}
                    </span>
                    <div className="remaining-time">
                        <Clock size={12} />
                        <span>{formatTime(remainingSession)} remaining</span>
                    </div>
                </div>
            </div>

            <div className="haptic-info">
                <RefreshCw size={14} className={isPlaying ? "spin-icon" : ""} />
                <span>Haptic pacing synced to vagus pulse</span>
            </div>
        </div>
    );
}

export default Breathwidget;