import React from 'react';
import styles from './WarningModal.module.css';

const WarningIcon = () => (
    <svg className={styles.warningIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
    </svg>
);

function WarningModal({ onConfirm }) {
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <WarningIcon />
                <h2>Warning</h2>
                <p>Explorer Mode may reveal hidden system layers. Continue at your own risk.</p>
                <button onClick={onConfirm} className={styles.confirmButton}>
                    Continue
                </button>
            </div>
        </div>
    );
}

export default WarningModal;
