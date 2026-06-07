import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import styles from './Window.module.css';

function Window({ title, children, onClose }) {
  const nodeRef = useRef(null);

  return (
    <Draggable handle={`.${styles.titleBar}`} nodeRef={nodeRef}>
      <div ref={nodeRef} className={styles.window}>
        <div className={styles.titleBar}>
          <span className={styles.title}>{title}</span>
          <button onClick={onClose} className={styles.closeButton}>X</button>
        </div>
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </Draggable>
  );
}

export default Window;

