// src/components/Icon/Icon.jsx
import React from 'react';
import styles from './Icon.module.css';

// 1. Accept 'onClick' as a prop
function Icon({ title, onClick }) { 
  return (
    // 2. Pass it to the button
    <button className={styles.iconWrapper} onClick={onClick}> 
      <div className={styles.iconImage}>📁</div>
      <span className={styles.iconTitle}>{title}</span>
    </button>
  );
}

export default Icon;