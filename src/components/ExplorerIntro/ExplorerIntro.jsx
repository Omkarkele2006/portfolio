import React, { useState, useEffect, useRef } from 'react';
import styles from './ExplorerIntro.module.css';

const audioContextRef = { current: null };

const playBuzzerSequence = () => {
    if (!audioContextRef.current) return;
    const audioCtx = audioContextRef.current;
    
    function beep(startTime) {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(600, startTime);
        gainNode.gain.setValueAtTime(0.1, startTime); // Reduced volume
        gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.15);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + 0.3);
    }
    
    const now = audioCtx.currentTime;
    beep(now);
    beep(now + 0.4);
    beep(now + 0.8);

};

const useTypingEffect = (text, speed = 35) => {
    const [displayedText, setDisplayedText] = useState('');
    useEffect(() => {
        let i = 0;
        const intervalId = setInterval(() => {
            setDisplayedText(text.substring(0, i + 1));
            i++;
            if (i >= text.length) clearInterval(intervalId);
        }, speed);
        return () => clearInterval(intervalId);
    }, [text, speed]);
    return displayedText;
};

const BinaryRain = () => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const characters = '01';
        const columns = Math.floor(canvas.width / 20);
        const drops = Array(columns).fill(1);
        function draw() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#0F0';
            ctx.font = '20px monospace';
            for (let i = 0; i < drops.length; i++) {
                const text = characters.charAt(Math.floor(Math.random() * characters.length));
                ctx.fillText(text, i * 20, drops[i] * 20);
                if (drops[i] * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        }
        const interval = setInterval(draw, 40);
        return () => clearInterval(interval);
    }, []);
    return <canvas ref={canvasRef} className={styles.binaryCanvas}></canvas>;
};


function ExplorerIntro({ onFinished }) {
    const [step, setStep] = useState(0); 
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
    }, []);

    const biosLines = [
        useTypingEffect("SYSTEM BIOS v2.1.0"), useTypingEffect("Initializing Portfolio OS..."),
        useTypingEffect("CPU: React Core @ 3.0GHz"), useTypingEffect("Checking System Integrity... [OK]"),
        useTypingEffect("Verifying Memory Modules... [OK]"), useTypingEffect("Establishing Connection..."),
        useTypingEffect("Accessing Developer Environment..."), useTypingEffect("Importing Experience Data..."),
        useTypingEffect("Boot Complete. Launching Explorer Interface..."),
    ];

    const allBiosTyped = biosLines[8].length === "Boot Complete. Launching Explorer Interface...".length;

    useEffect(() => {
        if (allBiosTyped) {
            const progressInterval = setInterval(() => { setProgress(prev => Math.min(prev + 1, 100)); }, 30);
            return () => clearInterval(progressInterval);
        }
    }, [allBiosTyped]);

    useEffect(() => {
        if (progress < 100) return;
        const timers = [
            setTimeout(() => { setStep(1); playBuzzerSequence(); }, 1000),
            setTimeout(() => setStep(2), 3000),
            setTimeout(() => setStep(3), 4000),
            setTimeout(onFinished, 8000),
        ];
        return () => timers.forEach(clearTimeout);
    }, [progress, onFinished]);

    return (
        <div className={styles.introContainer}>
            {step === 0 && (
                <div className={styles.biosScreen}>
                    {biosLines.map((line, index, arr) => {
                        const allPrevLines = [ "SYSTEM BIOS v2.1.0", "Initializing Portfolio OS...", "CPU: React Core @ 3.0GHz", "Checking System Integrity... [OK]", "Verifying Memory Modules... [OK]", "Establishing Connection...", "Accessing Developer Environment...", "Importing Experience Data...", ];
                        if (index === 0) return <p key={index}>{line}<span className={styles.blinkingCursor}>_</span></p>;
                        if (arr[index - 1].length === allPrevLines[index-1].length) return <p key={index}>{line}</p>;
                        return null;
                    })}
                    {allBiosTyped && ( <div className={styles.progressBar}> <div className={styles.progressFill} style={{ width: `${progress}%` }}></div> </div> )}
                </div>
            )}
            {step === 1 && ( <div className={styles.glitchScreen}><h1 className={styles.glitchText} data-text="SYSTEM COMPROMISED">SYSTEM COMPROMISED</h1></div> )}
            {step === 2 && ( <div className={styles.accessGrantedScreen}><h1 className={styles.accessGrantedText}>ACCESS GRANTED</h1></div> )}
            {step === 3 && <BinaryRain />}
        </div>
    );
}

export default ExplorerIntro;

