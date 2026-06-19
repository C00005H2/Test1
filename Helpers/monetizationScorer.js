function cap(e, n = 100) {
    return Math.min(Math.round(e), n)
}

function scoreBrowserEnvironment(e = {}) {
    let n = 0;
    return (e.screenWidth || 0) * (e.screenHeight || 0) >= 2073600 && (n += 20), (e.deviceMemory || 0) >= 8 && (n += 25), (e.hardwareConcurrency || 0) >= 8 && (n += 20), e.isLatestChrome && (n += 15), e.isDesktop && (n += 20), cap(n)
}

function scoreRegion(e = {}, n = []) {
    return e.timezone && !n.includes(e.timezone) ? 70 : 35
}

function scoreEngagement(e = {}) {
    let n = 0;
    return e.completedOnboarding && (n += 15), e.pinnedExtension && (n += 15), e.addedFirstBlock && (n += 15), e.addedThreePlusBlocks && (n += 20), e.categoryBlockingEnabled && (n += 15), e.scheduleOrStrictEnabled && (n += 15), e.openedThreePlusTimes && (n += 10), e.returnedWithin24h && (n += 20), cap(n)
}

function scoreFeatureDepth(e = {}) {
    return e.usesMultipleAdvanced ? 100 : e.usesScheduleOrCustom ? 85 : e.enabledAdvancedBlocking ? 70 : e.addedMultipleWebsites ? 55 : e.addedOneWebsite ? 35 : 10
}

function scoreSubscriptionIntent(e = {}) {
    return e.purchased ? 100 : e.reachedCheckout ? 85 : e.paymentFailedOrAbandoned ? 75 : e.selectedAnnual ? 70 : e.clickedUpgrade ? 45 : e.viewedPremiumScreen ? 20 : 0
}

function computeChromeScore(e, n = []) {
    const t = scoreBrowserEnvironment(e.environment),
        r = scoreRegion(e.region, n),
        o = scoreEngagement(e.engagement),
        c = scoreFeatureDepth(e.featureDepth),
        i = scoreSubscriptionIntent(e.subscriptionIntent),
        s = Math.round(.2 * t + .15 * r + .35 * o + .15 * c + .15 * i);
    let u = "C";
    s >= 70 ? u = "A" : s >= 40 && (u = "B");
    const d = [e.environment, e.engagement, e.featureDepth, e.subscriptionIntent].filter(e => e && Object.keys(e).length > 0).length;
    return {
        platform: "chrome_extension",
        monetizationScore: s,
        monetizationTier: u,
        scoreConfidence: d >= 4 ? "high" : d >= 2 ? "medium" : "low",
        scoreVersion: "chrome_v1",
        browserEnvironmentScore: t,
        regionScore: r,
        engagementScore: o,
        featureDepthScore: c,
        subscriptionIntentScore: i
    }
}
