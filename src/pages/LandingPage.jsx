import React from 'react';
import styles from './LandingPage.module.css';
import { LinkedInIcon, GithubIcon, TwitterIcon, InstaIcon } from '../components/Icons/SocialIcons';

function LandingPage({ onChoice }) {
    return (
        <div className={styles.landingPage}>
            <header className={styles.hero}>
                <h1 className={styles.name}>Om Karkele</h1>
                <p className={styles.subtitle}>
                    <span className={styles.typing}>Building software, intelligent systems, and research-driven solutions.</span>
                </p>
                <div className={styles.socialLinks}>
                    <a href="https://www.linkedin.com/in/om-karkele-a1757b242/" target="_blank" rel="noopener noreferrer"><LinkedInIcon /></a>
                    <a href="https://github.com/Omkarkele2006" target="_blank" rel="noopener noreferrer"><GithubIcon /></a>
                    <a href="https://x.com/karkele_om" target="_blank" rel="noopener noreferrer"><TwitterIcon /></a>
                    <a href="https://www.instagram.com/omavkarkele/" target="_blank" rel="noopener noreferrer"><InstaIcon /></a>
                </div>
            </header>

            <div className={styles.choiceContainer}>
                <p className={styles.journeyText}>Pick your journey:</p>
                <div className={styles.buttonContainer}>
                    <button className={`${styles.btn} ${styles.liteBtn}`} onClick={() => onChoice('lite')}>
                        Lite Mode
                    </button>
                    <button className={`${styles.btn} ${styles.explorerBtn}`} onClick={() => onChoice('explorer')}>
                        Explorer Mode
                    </button>
                </div>
            </div>
        </div>
    );
}

export default LandingPage;
