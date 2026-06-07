import styles from "./ImpactModal.module.css";
import { impactData } from "../../data/impactData";

function ImpactModal({ type, onClose }) {



    const selected = impactData[type];

    if (!selected) return null;

    return (
        <div
            className={styles.overlay}
            onClick={onClose}
        >
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className={styles.closeButton}
                    onClick={onClose}
                >
                    ×
                </button>

                <h2>{selected.title}</h2>

                <div className={styles.content}>
                    {selected.items.map((item, index) => (
                        <div
                            key={index}
                            className={styles.item}
                        >
                            <h3>{item.title}</h3>

                            {item.status && (
                                <p>
                                    <strong>Status:</strong>{" "}
                                    {item.status}
                                </p>
                            )}
                            {item.description && (
                                <p>{item.description}</p>
                            )}
                            {item.patentNumber && (
                                <p>
                                    <strong>Patent No:</strong> {item.patentNumber}
                                </p>
                            )}

                            {item.link &&
                                item.link !== "#" && (
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Open Proof →
                                    </a>
                                )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ImpactModal;