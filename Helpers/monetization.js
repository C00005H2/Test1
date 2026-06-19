import {
    computeChromeScore
} from "./monetizationScorer";
import {
    DEVELOPING_TIMEZONES
} from "./timezone";
import {
    authenticatedFetch
} from "./authHelper";

function collectEnvironmentSignals() {
    const e = navigator.userAgent.match(/Chrome\/(\d+)/),
        n = e ? Number(e[1]) : 0;
    return {
        screenWidth: window.screen?.width || 0,
        screenHeight: window.screen?.height || 0,
        deviceMemory: navigator.deviceMemory || null,
        hardwareConcurrency: navigator.hardwareConcurrency || null,
        isDesktop: !/Android|iPhone|iPad/i.test(navigator.userAgent),
        isLatestChrome: n >= 140
    }
}
async function getPinnedStatus() {
    try {
        if (chrome.action?.getUserSettings) {
            const e = await chrome.action.getUserSettings();
            return Boolean(e.isOnToolbar)
        }
    } catch (e) {
        console.log("err: ", e)
    }
    return !1
}

function getStorage(e) {
    return new Promise(n => {
        chrome.storage.local.get(e, e => n(e || {}))
    })
}
export async function buildMonetizationSignals(e, n = {}) {
    const t = await getStorage(["onboardingCompleted", "dashboardOpenCount", "hasReturned", "subscriptionIntent"]),
        o = t.subscriptionIntent || {},
        a = (e?.data?.blockList || []).length,
        r = e?.data?.premiumStatus;
    return {
        environment: collectEnvironmentSignals(),
        region: {
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            language: navigator.language
        },
        engagement: {
            completedOnboarding: Boolean(t.onboardingCompleted),
            pinnedExtension: await getPinnedStatus(),
            addedFirstBlock: a >= 1,
            addedThreePlusBlocks: a >= 3,
            categoryBlockingEnabled: Boolean(n.categoryOn),
            scheduledOrStrictEnabled: Boolean(n.scheduleOrStrict),
            openedThreePlusTimes: (t.dashboardOpenCount || 0) >= 3,
            returnedWithin24h: Boolean(t.hasReturned)
        },
        featureDepth: {
            addedOneWebsite: a >= 1,
            addedMultipleWebsites: a >= 2,
            enabledAdvancedBlocking: Boolean(n.categoryOn),
            usesScheduleOrCustom: Boolean(n.scheduleOrStrict),
            userMultipleAdvanced: (n.advancedCount || 0) >= 2
        },
        subscriptionIntent: {
            viewedPremiumScreen: Boolean(o.viewedPremiumScreen),
            clickedUpgrade: Boolean(o.clickedUpgrade),
            selectedAnnual: Boolean(o.selectedAnnual),
            reachedCheckout: Boolean(o.reachedCheckout),
            paymentFailedOrAbandoned: Boolean(o.paymentFailedOrAbandoned),
            purchased: "active" === r
        }
    }
}
export async function reportMonetizationScore(e, n, t) {
    try {
        const o = await buildMonetizationSignals(n, t),
            a = computeChromeScore(o, DEVELOPING_TIMEZONES);
        chrome.storage.local.set({
            monetizationScore: a
        }), await authenticatedFetch("/api/v1/chrem/mscore-<obfuscated>", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                uid: e,
                ...a
            })
        }, e)
    } catch (e) {
        console.log("monetization score report failed:", e)
    }
}
