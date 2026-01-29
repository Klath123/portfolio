// src/hooks/useVisitorTracking.js - FIXED VERSION
import { useEffect, useState, useRef } from 'react';
import { UAParser } from 'ua-parser-js';
import { addDoc, serverTimestamp } from 'firebase/firestore';
import { 
  visitorsCollection, 
  trackUniqueVisitor,
  uniqueVisitorsCollection 
} from '@/firebase/analytics';

export const useVisitorTracking = () => {
  const [isTracking, setIsTracking] = useState(false);
  const visibilityTimeoutRef = useRef(null);

  const getVisitorData = () => {
    const parser = new UAParser(navigator.userAgent);
    const result = parser.getResult();
    
    return {
      timestamp: serverTimestamp(),
      userAgent: navigator.userAgent,
      browser: result.browser.name || 'Unknown',
      browserVersion: result.browser.version || 'Unknown',
      os: result.os.name || 'Unknown',
      osVersion: result.os.version || 'Unknown',
      device: result.device.model || 'Desktop',
      deviceType: result.device.type || 'desktop',
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      referrer: document.referrer || 'Direct',
      url: window.location.href,
      path: window.location.pathname,
      hostname: window.location.hostname,
      isCookieEnabled: navigator.cookieEnabled,
      platform: navigator.platform,
      online: navigator.onLine,
      doNotTrack: navigator.doNotTrack || 'unspecified',
      visitorId: 'visitor_' + Math.random().toString(36).substring(2) + Date.now().toString(36),
      sessionId: 'session_' + Date.now().toString(36)
    };
  };

  const trackVisit = async (isReturning = false) => {
    try {
      setIsTracking(true);
      
      // Check if we should track this visit
      const lastVisit = localStorage.getItem('lastTrackedVisit');
      const lastVisitTime = lastVisit ? parseInt(lastVisit) : 0;
      const currentTime = Date.now();
      
      // Only track once per hour per device OR if it's a return visit after 5+ minutes
      const timeSinceLastVisit = currentTime - lastVisitTime;
      const oneHour = 3600000;
      const fiveMinutes = 300000;
      
      const shouldTrack = !lastVisit || 
                         timeSinceLastVisit > oneHour || 
                         (isReturning && timeSinceLastVisit > fiveMinutes);
      
      if (shouldTrack) {
        const visitorData = getVisitorData();
        
        // Always track in regular visitors collection
        await addDoc(visitorsCollection, visitorData);
        
        // Only track in unique visitors collection if it's not a returning visit too soon
        if (!lastVisit || timeSinceLastVisit > oneHour) {
          const isUnique = await trackUniqueVisitor(visitorData);
          console.log('Unique visitor tracked:', isUnique);
        }
        
        localStorage.setItem('lastTrackedVisit', currentTime.toString());
        console.log('Visit tracked successfully', isReturning ? '(Returning)' : '(Initial)');
      } else {
        console.log('Visit not tracked - too recent');
      }
    } catch (error) {
      console.error('Error tracking visit:', error);
    } finally {
      setIsTracking(false);
    }
  };

  // Track initial visit and page visibility changes
  useEffect(() => {
    // Track initial visit
    trackVisit(false);
    
    let isReturning = false;
    let lastHiddenTime = null;
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        // User left the tab
        lastHiddenTime = Date.now();
        isReturning = true;
        
        // Clear any existing timeout
        if (visibilityTimeoutRef.current) {
          clearTimeout(visibilityTimeoutRef.current);
        }
      } else if (document.visibilityState === 'visible' && isReturning) {
        // User returned to tab after being away
        const timeAway = lastHiddenTime ? Date.now() - lastHiddenTime : 0;
        
        // Only track if they were away for more than 30 seconds
        if (timeAway > 30000) {
          // Wait 5 seconds after return to ensure they're staying
          visibilityTimeoutRef.current = setTimeout(() => {
            trackVisit(true);
            isReturning = false;
            lastHiddenTime = null;
          }, 5000);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Cleanup
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (visibilityTimeoutRef.current) {
        clearTimeout(visibilityTimeoutRef.current);
      }
    };
  }, []);

  return { trackVisit, isTracking };
};