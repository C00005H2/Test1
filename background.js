const baseUrl = "https://accounts.blockerx.net";
let newAuthToken = "";
async function notificationEventsTracking(e, t) {
    await fetch("https://dev.blockerx.net/api/logs/dashboard/chrome/events", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            uid: "anonymous",
            type: e,
            value: t
        })
    })
}

function getAllTabsFromBrowser() {
    return new Promise(e => {
        chrome.tabs.query({
            lastFocusedWindow: !0,
            active: !0
        }, t => {
            e(t)
        })
    })
}

function getDayStats(e) {
    return new Promise((t, a) => {
        chrome.storage.local.get("weekBrowseInfo").then(a => {
            const o = a.weekBrowseInfo || {};
            t(o[e] || {})
        }).catch(a)
    })
}

function getWeekBrowseInfo() {
    return new Promise((e, t) => {
        chrome.storage.local.get("weekBrowseInfo").then(t => e(t.weekBrowseInfo || {})).catch(t)
    })
}

function getTodayStart() {
    const e = (new Date).getTime();
    return e - e % 864e5
}
async function saveDayStats(e, t) {
    const a = await getWeekBrowseInfo();
    a[e] = t;
    const o = getTodayStart() - 25056e5;
    for (const e of Object.keys(a)) Number(e) < o && delete a[e];
    await chrome.storage.local.set({
        weekBrowseInfo: a
    })
}

function getActiveDomain(e) {
    return e?.length && e[0].url && !e[0].url.includes("chrome://") && !e[0].url.includes("chrome-extension://") ? extractDomain(e[0].url) : null
}
async function checkAllTabs() {
    const e = getTodayStart(),
        t = await chrome.storage.local.get("today");
    if (t.today !== e) {
        if (t.today) {
            const e = await getDayStats(t.today);
            for (const t in e) "active" === e[t].status && (e[t].status = "inactive", e[t].totalTime += (new Date).getTime() - e[t].lastOpenTime);
            await saveDayStats(t.today, e)
        }
        await chrome.storage.local.set({
            today: e
        });
        const a = {},
            o = getActiveDomain(await getAllTabsFromBrowser());
        o && (a[o] = {
            status: "active",
            totalTime: 0,
            lastOpenTime: (new Date).getTime()
        }), await saveDayStats(e, a)
    } else {
        const t = getActiveDomain(await getAllTabsFromBrowser()),
            a = await getDayStats(e);
        let o = !1;
        for (const e in a) e === t ? (o = !0, "inactive" === a[e].status && (a[e].status = "active", a[e].lastOpenTime = (new Date).getTime())) : "active" === a[e].status && (a[e].status = "inactive", a[e].totalTime += (new Date).getTime() - a[e].lastOpenTime);
        !o && t && (a[t] = {
            status: "active",
            totalTime: 0,
            lastOpenTime: (new Date).getTime()
        }), await saveDayStats(e, a)
    }
}
async function closeAllActiveTabsStats() {
    const e = getTodayStart();
    if ((await chrome.storage.local.get("today")).today !== e) await chrome.storage.local.set({
        today: e
    }), await saveDayStats(e, {});
    else {
        const t = await getDayStats(e);
        for (const e in t) "active" === t[e].status && (t[e].status = "inactive", t[e].totalTime += (new Date).getTime() - t[e].lastOpenTime);
        await saveDayStats(e, t)
    }
}

function newInstallSetup() {
    return new Promise(e => {
        const t = (new Date).getTime();
        chrome.storage.local.set({
            today: t - t % 864e5
        }), chrome.storage.local.set({
            newInstall: !0
        }), chrome.storage.local.set({
            userInfo: {
                uid: null,
                installTime: t,
                lastActive: t,
                partner: {
                    status: "not_present"
                }
            }
        }), chrome.storage.local.set({
            lastFeedbackTime: null
        }), chrome.storage.local.set({
            premiumInfo: {
                premiumStatus: "inactive",
                category: {
                    social: {
                        switch: !1,
                        status: "inactive"
                    },
                    gaming: {
                        switch: !1,
                        status: "inactive"
                    },
                    gambling: {
                        switch: !1,
                        status: "inactive"
                    },
                    dating: {
                        switch: !1,
                        status: "inactive"
                    }
                }
            }
        }), chrome.storage.local.set({
            switchStatus: {
                adult: !1,
                dailyReport: !1,
                safeSearch: !0,
                incognito: !0,
                blockImage: !1,
                autoSync: !1,
                uninstallNotification: !1,
                customUrl: !1,
                customMsg: !1,
                blocklistSwitch: !0,
                whitelistSwitch: !1,
                sentenceSwitch: !0,
                showNotification: !0,
                instantApproval: !0,
                emergencyAccess: !1,
                penaltySwitchStatus: !1
            }
        }), chrome.storage.local.set({
            feedback: {
                required: !1,
                npsRated: !1
            }
        }), chrome.storage.local.set({
            blockList: {
                keywords: [],
                websites: []
            }
        }), chrome.storage.local.set({
            whiteList: {
                keywords: [],
                websites: []
            }
        }), chrome.storage.local.set({
            customData: {
                url: null,
                message: null
            }
        }), chrome.storage.local.set({
            activeBrowseInfo: {}
        }), chrome.storage.local.set({
            weekBrowseInfo: {}
        }), chrome.storage.local.set({
            dailyBrowseInfo: {}
        }), chrome.storage.local.set({
            customData: {
                url: null,
                message: null
            }
        }), chrome.storage.local.set({
            upsellPopupShown: !1
        }), chrome.storage.local.set({
            isSingleLimitUser: !0,
            isStrictTrialUser: !0
        }), chrome.storage.local.set({
            mandatorySignup: !0
        }), chrome.storage.local.set({
            tempUid: null
        }), chrome.storage.local.set({
            subscriptionIntent: {}
        }), e({
            status: !0
        })
    })
}
async function getOnboardingTarget() {
    try {
        const e = await fetch(`${baseUrl}/api/v1/chrem/exp-gamman-may26-r1a9l`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }),
            t = await e.json(),
            a = t?.data?.experiments || {},
            o = Intl.DateTimeFormat().resolvedOptions().timeZone,
            r = ["onboarding_v2", "onboarding_v3_loom"];
        for (const e of r) {
            const t = a[e];
            if (!t || !t.enabled) continue;
            if (t.timezones?.length > 0 && !t.timezones.includes(o)) continue;
            const r = t.variants.reduce((e, t) => e + t.weight, 0);
            let i = Math.random() * r;
            for (const e of t.variants)
                if (i -= e.weight, i <= 0) return e.id;
            return "old"
        }
        return "old"
    } catch (e) {
        return console.log("Onboarding experiment fetch failed, using old: ", e), "old"
    }
}
async function newInstallStartup() {
    const e = await newInstallSetup();
    if (!e?.status) return;
    const t = await getOnboardingTarget();
    await chrome.storage.local.set({
        onboardingVariant: t
    });
    let a = "";
    switch (t) {
        case "new_onboarding":
            a = "/Onboarding2/onboarding2.html";
            break;
        case "new_loom_onboarding":
            a = "/Onboarding3/onboarding.html";
            break;
        default:
            a = "Onboarding/onboarding.html"
    }
    chrome.tabs.create({
        url: chrome.runtime.getURL(a)
    })
}

function getCurrentUserData() {
    return new Promise((e, t) => {
        chrome.storage.local.get(["userInfo", "premiumInfo", "switchStatus"]).then(t => {
            let a = !1,
                o = !1,
                r = !1,
                i = {};
            try {
                "userInfo" in t && void 0 !== t.userInfo && "lastActive" in t.userInfo && void 0 !== t.userInfo.lastActive && (new Date).getTime() - t.userInfo.lastActive < 2592e5 && (i = t.userInfo, a = !0), "premiumInfo" in t && void 0 !== t.premiumInfo && "premiumStatus" in t.premiumInfo && void 0 !== t.premiumInfo.premiumStatus && "active" === t.premiumInfo.premiumStatus && (o = !0), "switchStatus" in t && void 0 !== t.switchStatus && "adult" in t.switchStatus && void 0 !== t.switchStatus.adult && t.switchStatus.adult && (r = !0), e({
                    userActive: a,
                    premiumState: o,
                    adultSwitchState: r,
                    userInfo: i
                })
            } catch {
                e({
                    userActive: a,
                    premiumState: o,
                    adultSwitchState: r
                })
            }
        }).catch(e => {
            t(e)
        })
    })
}
async function createCustomNotification() {
    const e = await getCurrentUserData();
    if (!e?.userInfo?.uid || !e?.userInfo?.newAuthToken) return;
    const t = await fetch(`${baseUrl}/api/v2/feb-26/notify-lambda-jan26-b7v5e`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${e?.userInfo?.newAuthToken}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            }
        }),
        a = await t.json();
    if (a && 200 === a.status && a.data.status && e) {
        const t = e.adultSwitchState,
            o = e.userActive,
            r = e.premiumState;
        let i = "";
        i = o && r && t ? "active_premium_blocking_user" : o && r && !t ? "active_premium_non_blocking_user" : o && !r && t ? "active_non_premium_blocking_user" : !o || r || t ? !o && r && t ? "inactive_premium_blocking_user" : o || !r || t ? o || r || !t ? "inactive_non_premium_non_blocking_user" : "inactive_non_premium_blocking_user" : "inactive_premium_non_blocking_user" : "active_non_premium_non_blocking_user";
        const c = a.data.notification_cases[i];
        c?.status && (notificationEventsTracking("Notification_Trigger", `custom_${i}`), 1 === c.flag ? chrome.notifications.create(i, {
            type: "basic",
            iconUrl: "../assets/icon48.png",
            title: c.title,
            message: c.title
        }) : (2 === c.flag || 3 === c.flag) && chrome.notifications.create(i, {
            type: "basic",
            iconUrl: "../assets/icon48.png",
            title: c.title,
            message: c.message,
            buttons: c.buttons
        }))
    }
}

function extractDomain(e) {
    const t = /:\/\/(www\.)?(.+?)\//;
    try {
        return e.match(t)[2]
    } catch {
        return "empty"
    }
}

function setupRelapseDailyAlarm() {
    let e = !0;
    chrome.storage.local.get("switchStatus", t => {
        if (e = t.switchStatus.showNotification, e) {
            const e = new Date,
                t = new Date(e.getFullYear(), e.getMonth(), e.getDate(), 19, 0, 0);
            e.getHours() >= 19 && t.setDate(t.getDate() + 1);
            const a = {
                when: t.getTime(),
                periodInMinutes: 1440
            };
            chrome.alarms.create("relapseNotification", a);
            const o = new Date(e.getFullYear(), e.getMonth(), e.getDate(), 18, 0, 0);
            e.getHours() >= 18 && o.setDate(o.getDate() + 1);
            const r = {
                when: o.getTime(),
                periodInMinutes: 1440
            };
            chrome.alarms.create("promotionAlarm", r)
        }
    })
}
async function generateNewAuthToken(e) {
    try {
        const t = await fetch(`${baseUrl}/api/v2/feb-26/bricken-alpha-jan26-x7k9p`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    uid: e
                })
            }),
            a = await t.json();
        return 200 === a.status ? {
            status: !0,
            data: a.data
        } : {
            status: !1
        }
    } catch (e) {
        return console.log("Error fetching auth token : ", e), {
            status: !1
        }
    }
}
async function authenticatedFetch(e, t, a) {
    const o = await fetch(e, t);
    if (403 === o.status) {
        const o = await generateNewAuthToken(a);
        if (o.status) {
            const a = o.data.token,
                r = await chrome.storage.local.get("userInfo");
            return await chrome.storage.local.set({
                userInfo: {
                    ...r.userInfo,
                    newAuthToken: a
                }
            }), newAuthToken = a, t.headers.Authorization = `Bearer ${a}`, fetch(e, t)
        }
    }
    return o
}

function checkIfPushNotificationAvailable() {
    chrome.storage.local.get(["userInfo", "premiumInfo"], e => {
        const t = e.userInfo.uid,
            a = e.premiumInfo.premiumStatus,
            o = e.userInfo.newAuthToken;
        let r = "windows",
            i = "";
        if (-1 !== navigator.userAgent.indexOf("Win") ? r = "windows" : i = "non_windows", t) {
            const e = {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${o}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                body: JSON.stringify({
                    uid: t
                })
            };
            authenticatedFetch(`${baseUrl}/api/v2/chrem/athena-zeta-feb26-j3q9t`, e, t).then(e => e.json()).then(e => {
                if (console.log({
                        data: e
                    }), e.sendNotification && (e.data.onlyPremiumUser && "active" === a || e.data.onlyNonPremiumUser && "inactive" !== a || !e.data.onlyPremiumUser && !e.data.onlyNonPremiumUser)) {
                    const t = {
                        type: "basic",
                        iconUrl: "../assets/icon48.png",
                        title: e.data.title,
                        message: e.data.description,
                        priority: 2
                    };
                    let a = "",
                        o = "dashboard",
                        i = "",
                        c = "";
                    try {
                        e.data.mainClick?.length && (o = e.data.mainClick)
                    } catch (e) {
                        console.log("Error")
                    }
                    switch (e.data.notifyType) {
                        case "one_button":
                            t.buttons = [{
                                title: e.data.button1.title
                            }], i = e.data.button1.redirect;
                            break;
                        case "two_button":
                            t.buttons = [{
                                title: e.data.button1.title
                            }, {
                                title: e.data.button2.title
                            }], i = e.data.button1.redirect, c = e.data.button2.redirect
                    }
                    e.data.targetOs && void 0 !== e.data.targetOs ? e.data.targetOs === r && (a = `${e.data._id}_${o}_${i}_${c}`, chrome.notifications.create(a, t).then(e => {
                        console.log({
                            RES: e
                        })
                    }).catch(e => {
                        console.log({
                            err: e
                        })
                    })) : (a = `${e.data._id}_${o}_${i}_${c}`, chrome.notifications.create(a, t).then(e => {
                        console.log({
                            RES: e
                        })
                    }).catch(e => {
                        console.log({
                            err: e
                        })
                    }))
                }
            }).catch(e => {
                console.log("Error", e)
            })
        }
    })
}
async function checkIsPinnedAndNotify() {
    try {
        const e = await chrome.action.getUserSettings();
        e.isOnToolbar || (notificationEventsTracking("Notification_Trigger", "Pin Extension"), chrome.notifications.create("pinExtensionNotification", {
            type: "list",
            iconUrl: "../assets/icon48.png",
            title: "Pin BlockerX Extension",
            message: "For easy access, follow these steps:",
            items: [{
                title: "Step 1",
                message: "Click the puzzle icon (Extensions) in the top-right corner."
            }, {
                title: "Step 2",
                message: "Find BlockerX in the list."
            }, {
                title: "Step 3",
                message: "Click the pin icon next to BlockerX."
            }],
            priority: 2
        }))
    } catch (e) {
        console.log("Failed to check if extension is pinned:", e)
    }
}

function checkPremiumStatusAndNotify() {
    chrome.storage.local.get("premiumInfo", e => {
        let t = !1;
        "premiumInfo" in e && e.premiumInfo && "premiumStatus" in e.premiumInfo && "active" === e.premiumInfo.premiumStatus && (t = !0), t || (notificationEventsTracking("Notification_Trigger", "Offer ends in 1min"), chrome.notifications.create("discountedTimerNotification", {
            type: "basic",
            iconUrl: "../assets/icon48.png",
            title: "Hurry Up! Your Discount offer will end in 1 min",
            message: "Get your BlockerX Premium Now! Unlock unlimited blocking and access to amazing features.",
            buttons: [{
                title: "Get BlockerX Premium"
            }],
            priority: 2
        }))
    })
}
chrome.runtime.onInstalled.addListener(function(e) {
    "install" === e.reason ? (chrome.runtime.setUninstallURL("https://accounts.blockerx.net/chrome-uninstall?uid=anonymous"), newInstallStartup(), setupRelapseDailyAlarm(), chrome.alarms.create("openDashboard", {
        delayInMinutes: 2
    }), chrome.alarms.create("checkPremiumStatus", {
        delayInMinutes: 4
    }), chrome.alarms.create("checkPinnedStatus", {
        delayInMinutes: 10
    }), chrome.alarms.create("recurringCheckPinnedStatus", {
        periodInMinutes: 2880
    }), chrome.alarms.create("pushNotification", {
        periodInMinutes: 240
    })) : "update" === e.reason && (chrome.runtime.setUninstallURL("https://accounts.blockerx.net/chrome-uninstall?uid=anonymous"), setupRelapseDailyAlarm(), chrome.alarms.create("recurringCheckPinnedStatus", {
        periodInMinutes: 2880
    }), chrome.alarms.create("pushNotification", {
        periodInMinutes: 240
    }))
}), chrome.tabs.onActivated.addListener(e => {
    checkAllTabs()
}), chrome.tabs.onUpdated.addListener((e, t) => {
    "status" in t && "complete" === t.status && checkAllTabs()
}), chrome.tabs.onRemoved.addListener(e => {
    checkAllTabs()
}), chrome.windows.onRemoved.addListener(e => {
    checkAllTabs()
}), chrome.windows.onFocusChanged.addListener(e => {
    -1 === e ? closeAllActiveTabsStats() : checkAllTabs()
}), chrome.idle.onStateChanged.addListener(e => {
    "locked" === e ? closeAllActiveTabsStats() : "active" === e && checkAllTabs()
}), chrome.runtime.onMessage.addListener(e => {
    if (e && "show_notification" === e.type) {
        const t = e.blocklistItem;
        notificationEventsTracking("Notification_Trigger", "Item in Blocklist"), chrome.notifications.create("notificationId", {
            type: "basic",
            iconUrl: "../assets/icon48.png",
            title: "The Website/Keyword is Present in your BlockList",
            message: `Dear User, The website contains ${t} which is present in your block list. Kindly avoid visiting this site.`
        }, function(e) {
            chrome.notifications.onClicked.addListener(function(t) {
                t === e && (chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist")
                }), chrome.notifications.clear(e))
            })
        })
    }
}), chrome.alarms.onAlarm.addListener(e => {
    let t = !0;
    chrome.storage.local.get("switchStatus", a => {
        t = a.switchStatus.showNotification, t && ("relapseNotification" === e.name ? (notificationEventsTracking("Notification_Trigger", "Daily Streak"), chrome.notifications.create("relapseNotification", {
            type: "basic",
            iconUrl: "../assets/icon48.png",
            title: "Daily Streak Update: Stay on Track!",
            message: "Have you stayed on track today? Update your Relapse Status, if you've had any Relapses since yesterday",
            buttons: [{
                title: "I Relapsed"
            }, {
                title: "Close"
            }]
        })) : "promotionAlarm" === e.name ? createCustomNotification() : "openDashboard" === e.name ? (notificationEventsTracking("Notification_Trigger", "Welcome"), chrome.notifications.create("installNotification", {
            type: "basic",
            iconUrl: "../assets/icon48.png",
            title: "Welcome to BlockerX!",
            message: "Unlock amazing features and customize your settings",
            buttons: [{
                title: "Open Dashboard"
            }],
            priority: 2
        })) : "checkPremiumStatus" === e.name ? checkPremiumStatusAndNotify() : "checkPinnedStatus" === e.name || "recurringCheckPinnedStatus" === e.name ? checkIsPinnedAndNotify() : "pushNotification" === e.name && checkIfPushNotificationAvailable())
    })
}), chrome.notifications.onButtonClicked.addListener((e, t) => {
    if (notificationEventsTracking("Notification_Button_Click", `${e}_${t}`), "installNotification" === e) 0 === t && (chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }), chrome.notifications.clear(e));
    else if ("discountedTimerNotification" === e) 0 === t && (chrome.tabs.create({
        url: chrome.runtime.getURL("/ReducedPremium/reducedpremium.html")
    }), chrome.notifications.clear(e));
    else if ("relapseNotification" === e) 0 === t ? chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=stats")
    }) : 1 === t && chrome.notifications.clear("relapseNotification");
    else if ("active_premium_blocking_user" === e || "active_premium_non_blocking_user" === e || "inactive_premium_blocking_user" === e || "inactive_premium_non_blocking_user" === e) 0 === t ? chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }) : 1 === t && chrome.notifications.clear(e);
    else if ("active_non_premium_blocking_user" === e || "active_non_premium_non_blocking_user" === e || "inactive_non_premium_blocking_user" === e || "inactive_non_premium_non_blocking_user" === e) 0 === t ? chrome.tabs.create({
        url: chrome.runtime.getURL("/ReducedPremium/reducedpremium.html")
    }) : 1 === t && chrome.notifications.clear(e);
    else if ("notificationId" !== e && e.split("_").length > 2) {
        if (0 === t) {
            switch (e.split("_")[2]) {
                case "dashboard":
                default:
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
                    }), chrome.notifications.clear(e);
                    break;
                case "community":
                    chrome.notifications.clear(e), window.open("https://community.blockerx.net/", "_self");
                    break;
                case "premium":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/ReducedPremium/reducedpremium.html")
                    }), chrome.notifications.clear(e);
                    break;
                case "strict":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=strict")
                    }), chrome.notifications.clear(e);
                    break;
                case "blocklistWebsite":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist&subTab=website")
                    }), chrome.notifications.clear(e);
                    break;
                case "blocklistKeyword":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist&subTab=keyword")
                    }), chrome.notifications.clear(e);
                    break;
                case "whitelistWebsite":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=whitelist&subTab=website")
                    }), chrome.notifications.clear(e);
                    break;
                case "whitelistKeyword":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=whitelist&subTab=keyword")
                    }), chrome.notifications.clear(e);
                    break;
                case "categories":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=category")
                    }), chrome.notifications.clear(e);
                    break;
                case "resourcesEbook":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=ebook")
                    }), chrome.notifications.clear(e);
                    break;
                case "resourcesCourse":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=course")
                    }), chrome.notifications.clear(e);
                    break;
                case "resourcesArticle":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=article")
                    }), chrome.notifications.clear(e);
                    break;
                case "stats":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=stats")
                    }), chrome.notifications.clear(e);
                    break;
                case "products":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=ourProducts")
                    }), chrome.notifications.clear(e);
                    break;
                case "clear":
                    chrome.notifications.clear(e);
                    break;
                case "dotNetWebsite":
                    chrome.tabs.create({
                        url: "https://blockerx.net/"
                    }), chrome.notifications.clear(e);
                    break;
                case "accountsWebsite":
                    chrome.tabs.create({
                        url: "https://accounts.blockerx.net/"
                    }), chrome.notifications.clear(e);
                    break;
                case "dotNetWebsiteDownload":
                    chrome.tabs.create({
                        url: "https://blockerx.net/download/"
                    }), chrome.notifications.clear(e);
                    break;
                case "sevenStepsGuide":
                    chrome.tabs.create({
                        url: "https://www.youtube.com/watch?v=xWV4LoXD8zQ"
                    }), chrome.notifications.clear(e);
                    break;
                case "blockerXAppStore":
                    chrome.tabs.create({
                        url: "https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086"
                    }), chrome.notifications.clear(e);
                    break;
                case "windowsAppDownload":
                    chrome.tabs.create({
                        url: "https://github.com/Atmana-Incorporation/blockerx-extension-service-build/releases/download/1.2.4/BlockerX-Service-App-Setup-1.2.4.exe"
                    }), chrome.notifications.clear(e)
            }
        } else if (1 === t) {
            switch (e.split("_")[3]) {
                case "dashboard":
                default:
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
                    }), chrome.notifications.clear(e);
                    break;
                case "community":
                    chrome.notifications.clear(e), window.open("https://community.blockerx.net/", "_self");
                    break;
                case "premium":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/ReducedPremium/reducedpremium.html")
                    }), chrome.notifications.clear(e);
                    break;
                case "strict":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=strict")
                    }), chrome.notifications.clear(e);
                    break;
                case "blocklistWebsite":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist&subTab=website")
                    }), chrome.notifications.clear(e);
                    break;
                case "blocklistKeyword":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist&subTab=keyword")
                    }), chrome.notifications.clear(e);
                    break;
                case "whitelistWebsite":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=whitelist&subTab=website")
                    }), chrome.notifications.clear(e);
                    break;
                case "whitelistKeyword":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=whitelist&subTab=keyword")
                    }), chrome.notifications.clear(e);
                    break;
                case "categories":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=category")
                    }), chrome.notifications.clear(e);
                    break;
                case "resourcesEbook":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=ebook")
                    }), chrome.notifications.clear(e);
                    break;
                case "resourcesCourse":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=course")
                    }), chrome.notifications.clear(e);
                    break;
                case "resourcesArticle":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=article")
                    }), chrome.notifications.clear(e);
                    break;
                case "stats":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=stats")
                    }), chrome.notifications.clear(e);
                    break;
                case "products":
                    chrome.tabs.create({
                        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=ourProducts")
                    }), chrome.notifications.clear(e);
                    break;
                case "clear":
                    chrome.notifications.clear(e);
                    break;
                case "dotNetWebsite":
                    chrome.tabs.create({
                        url: "https://blockerx.net/"
                    }), chrome.notifications.clear(e);
                    break;
                case "accountsWebsite":
                    chrome.tabs.create({
                        url: "https://accounts.blockerx.net/"
                    }), chrome.notifications.clear(e);
                    break;
                case "dotNetWebsiteDownload":
                    chrome.tabs.create({
                        url: "https://blockerx.net/download/"
                    }), chrome.notifications.clear(e);
                    break;
                case "sevenStepsGuide":
                    chrome.tabs.create({
                        url: "https://www.youtube.com/watch?v=xWV4LoXD8zQ"
                    }), chrome.notifications.clear(e);
                    break;
                case "blockerXAppStore":
                    chrome.tabs.create({
                        url: "https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086"
                    }), chrome.notifications.clear(e);
                    break;
                case "windowsAppDownload":
                    chrome.tabs.create({
                        url: "https://github.com/Atmana-Incorporation/blockerx-extension-service-build/releases/download/1.2.4/BlockerX-Service-App-Setup-1.2.4.exe"
                    }), chrome.notifications.clear(e)
            }
        }
    } else 0 === t ? chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }) : 1 === t && chrome.notifications.clear(e)
}), chrome.notifications.onClicked.addListener(e => {
    if (notificationEventsTracking("Notification_Click", e), "installNotification" === e) chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }), chrome.notifications.clear(e);
    else if ("discountedTimerNotification" === e) chrome.tabs.create({
        url: chrome.runtime.getURL("/ReducedPremium/reducedpremium.html")
    }), chrome.notifications.clear(e);
    else if (e.split("_").length > 2) {
        switch (e.split("_")[1]) {
            case "dashboard":
            default:
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html")
                }), chrome.notifications.clear(e);
                break;
            case "community":
                chrome.notifications.clear(e), window.open("https://community.blockerx.net/", "_self");
                break;
            case "premium":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/ReducedPremium/reducedpremium.html")
                }), chrome.notifications.clear(e);
                break;
            case "strict":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=strict")
                }), chrome.notifications.clear(e);
                break;
            case "blocklistWebsite":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist&subTab=website")
                }), chrome.notifications.clear(e);
                break;
            case "blocklistKeyword":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist&subTab=keyword")
                }), chrome.notifications.clear(e);
                break;
            case "whitelistWebsite":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=whitelist&subTab=website")
                }), chrome.notifications.clear(e);
                break;
            case "whitelistKeyword":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=whitelist&subTab=keyword")
                }), chrome.notifications.clear(e);
                break;
            case "categories":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=category")
                }), chrome.notifications.clear(e);
                break;
            case "resourcesEbook":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=ebook")
                }), chrome.notifications.clear(e);
                break;
            case "resourcesCourse":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=course")
                }), chrome.notifications.clear(e);
                break;
            case "resourcesArticle":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=resources&subTab=article")
                }), chrome.notifications.clear(e);
                break;
            case "stats":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=stats")
                }), chrome.notifications.clear(e);
                break;
            case "products":
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=ourProducts")
                }), chrome.notifications.clear(e);
                break;
            case "clear":
                chrome.notifications.clear(e);
                break;
            case "dotNetWebsite":
                chrome.tabs.create({
                    url: "https://blockerx.net/"
                }), chrome.notifications.clear(e);
                break;
            case "accountsWebsite":
                chrome.tabs.create({
                    url: "https://accounts.blockerx.net/"
                }), chrome.notifications.clear(e);
                break;
            case "dotNetWebsiteDownload":
                chrome.tabs.create({
                    url: "https://blockerx.net/download/"
                }), chrome.notifications.clear(e);
                break;
            case "sevenStepsGuide":
                chrome.tabs.create({
                    url: "https://www.youtube.com/watch?v=xWV4LoXD8zQ"
                }), chrome.notifications.clear(e);
                break;
            case "blockerXAppStore":
                chrome.tabs.create({
                    url: "https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086"
                }), chrome.notifications.clear(e);
                break;
            case "windowsAppDownload":
                chrome.tabs.create({
                    url: "https://github.com/Atmana-Incorporation/blockerx-extension-service-build/releases/download/1.2.4/BlockerX-Service-App-Setup-1.2.4.exe"
                }), chrome.notifications.clear(e)
        }
    } else chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }), chrome.notifications.clear(e)
}), chrome.notifications.onClosed.addListener((e, t) => {
    notificationEventsTracking("Notification_Close", `${e}_${t?"user_closed":"programmatic"}`)
}), chrome.notifications.onShowSettings.addListener(() => {
    notificationEventsTracking("Notification_Settings_Show", "show"), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })
});
