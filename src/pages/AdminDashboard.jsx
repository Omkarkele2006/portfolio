import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
// localhost:5173/?admin=omavkarkele@gmail.com
function AdminDashboard() {
    const [stats, setStats] = useState({
        visitors: 0,
        sessions: 0,
        resumes: 0,
        explorerVisits: 0,
        liteVisits: 0,
        projectViews: 0,
        socialClicks: 0,
        loading: true
    });

    useEffect(() => {
        loadStats();
    }, []);

    async function loadStats() {
        try {
            // VISITORS
            const { data: visitorsData } = await supabase
                .from("visitor_logs")
                .select(
                    "visitor_id, session_id, mode_entered"
                );

            const uniqueVisitors = new Set(
                visitorsData?.map(
                    row => row.visitor_id
                )
            ).size;

            const uniqueSessions = new Set(
                visitorsData?.map(
                    row => row.session_id
                )
            ).size;

            const explorerVisits =
                visitorsData?.filter(
                    row =>
                        row.mode_entered ===
                        "explorer"
                ).length || 0;

            const liteVisits =
                visitorsData?.filter(
                    row =>
                        row.mode_entered ===
                        "lite"
                ).length || 0;

            // RESUME DOWNLOADS
            const {
                count: resumeCount
            } = await supabase
                .from("resume_downloads")
                .select("*", {
                    count: "exact",
                    head: true
                });

            // PROJECT VIEWS
            const {
                count: projectViewCount
            } = await supabase
                .from("project_views")
                .select("*", {
                    count: "exact",
                    head: true
                });

            // EVENTS
            const { data: events } =
                await supabase
                    .from("event_logs")
                    .select("event_type");

            const socialClicks =
                events?.filter(
                    event =>
                        event.event_type ===
                        "SOCIAL_CLICK"
                ).length || 0;

            setStats({
                visitors: uniqueVisitors,
                sessions: uniqueSessions,
                resumes: resumeCount || 0,
                explorerVisits,
                liteVisits,
                projectViews:
                    projectViewCount || 0,
                socialClicks,
                loading: false
            });
        } catch (error) {
            console.error(error);

            setStats(prev => ({
                ...prev,
                loading: false
            }));
        }
    }

    if (stats.loading) {
        return (
            <div
                style={{
                    background: "#121212",
                    color: "#fff",
                    minHeight: "100vh",
                    padding: "40px"
                }}
            >
                Loading Analytics...
            </div>
        );
    }

    const cards = [
        {
            title: "Visitors",
            value: stats.visitors
        },
        {
            title: "Sessions",
            value: stats.sessions
        },
        {
            title: "Resume Downloads",
            value: stats.resumes
        },
        {
            title: "Project Views",
            value: stats.projectViews
        },
        {
            title: "Social Clicks",
            value: stats.socialClicks
        },
        {
            title: "Explorer Visits",
            value: stats.explorerVisits
        },
        {
            title: "Lite Visits",
            value: stats.liteVisits
        }
    ];

    return (
        <div
            style={{
                background: "#0d1117",
                color: "#ffffff",
                minHeight: "100vh",
                padding: "40px",
                fontFamily:
                    "Inter, Poppins, sans-serif"
            }}
        >
            <h1
                style={{
                    marginBottom: "10px"
                }}
            >
                Portfolio Analytics Dashboard
            </h1>

            <p
                style={{
                    color: "#8b949e",
                    marginBottom: "40px"
                }}
            >
                Internal Analytics • Om Karkele
            </p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit,minmax(260px,1fr))",
                    gap: "20px"
                }}
            >
                {cards.map(card => (
                    <div
                        key={card.title}
                        style={{
                            background:
                                "#161b22",
                            border:
                                "1px solid #30363d",
                            borderRadius:
                                "16px",
                            padding: "24px"
                        }}
                    >
                        <h3
                            style={{
                                color:
                                    "#8b949e"
                            }}
                        >
                            {card.title}
                        </h3>

                        <h1
                            style={{
                                marginTop:
                                    "20px",
                                fontSize:
                                    "3rem"
                            }}
                        >
                            {card.value}
                        </h1>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminDashboard;