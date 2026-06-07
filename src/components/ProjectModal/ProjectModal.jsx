import styles from "./ProjectModal.module.css";

function ProjectModal({ project, onClose }) {
    if (!project) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className={styles.closeButton}
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2>{project.title}</h2>

                <div className={styles.actionButtons}>
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.actionButton}
                        >
                            GitHub
                        </a>
                    )}

                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.actionButton}
                        >
                            Live Demo
                        </a>
                    )}
                </div>

                <section className={styles.section}>
                    <h3>Overview</h3>
                    <p>{project.caseStudy.overview}</p>
                </section>

                <section className={styles.section}>
                    <h3>Problem</h3>
                    <p>{project.caseStudy.problem}</p>
                </section>

                <section className={styles.section}>
                    <h3>Solution</h3>
                    <p>{project.caseStudy.solution}</p>
                </section>

                <section className={styles.section}>
                    <h3>Architecture</h3>

                    <div className={styles.architectureFlow}>
                        {project.caseStudy.architecture.map((item, index) => (
                            <div key={item}>
                                <div className={styles.architectureNode}>
                                    {item}
                                </div>

                                {index <
                                    project.caseStudy.architecture.length - 1 && (
                                    <div className={styles.architectureArrow}>
                                        ↓
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h3>Engineering Challenges</h3>
                    <ul>
                        {project.caseStudy.challenges.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                <section className={styles.section}>
                    <h3>Key Learnings</h3>
                    <ul>
                        {project.caseStudy.learnings.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                <section className={styles.section}>
                    <h3>Future Scope</h3>
                    <ul>
                        {project.caseStudy.futureScope.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
}

export default ProjectModal;