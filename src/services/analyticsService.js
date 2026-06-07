// src/services/analyticsService.js

import { supabase } from "../supabaseClient";

import {
    getVisitorId,
    getSessionId
} from "../utils/visitorId";

export async function trackVisit(mode = "landing") {
    try {
        const visitorId = getVisitorId();
        const sessionId = getSessionId();

        await supabase
            .from("visitor_logs")
            .insert([
                {
                    visitor_id: visitorId,
                    session_id: sessionId,
                    mode_entered: mode,
                    browser: navigator.userAgent,
                    referrer: document.referrer || "direct"
                }
            ]);
    } catch (error) {
        console.error(
            "Visit tracking failed:",
            error
        );
    }
}

export async function trackProjectView(projectId) {
    try {
        const visitorId = getVisitorId();
        const sessionId = getSessionId();

        await supabase
            .from("project_views")
            .insert([
                {
                    visitor_id: visitorId,
                    session_id: sessionId,
                    project_id: projectId
                }
            ]);
    } catch (error) {
        console.error(
            "Project tracking failed:",
            error
        );
    }
}

export async function trackResumeDownload() {
    try {
        const visitorId = getVisitorId();
        const sessionId = getSessionId();

        await supabase
            .from("resume_downloads")
            .insert([
                {
                    visitor_id: visitorId,
                    session_id: sessionId
                }
            ]);
    } catch (error) {
        console.error(
            "Resume tracking failed:",
            error
        );
    }
}
export async function trackSocialClick(platform) {
    return trackEvent(
        "SOCIAL_CLICK",
        platform
    );
}
export async function trackEvent(
    eventType,
    eventValue
) {
    try {
        const visitorId = getVisitorId();
        const sessionId = getSessionId();

        await supabase
            .from("event_logs")
            .insert([
                {
                    visitor_id: visitorId,
                    session_id: sessionId,
                    event_type: eventType,
                    event_value: eventValue
                }
            ]);
    } catch (error) {
        console.error(
            "Event tracking failed:",
            error
        );
    }
}