import {
    DEVELOPING_TIMEZONES as e
} from "../Helpers/timezone.js";
import {
    addEventTracking as o
} from "../Helpers/eventsTracker.js";
import {
    authenticatedAjax as t,
    baseUrl as n,
    authenticatedFetch as i
} from "../Helpers/authHelper.js";
let a = {},
    c = {},
    r = {};
const s = new URLSearchParams(window.location.search).get("reason"),
    l = new URLSearchParams(window.location.search).get("type1"),
    d = new URLSearchParams(window.location.search).get("type2"),
    p = new URLSearchParams(window.location.search).get("url");
let u = "anonymous",
    m = 5,
    h = 5,
    g = !0;
const k = Intl.DateTimeFormat().resolvedOptions().timeZone;
e.includes(k) ? ($("#developedPricing").hide(), $("#developingPricing").show()) : ($("#developingPricing").hide(), $("#developedPricing").show());
let w = null;

function _(e) {
    window.BlockerXMixpanel.track({
        distinctId: w,
        eventName: e.category,
        properties: {
            [e.props.key]: e.props.value
        }
    })
}

function b(e, t, n, i) {
    o(e, t, n, i), _({
        category: e,
        props: {
            key: t,
            value: n
        }
    })
}

function f() {
    const o = r;
    if (!o) return;
    const t = o[e.includes(k) ? "developing" : "developed"];
    if (o.developed?.annual && $("#developedAnnualPriceText").text(o.developed.annual.price), o.developing?.annual && $("#developingAnnualPriceText").text(o.developing.annual.price), t?.annual?.originalPrice) {
        const e = function(e, o) {
            const t = parseFloat(e.replace("$", "")),
                n = parseFloat(o.replace("$", ""));
            return Math.round((t - n) / t * 100)
        }(t.annual.originalPrice, t.annual.price);
        $(".offerPercent").text(`SAVE ${e}%`)
    }
}

function y() {
    return new Promise((e, o) => {
        chrome.storage.local.get(["newInstall", "userInfo", "premiumInfo", "switchStatus", "feedback", "blockList", "whiteList", "todayBrowseInfo", "customData", "tempUid", "openCount", "instantApprovalStore", "isSingleLimitUser", "isStrictTrialUser", "increaseLimitStore", "mandatorySignup", "profilePicture", "penaltyAmount", "penaltyAmountChangeInfo", "penaltySwitchChangeStartTime", "penaltyApprovalStore", "autoOffPornSwitch", "userEventStatus", "lastFeedbackTime"]).then(o => {
            e({
                data: o
            })
        }).catch(e => {
            o({})
        })
    })
}
async function v(e, o, i, a, c) {
    const r = await y(),
        s = {
            url: `${n}/api/v2/feb-26/daily-epsilon-jan26-w6n4x`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${r?.data?.userInfo?.newAuthToken??null}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: e,
                website: c,
                reason: a,
                type: o,
                category: i
            })
        };
    t(s, e).then(function() {}).catch(function() {})
}

function S() {
    g ? $("#emergencySection").show() : $("#go_back_dashboard2").show()
}

function C(e) {
    s && void 0 !== s && $(e).html(s)
}!async function() {
    await async function() {
        try {
            const e = await i("/api/v1/chrem/chprice-upsilon-apr26-y4p1h", {}, u),
                o = await e.json();
            o.data.success && o.data.data && (a = o.data.data.dashboardDevelopedPremium, c = o.data.data.dashboardDevelopingPremium, r = o.data.data.displayPricing, f())
        } catch (e) {
            console.log("Failed to fetch block window pricing:", e)
        }
    }(), _({
        category: "BlockWindow",
        props: {
            key: "open",
            value: `${s}_${l}_${d}_${p}`
        }
    });
    const e = await new Promise(e => {
        chrome.storage.local.get(["customData", "premiumInfo", "userInfo", "tempUid", "unblockAttempts", "lastResetTime", "switchStatus", "feedback", "blockWindowOpens"]).then(o => {
            let t = !1,
                n = 0;
            try {
                u = o.userInfo.uid;
                const e = Date.now(),
                    t = 864e5;
                let n = o.unblockAttempts || 0;
                e - (o.lastResetTime || 0) > t && (n = 0), h = m - n
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                t = o.feedback.npsRated
            } catch {
                t = !1
            }
            try {
                n = o.blockWindowOpens
            } catch {
                n = 0
            }
            e({
                msg: o.customData.message,
                url: o.customData.url,
                premiumStatus: o.premiumInfo.premiumStatus,
                uid: o.userInfo.uid,
                tempUid: o.tempUid,
                attemptsLeft: h,
                emergencySwitchStatus: o.switchStatus.emergencyAccess,
                npsRated: t,
                openingCount: n
            })
        }).catch(() => {
            e({
                msg: null,
                url: null,
                premiumStatus: "inactive",
                uid: null,
                tempUid: null,
                attemptsLeft: 0,
                emergencySwitchStatus: !0,
                npsRated: !1,
                openingCount: 0
            })
        })
    });
    o("BlockWindow", "open", "blockwindow_opened", u), m = e.attemptsLeft, g = e.emergencySwitchStatus, $("#accessLeft").text(`${m}`), !e.npsRated && e.openingCount && void 0 !== e.openingCount && e.openingCount % 5 == 0 && $("#nps_rating_container").show();
    let t = 2;
    t = e.openingCount && void 0 !== e.openingCount ? e.openingCount + 1 : 2, chrome.storage.local.set({
        blockWindowOpens: t
    }), e.uid ? (w = e.uid, v(w, l, d, s, p)) : (w = e.tempUid, w || (w = `uid_${(new Date).getTime().toString()}`, chrome.storage.local.set({
        tempUid: w
    })), v("anonymous", l, d, s, p));
    const n = `url('../assets/BlockWindowWallpaper/wallpaper0${(Math.floor(5*Math.random())+1).toString()}.jpg')`;
    $("#block_window_frame").css("background", n), $("#block_window_frame").css("background-size", "cover"), "active" !== e.premiumStatus && (chrome.storage.local.get("userInfo", function(e) {
        if (e.userInfo?.installTime) {
            const o = new Date(e.userInfo.installTime),
                t = new Date(o.getTime() + 3e5),
                n = new Date;
            if (t - n > 0) {
                const e = setInterval(function() {
                    const o = new Date,
                        n = Math.max(0, t - o),
                        i = Math.floor(n / 6e4),
                        a = Math.floor(n % 6e4 / 1e3);
                    $("#offer_timer").text(`${String(i).padStart(2,"0")}m : ${String(a).padStart(2,"0")}s`), n <= 0 && (clearInterval(e), $("#offer_timer").text("00m : 00s"), $("#discount_offer_timer").hide())
                }, 1e3);
                $("#discount_offer_timer").show()
            } else $("#discount_offer_timer").hide()
        }
    }), $("#getPremiumCard").show()), e.msg && ($("#blocking_message").html(e.msg), $("#hide_during_custom").hide()), p && void 0 !== p && $("#blockedUrl").html(p), "blocklist" === l && "website" === d ? ($("#case_blocklist_website").show(), $("#popup_case_blocklist_website").show(), S(), C("#reasonForBlocking1"), C("#reasonForBlocking4")) : "blocklist" === l && "keyword" === d ? ($("#case_blocklist_keyword").show(), $("#popup_case_blocklist_keyword").show(), S(), C("#reasonForBlocking2"), C("#reasonForBlocking5")) : "adultlist" === l && "website" === d ? ($("#case_adultlist_website").show(), $("#popup_case_adultlist_website").show(), $("#go_back_dashboard2").show()) : "adultlist" === l && "keyword" === d ? ($("#case_adultlist_keyword").show(), $("#popup_case_adultlist_keyword").show(), $("#go_back_dashboard2").show(), C("#reasonForBlocking3"), C("#reasonForBlocking6")) : "category_blocking" === l && "gaming" === d ? ($("#case_gaming_blocked").show(), $("#popup_case_gaming_blocked").show(), S()) : "category_blocking" === l && "gambling" === d ? ($("#case_gambling_blocked").show(), $("#popup_case_gambling_blocked").show(), S()) : "category_blocking" === l && "dating" === d ? ($("#case_dating_blocked").show(), $("#popup_case_dating_blocked").show(), S()) : "category_blocking" === l && "social" === d && ($("#case_social_blocked").show(), $("#popup_case_social_blocked").show(), S())
}(), $("#nps_rating_container").on("click", ".rating-number", function() {
    let e = $(this).attr("id").split("_")[1];
    e = parseInt(e), $("#emojis_nps").hide(), document.getElementById("thankyou").classList.remove("hidden"), document.getElementById("response").textContent = "Thank you for your response!", $("#nps_1").hide(), $("#nps_2").hide(), $("#nps_3").hide(), $("#nps_4").hide(), $("#nps_5").hide(), $("#nps_6").hide(), $("#nps_7").hide(), $("#nps_8").hide(), $("#nps_9").hide(), $("#nps_10").hide(), $(`#${$(this).attr("id")}`).show(), chrome.storage.local.set({
        feedback: {
            required: !1,
            npsRated: !0
        }
    }), async function(e, o) {
        const i = await y(),
            a = {
                url: `${n}/api/v2/chrem/nps-alpha-feb26-k4t9r`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${i?.data?.userInfo?.newAuthToken??null}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: e,
                    platform: "chrome",
                    score: o,
                    suggestion: ""
                })
            };
        t(a, e).then(e => console.log(`Success ${e}`)).catch(e => console.log("Error", e))
    }(u, e), b("NPS_Rating", "click", e, u)
}), $("#go_back_dashboard, #go_back_dashboard2").click(function() {
    b("BlockWindow", "click", "go_back_to_dashboard", u), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }), chrome.tabs.getCurrent(e => {
        chrome.tabs.remove(e.id)
    })
}), $("#rate_blockerx").click(function() {
    b("BlockWindow", "click", "rate_us", u), window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self")
}), $("#emergencyAccess").click(function() {
    b("BlockWindow", "click", "emergency_button_clicked", u);
    const e = new URL(p).hostname,
        o = Date.now();
    chrome.storage.local.get(["unblockData", "unblockAttempts", "lastResetTime"], ({
        unblockData: i = {},
        unblockAttempts: a = 0,
        lastResetTime: c = 0
    }) => {
        const r = Object.fromEntries(Object.entries(i).filter(([e, t]) => t.expires > o));
        o - c > 864e5 && (a = 0, c = o), a < 5 ? (a += 1, r[e] = {
            expires: o + 3e5,
            attempts: a
        }, chrome.storage.local.set({
            unblockData: r,
            unblockAttempts: a,
            lastResetTime: c
        }, () => {
            window.open(p, "_self")
        })) : (!async function() {
            if (!u || "anonymous" === u) return $("#emergencyCoinUnblock").hide(), $("#emergencyCoinAvailable").hide(), void $("#emergencyCoinInsufficient").hide();
            try {
                const e = await y(),
                    o = e?.data?.userInfo?.newAuthToken ?? null,
                    i = await new Promise(e => {
                        t({
                            url: `${n}/api/v2/bloke/coinshistory-alpha-feb26-k3m9x`,
                            method: "POST",
                            timeout: 0,
                            headers: {
                                "Content-Type": "application/json; charset=utf-8",
                                Authorization: `Bearer ${o}`,
                                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                            },
                            data: JSON.stringify({
                                uid: u
                            })
                        }, u).then(o => {
                            let t = o;
                            if ("string" == typeof o) try {
                                t = JSON.parse(o)
                            } catch {
                                t = {}
                            }
                            const n = t?.data || {},
                                i = Number(n.totalEarnCoin) || 0,
                                a = Number(n.totalRedeemCoin) || 0;
                            e(Math.max(0, i - a))
                        }).catch(() => e(0))
                    });
                i >= 50 ? ($("#emergencyCoinBalance").text(i), $("#emergencyCoinAvailable").show(), $("#emergencyCoinInsufficient").hide(), $("#emergencyCoinUnblock").show()) : ($("#emergencyCoinBalanceLow").text(i), $("#emergencyCoinAvailable").hide(), $("#emergencyCoinInsufficient").show(), $("#emergencyCoinUnblock").hide())
            } catch (e) {
                console.log("[emergency-coins] balance fetch failed", e), $("#emergencyCoinUnblock").hide(), $("#emergencyCoinAvailable").hide(), $("#emergencyCoinInsufficient").hide()
            }
        }(), $("#limitReached").show())
    })
}), $("#closelimitReached, #emergencyLimitClose").click(() => {
    $("#limitReached").hide(), b("BlockWindow", "click", "close_emergency_limit_exceeded_popup", u)
}), $("#closewronglyBlocked").click(() => {
    $("#wronglyBlocked").hide(), b("BlockWindow", "click", "close_wrongly_blocked_popup", u)
}), $("#download_zenze_google").click(function() {
    b("BlockWindow", "click", "download_zenze_google", u), window.open("https://play.google.com/store/apps/details?id=org.atmana.zenze", "_blank")
}), $("#download_zenze_apple").click(function() {
    b("BlockWindow", "click", "download_zenze_apple", u), window.open("https://apps.apple.com/in/app/zenze-phone-time-limit/id6447419790?platform=iphone", "_blank")
}), $("#developingAnnualPlan").click(function() {
    b("BlockWindow", "click", "get_premium_developing", u), window.open(c.annualDevelopingDashboardPlan, "_self")
}), $("#developedAnnualPlan").click(function() {
    b("BlockWindow", "click", "get_premium_developed", u), window.open(a.annualDevelopedDashboardPlan, "_self")
}), $("#go_to_blocklist").click(function() {
    b("BlockWindow", "click", "go_to_blocklist", u), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist")
    }), chrome.tabs.getCurrent(e => {
        chrome.tabs.remove(e.id)
    })
}), $("#report_this_blocking").click(function() {
    $("#wronglyBlocked").show(), b("BlockWindow", "click", "report_this_blocking_attempt", u)
}), $("#not_wrongly_blocked").click(function() {
    $("#wronglyBlocked").hide(), b("BlockWindow", "click", "report_this_blocking_deny", u)
}), $("#yes_wrongly_blocked").click(function() {
    $("#wronglyBlocked").hide(),
        function(e, o, t, n, i) {
            const a = {
                url: "https://events.blockerx.net/api/logs/chrome/blocking",
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8"
                },
                data: JSON.stringify({
                    uid: e,
                    website: o,
                    reason: t,
                    type: n,
                    category: i
                })
            };
            $.ajax(a).done(function() {}).fail(function() {})
        }(u, p, s, l, d), $("#report_this_blocking").hide(), $("#reported_blocking").show(), b("BlockWindow", "click", "report_this_blocking", u)
}), $("#customize_block_window").click(function() {
    b("BlockWindow", "click", "customize_block_window", u), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    }), chrome.tabs.getCurrent(e => {
        chrome.tabs.remove(e.id)
    })
}), $("#emergencyCoinUnblock").click(async function() {
    const e = $(this);
    if (e.prop("disabled")) return;
    e.prop("disabled", !0);
    const o = e.text();
    e.text("Processing...");
    try {
        const e = await y(),
            o = e?.data?.userInfo?.newAuthToken ?? null,
            i = 50;
        await new Promise((e, a) => {
            t({
                url: `${n}/api/v2/bloke/coinredeem-iota-feb26-f2t8n`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${o}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: u,
                    action: "emergencyAccess",
                    coins: i
                })
            }, u).then(e).catch(a)
        });
        const a = new URL(p).hostname,
            c = Date.now(),
            r = 3e5;
        chrome.storage.local.get(["unblockData"], ({
            unblockData: e = {}
        }) => {
            const o = Object.fromEntries(Object.entries(e).filter(([e, o]) => o.expires > c));
            o[a] = {
                expires: c + r,
                attempts: 0,
                viaCoins: !0
            }, chrome.storage.local.set({
                unblockData: o
            }, () => {
                b("BlockWindow", "redeem", "emergency_access_via_coins", u), window.open(p, "_self")
            })
        })
    } catch (t) {
        console.error("[emergency-coins] redeem failed", t), e.text(o), e.prop("disabled", !1), $("#emergencyCoinAvailable").hide(), $("#emergencyCoinInsufficient").show(), $("#emergencyCoinBalanceLow").text("?")
    }
});
