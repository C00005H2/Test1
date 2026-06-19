let e = null,
    t = 0,
    o = 0,
    a = [],
    n = [],
    i = "inactive",
    s = null,
    r = 0,
    l = !1,
    c = !1,
    d = null,
    u = null;
const m = Intl.DateTimeFormat().resolvedOptions().timeZone;
import {
    addEventTracking as h
} from "../Helpers/eventsTracker.js";
import {
    DEVELOPING_TIMEZONES as p
} from "../Helpers/timezone.js";
import {
    authenticatedAjax as _,
    baseUrl as b,
    authenticatedFetch as w
} from "../Helpers/authHelper.js";
let k = {},
    g = {};

function y(e) {
    window.BlockerXMixpanel.track({
        distinctId: s,
        eventName: e.category,
        properties: {
            [e.props.key]: e.props.value
        }
    })
}

function f(e, t, o, a) {
    h(e, t, o, a), y({
        category: e,
        props: {
            key: t,
            value: o
        }
    })
}

function v() {
    chrome.storage.local.set({
        blockList: {
            keywords: n,
            websites: a
        }
    })
}

function P(e, t, o, a) {
    return new Promise(n => {
        const i = {
            url: "https://accounts.blockerx.net/api/v1/wordAction",
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            data: JSON.stringify({
                uid: e,
                action: "add",
                type: t,
                category: o,
                name: a
            })
        };
        $.ajax(i).done(function(e) {
            try {
                "success" === e.status ? n({
                    status: !0,
                    id: e.data.itemId
                }) : n({
                    status: !1
                })
            } catch {
                n({
                    status: !1
                })
            }
        }).fail(function() {
            n({
                status: !1
            })
        })
    })
}
async function S(e, t, o) {
    try {
        const a = await new Promise((e, t) => {
            chrome.storage.local.get(["newInstall", "userInfo", "premiumInfo", "switchStatus", "feedback", "blockList", "whiteList", "weekBrowseInfo", "today", "customData", "tempUid", "openCount", "instantApprovalStore", "isSingleLimitUser", "isStrictTrialUser", "increaseLimitStore", "mandatorySignup", "profilePicture", "penaltyAmount", "penaltyAmountChangeInfo", "penaltySwitchChangeStartTime", "penaltyApprovalStore", "autoOffPornSwitch", "userEventStatus", "lastFeedbackTime"]).then(t => {
                e({
                    data: t
                })
            }).catch(e => {
                t({})
            })
        });
        u = a?.data?.userInfo?.newAuthToken ?? null;
        const n = {
                url: `${b}/api/v2/feb-26/content-xi-jan26-h2c8r`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${u}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: e,
                    url: t,
                    completeUrl: o
                })
            },
            i = await _(n, e);
        return 200 === i.status && i
    } catch (e) {
        return console.log("Error", e), !1
    }
}
async function D(e) {
    const t = await new Promise((e, t) => {
        const o = document.getElementsByClassName("active");
        try {
            e({
                result: o[0].id[10]
            })
        } catch {
            t({
                result: null
            })
        }
    });
    t?.result && e !== t.result && ($(`#popup_tab_${t.result}`).removeClass("active"), $(`#popup_tab_${e}`).addClass("active"))
}
async function L(e) {
    const t = await new Promise((e, t) => {
        const o = document.getElementsByClassName("popup_active_content");
        try {
            e({
                result: o[0].id[6]
            })
        } catch {
            t({
                result: null
            })
        }
    });
    t?.result && e !== t.result && ($(`#popup_${t.result}`).removeClass("popup_active_content"), $(`#popup_${e}`).addClass("popup_active_content"))
}

function T(e) {
    const t = Math.floor(e / 1e3),
        o = Math.floor(t / 3600),
        a = t % 3600,
        n = Math.floor(a / 60),
        i = a % 60,
        s = Math.ceil(i);
    return `${o?`${o}hr :`:""}${n?` ${n}min : ${s}s`:` ${s}s`}`
}
$("#dashboardBtn").click(function() {
    "active" === i ? (f("Popup", "click", "gear_icon_premium", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })) : (f("Popup", "click", "gear_icon_non_premium", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=premium")
    }))
}), $("#brandBtn").click(function() {
    f("Popup", "click", "blockerx_brand_icon", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })
}), $("#dashboardBtn2").click(function() {
    f("Popup", "click", "gear_icon_2", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })
}), $("#brandBtn2").click(function() {
    f("Popup", "click", "brand_icon_2", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })
}), $("#dashboardBtn3").click(function() {
    f("Popup", "click", "gear_icon_3", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })
}), $("#brandBtn3").click(function() {
    f("Popup", "click", "brand_icon_3", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html")
    })
}), $("#domain_see_more_stats").click(function() {
    f("Popup", "click", "see_more_stats", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=stats&subTab=statsList")
    })
}), $("#viewBlocklistbtn").click(function() {
    f("Popup", "click", "view_blocklist", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist")
    })
}), $("#viewKeywordlistbtn").click(function() {
    f("Popup", "click", "view_keyword_list", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/dashboard.html?tab=blocklist")
    })
}), $("#report_adult_content").click(async function() {
    null == s && (s = "anonymous");
    const t = await S(s, e, d);
    200 === t.status && "URL added successfully" === t.data.info ? ($("#current_function_block_box").hide(), $("#new_website_report").show(), $("#successfully_request_sent").show()) : 200 === t.status && "URL request already received" === t.data.info && ($("#current_function_block_box").hide(), $("#already_reported_website").show(), $("#successfully_request_sent").show())
}), $("#block_this_website").click(async function() {
    if ("active" === i && s) {
        const o = await P(s, "block", "website", e);
        o.status ? (t += 1, a.push({
            [o.id]: e
        }), v(), $("#current_function_block_box").hide(), $("#successfully_added_item_1").show()) : alert("Something went wrong, Pls try again")
    } else if (s)
        if (3 === t) alert("Purchase Premium to get add more Websites in the Blocklist");
        else {
            const o = await P(s, "block", "website", e);
            o.status ? (t += 1, a.push({
                [o.id]: e
            }), v(), $("#current_function_block_box").hide(), $("#successfully_added_item_1").show()) : alert("Something went wrong, Pls try again")
        }
    else if (3 === t) alert("Purchase Premium to get add more Websites in the Blocklist");
    else {
        t += 1;
        const o = (new Date).getTime().toString();
        a.push({
            [o]: e
        }), v(), $("#current_function_block_box").hide(), $("#successfully_added_item_1").show()
    }
}), $("#add_keyword_submit").click(async function() {
    const e = $("#add_keyword_input").val().trim();
    if ("active" === i && s)
        if (e.length > 3) {
            const t = await P(s, "block", "keyword", e);
            t.status ? (o += 1, n.push({
                [t.id]: e
            }), $("#add_keyword_input").val(""), $("#added_keyword_alert").show(), v()) : alert("Something went wrong, Pls try again")
        } else alert("Keyword should be at least 4 characters");
    else if (s)
        if (l && o > 0) alert("Purchase Premium to get add more Keywords in the Blocklist"), $("#remaining_blocklist_keyword_num").html(0);
        else if (3 === o) alert("Purchase Premium to get add more Keywords in the Blocklist"), $("#add_keyword_input").val("");
    else if (e.length > 3) {
        const t = await P(s, "block", "keyword", e);
        t.status ? (o += 1, n.push({
            [t.id]: e
        }), $("#add_keyword_input").val(""), $("#added_keyword_alert").show(), $("#remaining_blocklist_keyword_num").html(3 - o), v()) : alert("Something went wrong, Pls try again")
    } else alert("Keyword should be at least 4 characters");
    else if (3 === o) alert("Purchase Premium to get add more Keywords in the Blocklist"), $("#add_keyword_input").val("");
    else if (e.length > 3) {
        o += 1;
        const t = (new Date).getTime().toString();
        n.push({
            [t]: e
        }), $("#add_keyword_input").val(""), $("#remaining_blocklist_keyword_num").html(3 - o), $("#added_keyword_alert").show(), v()
    } else alert("Keyword should be at least 4 characters")
}), $("#add_keyword_input").keypress(function(e) {
    "13" == (e.keyCode ? e.keyCode : e.which) && $("#add_keyword_submit").click()
}), $(document).on("click", ".add_this_domain_blocklist", async function() {
    const o = $(this).parent().parent().attr("id").substring(12);
    if ("active" === i && s) {
        const e = await P(s, "block", "website", o);
        e.status ? (t += 1, a.push({
            [e.id]: o
        }), v(), $(this).html("Added"), $(this).prop("disabled", !0)) : alert("Something went wrong, Pls try again")
    } else if (s)
        if (3 === t) alert("Purchase Premium to get add more Websites in the Blocklist");
        else {
            const n = await P(s, "block", "website", o);
            n.status ? (t += 1, a.push({
                [n.id]: e
            }), v(), $(this).html("Added"), $(this).prop("disabled", !0)) : alert("Something went wrong, Pls try again")
        }
    else if (3 === t) alert("Purchase Premium to get add more Websites in the Blocklist");
    else {
        t += 1;
        const e = (new Date).getTime().toString();
        a.push({
            [e]: o
        }), v(), $(this).html("Added"), $(this).prop("disabled", !0)
    }
}), $("#loginOption1, #loginOption2").click(function() {
    f("Popup", "click", "signup_login", s), chrome.tabs.create({
        url: chrome.runtime.getURL("/Dashboard/Dashboard.html")
    })
}), $("#get_premium_websiteTab").click(function() {
    p.includes(m) ? (f("Popup", "click", "monthlyDevelopingPlan", s), window.open(g.monthlyDevelopingDashboardPlan, "_blank")) : (f("Popup", "click", "monthlyDevelopedPlan", s), window.open(k.monthlyDevelopedDashboardPlan, "_blank"))
}), $("#get_premium_keywordTab").click(function() {
    p.includes(m) ? (f("Popup", "click", "monthlyDevelopingPlan", s), window.open(g.monthlyDevelopingDashboardPlan, "_blank")) : (f("Popup", "click", "monthlyDevelopedPlan", s), window.open(k.monthlyDevelopedDashboardPlan, "_blank"))
}), $(".popup_tab_area").on("click", ".popup_tab", function() {
    const e = $(this).attr("id")[10];
    D(e), L(e)
}), async function() {
    f("Popup", "open", "popup_window", s), await async function() {
        try {
            const e = await w("/api/v1/chrem/chprice-upsilon-apr26-y4p1h", {}, s),
                t = await e.json();
            t.data.success && t.data.data && (k = t.data.data.dashboardDevelopedPremium, g = t.data.data.dashboardDevelopingPremium)
        } catch (e) {
            console.log("Failed to fetch popup pricing:", e)
        }
    }(), $("#page_loader").show();
    const u = await new Promise(e => {
        chrome.tabs.query({
            active: !0
        }, t => {
            e(t[0])
        })
    });
    let m = "../assets/web.png";
    try {
        m = u.favIconUrl, null != m && "" !== m || (m = "../assets/web.png")
    } catch (e) {
        console.log("Error :", e)
    }
    let h = u.url;
    d = h, h = function(e) {
        const t = /:\/\/(www\.)?(.+?)\//;
        try {
            return e.match(t)[2]
        } catch {
            return "empty"
        }
    }(h), e = h, !("url" in u) || u.url.includes("chrome://") || u.url.includes("chrome-extension://") || "newtab" === h ? ($("#current_domain_cannot_block_box").show(), $("#popup_tab_area").show()) : ($("#current_domain_block_box").show(), $("#current_function_block_box").show(), $("#popup_tab_area").show(), $("#current_domain_favicon").attr("src", m), $("#current_domain_heading").html(h));
    const p = await new Promise((e, t) => {
        chrome.storage.local.get(["premiumInfo", "blockList", "userInfo", "isSingleLimitUser", "mandatorySignup"]).then(t => {
            s = t.userInfo.uid, e({
                premiumStatus: t.premiumInfo.premiumStatus,
                keywords: t.blockList.keywords,
                websites: t.blockList.websites,
                installTime: t.userInfo.installTime,
                singleLimitUser: t.isSingleLimitUser,
                mandatorySignup: t.mandatorySignup
            })
        }).catch(e => {
            t(e)
        })
    });
    try {
        i = p.premiumStatus, a = p.websites, n = p.keywords, t = a.length, o = n.length, r = p.installTime, l = p.singleLimitUser, c = p.mandatorySignup, "active" !== i && (!s && c && ($("#block_this_website, #report_adult_content, #viewBlocklistbtn, #add_keyword_submit").prop("disabled", !0).addClass("disabled-button"), $("#blocklistKeywordNum").hide(), $("#blockWebsiteNum").hide(), $("#loginOption1, #loginOption2").show()), $("#remaining_info_1").show(), $("#remaining_info_2").show(), function(e, a, n) {
            e ? (a > 0 ? $("#remaining_blocklist_website_num").html(0) : $("#remaining_blocklist_website_num").html(1 - t), n > 0 ? $("#remaining_blocklist_keyword_num").html(0) : $("#remaining_blocklist_keyword_num").html(1 - o)) : ($("#remaining_blocklist_keyword_num").html(3 - o), $("#remaining_blocklist_website_num").html(3 - t))
        }(l, t, o))
    } catch (e) {
        console.log("Error :", e)
    }
    const _ = await new Promise((e, t) => {
            chrome.storage.local.get(["weekBrowseInfo", "today"]).then(t => {
                const o = t.today || (() => {
                        const e = Date.now();
                        return e - e % 864e5
                    })(),
                    a = t.weekBrowseInfo || {};
                e(a[o] || {})
            }).catch(e => {
                t(e)
            })
        }),
        b = [];
    for (const e in _)
        if (Object.prototype.hasOwnProperty.call(_, e)) {
            const t = {
                domain: e,
                totalTime: _[e].totalTime
            };
            b.push(t)
        } b.sort((e, t) => t.totalTime - e.totalTime);
    for (let e = 0; e < b.length && !(e > 4); e++) {
        const t = T(b[e].totalTime);
        $("#domain_stats_container").append(`\n                <div id="stat_domain_${b[e].domain}" class="single_domain_info">\n                    <div class="single_domain_text_area">\n                        <div class="single_domain_name">\n                            ${b[e].domain}\n                        </div>\n                        <div class="single_domain_time">\n                            <span>${t}</span>\n                        </div>\n                    </div>\n                    <div class="single_domain_btn_area">\n                        <button class="add_this_domain_blocklist">Add +</button>\n                    </div>\n                </div>\n            `)
    }
    setTimeout(() => {
        $("#page_loader").hide()
    }, 200)
}();
