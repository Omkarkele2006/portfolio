import React, { useEffect, useState } from 'react';
import styles from './LiteMode.module.css';
import { LinkedInIcon, GithubIcon, TwitterIcon, InstaIcon } from '../components/Icons/SocialIcons';
import EngineeringLog from '../components/EngineeringLog/EngineeringLog';
import { projects } from "../data/projects";
import ProjectModal from "../components/ProjectModal/ProjectModal";
import ImpactModal from "../components/ImpactModel/ImpactModal";
import {
    trackProjectView,
    trackEvent,
    trackSocialClick
} from "../services/analyticsService";

function LiteMode() {
    // SPA Routing State
    const [currentView, setCurrentView] = useState('portfolio');
    const [selectedProject, setSelectedProject] = useState(null);
    const [impactModal, setImpactModal] = useState(null);
    // Scroll to top on view change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentView]);

    // Intersection Observer for scroll animations
    useEffect(() => {
        if (currentView !== 'portfolio') return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(styles.visible);
                }
            });
        }, { threshold: 0.1 });

        const elementsToAnimate = document.querySelectorAll(`.${styles.section}, .${styles.timelineItem}, .${styles.projectCard}, .${styles.skillOrb}`);
        elementsToAnimate.forEach((el) => observer.observe(el));

        return () => elementsToAnimate.forEach((el) => observer.unobserve(el));
    }, [currentView]);

    // --- LOG VIEW ---
    if (currentView === 'log') {
        return <EngineeringLog onBack={() => setCurrentView('portfolio')} />;
    }

    // --- PORTFOLIO VIEW ---
    return (
        <div className={styles.simpleMode}>
            <header className={styles.hero}>
                <h1 className={styles.name}>Om Karkele</h1>
                <p className={styles.subtitle}>
                    <span className={styles.typing}>Building software, intelligent systems, and research-driven solutions.</span>
                </p>
                <div className={styles.socialLinks}>
                    <a
                        href="https://www.linkedin.com/in/om-karkele-a1757b242/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                            trackSocialClick("linkedin")
                        }
                    >
                        <LinkedInIcon />
                    </a>
                    <a
                        href="https://github.com/Omkarkele2006"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                            trackSocialClick("github")
                        }
                    >
                        <GithubIcon />
                    </a>
                    <a
                        href="https://x.com/karkele_om"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                            trackSocialClick("twitter")
                        }
                    >
                        <TwitterIcon />
                    </a>
                    <a
                        href="https://www.instagram.com/omavkarkele/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                            trackSocialClick("instagram")
                        }
                    >
                        <InstaIcon />
                    </a>
                </div>

                {/* Button to open the Engineering Log */}
                <button
                    onClick={() => setCurrentView('log')}
                    className={styles.viewLogBtn}
                >
                    View Engineering Log →
                </button>

                <div className={styles.scrollIndicator}>
                    <span></span>
                </div>
            </header>

            <main className={styles.mainContent}>
                <section id="impact" className={styles.section}>
                    <h2>Impact</h2>

                    <div className={styles.impactGrid}>

                        <div
                            className={styles.impactCard}
                            onClick={() => setImpactModal("projects")}
                        >
                            <h3>6+</h3>
                            <p>Projects Built</p>
                        </div>

                        <div
                            className={styles.impactCard}
                            onClick={() => setImpactModal("research")}
                        >
                            <h3>2</h3>
                            <p>Research Papers</p>
                        </div>

                        <div
                            className={styles.impactCard}
                            onClick={() => setImpactModal("patents")}
                        >
                            <h3>7</h3>
                            <p>Patents</p>
                        </div>

                        <div
                            className={styles.impactCard}
                            onClick={() => setImpactModal("technologies")}
                        >
                            <h3>15+</h3>
                            <p>Technologies Used</p>
                        </div>

                    </div>
                </section>
                <section id="about" className={styles.section}>
                    <h2>About Me</h2>
                    <p>I'm Om from Latur, a second-year Computer Engineering student at VIT Pune who loves building full-stack web apps, designing databases, and exploring emerging technologies. I enjoy experimenting with ideas and turning them into real products. Driven by curiosity and a passion for impact.</p>
                </section>
                <section id="education" className={`${styles.section} ${styles.educationSection}`}>
                    <h2>Education</h2>
                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineContent}>
                                <h3>B.Tech in Computer Engineering</h3>
                                <p>Vishwakarma Institute of Technology, Pune</p>
                                <time>2024 - 2028</time>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineContent}>
                                <h3>HSC</h3>
                                <p>Rajarshi Shahu Junior Science College, Latur</p>
                                <time>2022 - 2024</time>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineContent}>
                                <h3>SSC</h3>
                                <p>Shri Deshikendra High School, Latur</p>
                                <time>2021 - 2022</time>
                            </div>
                        </div>
                    </div>
                </section>
                <section id="research" className={styles.section}>
                    <h2>Research & Innovation</h2>

                    <div className={styles.projectGrid}>

                        <div className={styles.projectCard}>
                            <h3>SciSleuth</h3>
                            <p>
                                AI Misconception Detective that identifies conceptual errors,
                                visualizes broken knowledge paths, and generates learning repairs.
                            </p>
                        </div>

                        <div className={styles.projectCard}>
                            <h3>ANUJNA</h3>
                            <p>
                                Consent-first AI research platform focused on ethical data
                                collection and participant transparency.
                            </p>
                        </div>

                        <div className={styles.projectCard}>
                            <h3>NIYAM-AI</h3>
                            <p>
                                Governance-oriented AI framework exploring accountability,
                                compliance, and responsible AI deployment.
                            </p>
                        </div>

                        <div className={styles.projectCard}>
                            <h3>Research & Patent Work</h3>
                            <p>
                                Research publications and intellectual property initiatives
                                focused on AI, education, and engineering systems.
                            </p>
                        </div>

                    </div>
                </section>
                <section id="achievements" className={styles.section}>
                    <h2>Achievements & Recognition</h2>

                    <div className={styles.achievementGrid}>

                        <div className={styles.achievementCard}>
                            <h3>7</h3>
                            <h4>Patent Applications</h4>
                            <p>
                                Filed across AI, education technology, governance systems,
                                and engineering innovation domains.
                            </p>
                        </div>

                        <div className={styles.achievementCard}>
                            <h3>2</h3>
                            <h4>Published Indian Patents</h4>
                            <p>
                                Successfully published through the Indian patent process,
                                demonstrating innovation and intellectual property creation.
                            </p>
                        </div>

                        <div className={styles.achievementCard}>
                            <h3>2</h3>
                            <h4>Research Papers</h4>
                            <p>
                                Research contributions in AI, fuzzy logic, education,
                                intelligent systems, and emerging technologies.
                            </p>
                        </div>

                        <div className={styles.achievementCard}>
                            <h3>6+</h3>
                            <h4>Engineering Projects</h4>
                            <p>
                                Full-stack, AI-powered, IoT, database, and research-driven
                                projects built throughout the engineering journey.
                            </p>
                        </div>

                    </div>
                </section>


                <section id="skills" className={styles.section}>
                    <h2>Engineering Domains</h2>

                    <div className={styles.domainGrid}>

                        <div className={styles.domainCard}>
                            <h3>Full-Stack Development</h3>
                            <p>
                                Building modern web applications using React,
                                Next.js, databases, APIs, and cloud deployment.
                            </p>
                        </div>

                        <div className={styles.domainCard}>
                            <h3>AI & Intelligent Systems</h3>
                            <p>
                                Developing AI-powered systems, educational tools,
                                and intelligent workflows using modern AI models.
                            </p>
                        </div>

                        <div className={styles.domainCard}>
                            <h3>Database Systems</h3>
                            <p>
                                Designing relational and NoSQL databases with
                                focus on scalability, integrity, and performance.
                            </p>
                        </div>

                        <div className={styles.domainCard}>
                            <h3>Research & Innovation</h3>
                            <p>
                                Exploring novel ideas through research papers,
                                patents, and experimental engineering projects.
                            </p>
                        </div>

                    </div>
                </section>

                <section id="certifications" className={styles.section}>
                    <h2>Certifications</h2>
                    <div className={styles.certGrid}>

    <a
        href="/Certificates/GenAI.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.certCard}
    >
        Google Cloud Generative AI Virtual Internship
    </a>

    <a
        href="/Certificates/udemy.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.certCard}
    >
        The Complete Full-Stack Web Development Bootcamp
    </a>
                        <a
        href="/Certificates/meta.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.certCard}
    >
        Meta Version Control
    </a>
    <a
        href="/Certificates/FLY.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.certCard}
    >
        FLY-Scholar Leadership Program (USA)
    </a>
</div>
                </section>

                <section id="projects" className={styles.section}>
                    <h2>Featured Projects</h2>

                    <div className={styles.projectGrid}>
                        {projects.map((project) => (
                            <div key={project.id} className={styles.projectCard}>
                                <h3>{project.title}</h3>

                                <p>{project.shortDescription}</p>

                                <p>
                                    <strong>Status:</strong> {project.status}
                                </p>

                                <div className={styles.techStack}>
                                    {project.techStack.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                <button
                                    className={styles.caseStudyBtn}
                                    onClick={() => {

                                        trackProjectView(project.id);

                                        trackEvent(
                                            "PROJECT_OPEN",
                                            project.id
                                        );

                                        setSelectedProject(project);
                                    }}
                                >
                                    View Case Study
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="contact" className={styles.section}>
                    <h2>Get In Touch</h2>
                    <p>I'm always open to discussing new projects, creative ideas, or opportunities. Feel free to reach out!</p>
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=omavkarkele@gmail.com"
                        className={styles.contactButton}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                            trackEvent(
                                "CONTACT_CLICK",
                                "email"
                            )
                        }
                    >                    Say Hello</a>
                </section>
            </main>
            {impactModal && (
                <ImpactModal
                    type={impactModal}
                    onClose={() => setImpactModal(null)}
                />
            )}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </div>
    );
}

export default LiteMode;