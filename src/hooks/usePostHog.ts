import { useEffect } from 'react';
import { usePostHog as usePH } from 'posthog-js/react';
import { UserState } from '../types';

export const usePostHog = () => {
    const posthog = usePH();

    const identifyUser = (userState: UserState) => {
        if (!posthog) return;

        // Identify user with Firebase UID
        // Set stable properties once
        posthog.identify(userState.uid, {
            condition: userState.conditionGroup,
            ai_familiarity: userState.aiFamiliarity,
            article_id: userState.articleId,
            session_start: new Date().toISOString()
        });
    };

    const trackEvent = (eventName: string, properties?: Record<string, any>) => {
        if (!posthog) return;
        posthog.capture(eventName, properties);
    };

    const resetUser = () => {
        if (!posthog) return;
        posthog.reset();
    };

    const startTracking = () => {
        if (!posthog) return;
        posthog.opt_in_capturing();
        posthog.startSessionRecording();
    };

    const stopTracking = () => {
        if (!posthog) return;
        posthog.stopSessionRecording();
        posthog.opt_out_capturing();
    };

    return {
        posthog,
        identifyUser,
        trackEvent,
        resetUser,
        startTracking,
        stopTracking
    };
};