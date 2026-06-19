let eventQueue = [],
    currentUid = null;
chrome.storage.local.get(["unsentEvents", "currentUid"], e => {
    eventQueue = e.unsentEvents || [], currentUid = e.currentUid || null
});
export function addEventTracking(e, n, t, r) {
    const u = {
        name: e,
        property: n,
        value: t,
        time: Date.now()
    };
    r !== currentUid && (eventQueue.length > 0 && currentUid && sendTrackingEvents(eventQueue, currentUid), eventQueue = [], currentUid = r || "anonymous"), "successful_signup" === u.value ? sendTrackingEvents([u], currentUid) : (eventQueue.push(u), saveEventsToStorage(), eventQueue.length >= 5 && (sendTrackingEvents(eventQueue, currentUid), eventQueue = [], saveEventsToStorage()))
}
export function saveEventsToStorage() {
    chrome.storage.local.set({
        unsentEvents: eventQueue,
        currentUid: currentUid
    })
}
export async function sendTrackingEvents(e, n) {
    if (!e || 0 === e.length) return;
    const t = {
        uid: n,
        events: e
    };
    try {
        (await fetch("https://events.blockerx.net/api/analysis/chrome-events", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify(t)
        })).ok
    } catch (e) {
        console.log("Error sending events:", e)
    }
}
