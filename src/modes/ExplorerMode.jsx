import React, { useState, useEffect, useRef } from "react";
import "../App.css";

import Terminal from "../components/Terminal/Terminal";
import ExplorerIntro from "../components/ExplorerIntro/ExplorerIntro";
import WarningModal from "../components/WarningModal/WarningModal";

import styles from "./ExplorerMode.module.css";

function ExplorerMode({ onExit }) {
    const [warningAccepted, setWarningAccepted] = useState(false);
    const [introFinished, setIntroFinished] = useState(false);
    const [showExitModal, setShowExitModal] = useState(false);

    const suppressNextExitModal = useRef(false);

    // Request fullscreen once the intro finishes
    // (intro's "onFinished" click is the user gesture that satisfies browser policy)
    useEffect(() => {
        if (!introFinished) return;

        const requestFS = async () => {
            try {
                await document.documentElement.requestFullscreen();
            } catch (err) {
                // User denied or browser blocked — continue silently
            }
        };

        requestFS();
    }, [introFinished]);

    // Listen for fullscreen exit (ESC key or browser chrome button)
    useEffect(() => {
        const handleFullscreenChange = () => {
            if (suppressNextExitModal.current) {
                suppressNextExitModal.current = false;
                return;
            }

            if (!document.fullscreenElement) {
                setShowExitModal(true);
            }
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);

        return () => {
            document.removeEventListener("fullscreenchange", handleFullscreenChange);
        };
    }, []);

    // Re-enter fullscreen and dismiss modal
    const continueExplorer = async () => {
        try {
            await document.documentElement.requestFullscreen();
            setShowExitModal(false);
        } catch (err) {
            console.error("Could not re-enter fullscreen:", err);
        }
    };

    // Exit fullscreen cleanly, then switch mode
    const switchToLite = async () => {
        suppressNextExitModal.current = true;
        setShowExitModal(false);

        if (document.fullscreenElement) {
            try {
                await document.exitFullscreen();
            } catch (err) {
                // ignore — we're leaving anyway
            }
        }

        onExit?.();
    };

    // Phase 1: Warning gate
    if (!warningAccepted) {
        return (
            <WarningModal
                onConfirm={() => setWarningAccepted(true)}
            />
        );
    }

    // Phase 2 & 3: Intro → Terminal
    return (
        <div className={styles.explorerWrapper}>
            {/* Phase 2: BIOS/Hacking intro sequence */}
            {!introFinished && (
                <ExplorerIntro
                    onFinished={() => setIntroFinished(true)}
                />
            )}

            {/* Phase 3: Live terminal */}
            {introFinished && (
                <div className={styles.terminalWrapper}>
                    <Terminal onExit={switchToLite} />
                </div>
            )}

            {/* Fullscreen-exit modal — sits above everything */}
            {showExitModal && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <h2>Leave Explorer Mode?</h2>

                        <p>
                            Explorer Mode is designed as a fullscreen experience.
                        </p>

                        <p>
                            Leaving fullscreen will switch you to Lite Mode.
                        </p>

                        <p className={styles.tip}>
                            Tip: Use the <strong>exit</strong> command inside
                            the terminal for a clean exit.
                        </p>

                        <div className={styles.actions}>
                            <button onClick={continueExplorer}>
                                Continue Explorer
                            </button>

                            <button onClick={switchToLite}>
                                Switch to Lite Mode
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ExplorerMode;