import React, { useState } from 'react';
import '../App.css';
import Terminal from '../components/Terminal/Terminal';
import ExplorerIntro from '../components/ExplorerIntro/ExplorerIntro';
import WarningModal from '../components/WarningModal/WarningModal';
import styles from './ExplorerMode.module.css';

function ExplorerMode({ onExit }) {
  const [warningAccepted, setWarningAccepted] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  // If the user hasn't clicked 'Continue' on the warning, show the modal
  if (!warningAccepted) {
    return <WarningModal onConfirm={() => setWarningAccepted(true)} />;
  }

  return (
<div className={styles.explorerWrapper}>      {/* 1. Run the BIOS/Hacking Intro */}
      {!introFinished && <ExplorerIntro onFinished={() => setIntroFinished(true)} />}
      
      {/* 2. Once Intro finishes, show the CLI */}
      {introFinished && (
        <div className={styles.terminalWrapper}>
          <Terminal onExit={onExit} />
        </div>
      )}
    </div>
  );
}

export default ExplorerMode;