import e from "../Locales/en.js";
import t from "../Locales/de.js";
import i from "../Locales/es.js";
import o from "../Locales/fr.js";
import n from "../Locales/ar.js";
import a from "../Locales/cs.js";
import s from "../Locales/da.js";
import l from "../Locales/it.js";
import c from "../Locales/hu.js";
import r from "../Locales/nl.js";
import d from "../Locales/pl.js";
import p from "../Locales/pt-br.js";
import u from "../Locales/ru.js";
import h from "../Locales/sv.js";
import g from "../Locales/pt.js";
import m from "../Locales/ja.js";
import _ from "../Locales/vi.js";
import w from "../Locales/zh-cn.js";
import k from "../Locales/ko.js";
import f from "../Locales/tr.js";
import b from "../Locales/he.js";
import v from "../Locales/el.js";
import y from "../Locales/zh-tw.js";
import S from "../Locales/uk.js";
import B from "../Locales/sk.js";
import P from "../Locales/ro.js";
import T from "../Locales/nn.js";
import C from "../Locales/sl.js";
import {
    DEVELOPING_TIMEZONES as I
} from "../Helpers/timezone.js";
import {
    elementIds as A
} from "../Helpers/translationArray.js";
import {
    addEventTracking as E
} from "../Helpers/eventsTracker.js";
import {
    validateUniqueUser as L,
    updateUserBenefits as x
} from "../Helpers/uniqueUser.js";
import {
    authenticatedAjax as W,
    authenticatedFetch as M,
    baseUrl as O
} from "../Helpers/authHelper.js";
const F = new URLSearchParams(window.location.search).get("uid"),
    N = new URLSearchParams(window.location.search).get("userAuth"),
    D = new URLSearchParams(window.location.search).get("instantApproval"),
    R = new URLSearchParams(window.location.search).get("penaltyCharge"),
    U = new URLSearchParams(window.location.search).get("listItemApproval"),
    K = new URLSearchParams(window.location.search).get("email"),
    H = new URLSearchParams(window.location.search).get("displayName"),
    j = new URLSearchParams(window.location.search).get("tab"),
    G = new URLSearchParams(window.location.search).get("subTab"),
    Z = new URLSearchParams(window.location.search).get("purchaseBook");
let V = "windows",
    Y = null,
    q = {}; - 1 !== window.navigator.userAgent.indexOf("Win") ? ($("#windowsAdvanceFeatures").show(), $("#macBanner").hide(), $("#platformName").text("Windows"), V = "windows") : (!async function() {
    const e = await Li();
    Y = e?.data?.userInfo?.newAuthToken ?? null;
    const t = {
        url: `${O}/api/v2/chrem/banner-epsilon-feb26-z6k4m`,
        method: "GET",
        timeout: 0,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            Authorization: `Bearer ${Y}`,
            "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
        }
    };
    W(t, ee).then(function(e) {
        try {
            200 === e.status && e.data.bannerConfig.visibility && (E("MacPromoBanner", "show", "banner", ee), ci({
                category: "MacPromoBanner",
                props: {
                    key: "show",
                    value: "banner"
                }
            }), $("#macos_promo_banner_title").html(e.data.bannerConfig.title), $("#macos_promo_banner_subtitle").html(e.data.bannerConfig.subtitle), $("#macos_promo_banner").show())
        } catch (e) {
            console.log("Error", e)
        }
    }).catch(function(e) {
        console.log("Error", e)
    })
}(), $("#advancedWindowsBanner").hide(), $("#macAdvanceFeatures").show(), $("#macOsExclusiveFeature").show(), $("#essentialStrict").hide(), $("#penaltySwitchDiv").hide(), $("#penaltyOption").hide(), $("#platformName").text("MacOs"), V = "non_windows");
let z = !0,
    J = null,
    X = null,
    Q = null,
    ee = null,
    te = null,
    ie = null,
    oe = "not_present",
    ne = !1,
    ae = !1,
    se = !1;
let le = !1,
    ce = !1,
    re = !1,
    de = !1,
    pe = "inactive",
    ue = [],
    he = [],
    ge = [],
    me = [],
    _e = [],
    we = [],
    ke = [],
    $e = [],
    fe = 0,
    be = 0,
    ve = 0,
    ye = 0,
    Se = 0,
    Be = {},
    Pe = null,
    Te = null,
    Ce = null,
    Ie = 0,
    Ae = !1,
    Ee = !0,
    Le = !0,
    xe = !1,
    We = !1,
    Me = !1,
    Oe = !1,
    Fe = !1,
    Ne = "inactive",
    De = "inactive",
    Re = "inactive",
    Ue = "inactive",
    Ke = !0,
    He = !0,
    je = !0,
    Ge = !1,
    Ze = !1,
    Ve = 0,
    Ye = 0,
    qe = 0,
    ze = 0,
    Je = null,
    Xe = !1,
    Qe = !1,
    et = !1,
    tt = !1,
    it = !1,
    ot = !1,
    nt = null,
    at = null,
    st = !1,
    lt = !1,
    ct = "",
    rt = !1,
    dt = "$60",
    pt = 0,
    ut = 0,
    ht = null;
const gt = Intl.DateTimeFormat().resolvedOptions().timeZone,
    mt = "../assets/ProfileSection/img1.png";
let _t = mt,
    wt = "inactive",
    kt = !1,
    $t = !1,
    ft = !1,
    bt = null,
    vt = {},
    yt = {},
    St = {},
    Bt = {},
    Pt = {},
    Tt = {},
    Ct = {},
    It = {},
    At = {},
    Et = {},
    Lt = {},
    xt = {},
    Wt = {},
    Mt = {},
    Ot = {},
    Ft = {},
    Nt = !1,
    Dt = {},
    Rt = null,
    Ut = [],
    Kt = new Set,
    Ht = "website",
    jt = null,
    Gt = 0,
    Zt = !1,
    Vt = !1;
const Yt = $("#itemQuantity"),
    qt = $("#totalAmount");
let zt = 4,
    Jt = 10;
const Xt = document.getElementById("startTime"),
    Qt = document.getElementById("endTime"),
    ei = document.querySelector(".set_time_btn");
let ti = 0,
    ii = {
        balance: 0,
        signupBonusClaimed: !1,
        lastClaimedStreakMilestone: 0,
        lastStreakClaimTimestamp: 0,
        loaded: !1
    },
    oi = null;
const ni = navigator.language || navigator.userLanguage;
i18next.init({
    lng: ni,
    debug: !0,
    fallbackLng: "en",
    resources: {
        en: e,
        es: i,
        "pt-BR": p,
        fr: o,
        de: t,
        pl: d,
        ru: u,
        ar: n,
        it: l,
        pt: g,
        sv: h,
        nl: r,
        cs: a,
        hu: c,
        ja: m,
        vi: _,
        "zh-CN": w,
        ko: k,
        tr: f,
        da: s,
        he: b,
        el: v,
        "zh-TW": y,
        uk: S,
        sk: B,
        ro: P,
        no: T,
        sl: C
    }
});
const ai = {
    REMOVE_PARTNER: "REMOVE_PARTNER",
    ADD_PARTNER: "ADD_PARTNER",
    DAILY_REPORT_SWITCH_TURN_OFF: "Turn Off Switch- Daily Report",
    UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF: "Turn Off Switch- Uninstall Notification",
    SAFE_SEARCH_SWITCH_TURN_OFF: "Turn Off Switch- Safe Search",
    BLOCK_IMAGE_SWITCH_TURN_OFF: "Turn Off Switch- Block Image",
    ADD_WHITELIST_WEBSITE_ITEM: "Add a website into Whitelist",
    ADD_WHITELIST_KEYWORD_ITEM: "Add a keyword into Whitelist",
    DELETE_BLOCK_WEBSITE_ITEM: "Delete an item from Website Blocklist",
    TOGGLE_ITEM: "Toggle status of an item from protected lists",
    DELETE_BLOCK_KEYWORD_ITEM: "Delete an item from Keyword Blocklist",
    LOGOUT_USER: "Logout from App",
    PORN_SWITCH_TURN_OFF: "Turn off Switch- Block Adult Content",
    BLOCKLIST_SWITCH_TURN_OFF: "Turn off Switch- Blocklist websites and Keywords",
    WHITELIST_SWITCH_TURN_ON: "Turn on Switch- Whitelist websites and Keywords",
    SHOW_NOTIFICATION_TURN_OFF: "Turn off Switch- Receive Notifications",
    INSTANT_APPROVAL_TURN_ON: "Turn on Switch- Instant Approval",
    EMERGENCY_ACCESS_TURN_ON: "Turn on switch- Emergency Access",
    BLOCK_SOCIAL_MEDIA_OFF: "Turn off category blocking - Social Media",
    BLOCK_DATING_OFF: "Turn off category blocking - Dating",
    BLOCK_GAMBLING_OFF: "Turn off category blocking - Gambling",
    BLOCK_GAMING_OFF: "Turn off category blocking - Gaming",
    UPDATE_STRICT_TIMER: "Update timer for strict mode"
};

function si(e) {
    if (!e) return;
    let t = 1;
    e.querySelectorAll(":scope > li").forEach(e => {
        if ("none" === e.style.display) return;
        const i = e.querySelector(".block_item_name");
        if (!i) return;
        const o = i.querySelector("span");
        if (!o) return;
        let n = o.querySelector(".item_number");
        n || (n = document.createElement("span"), n.className = "item_number", o.insertBefore(n, o.firstChild)), n.textContent = `${t}. `, t++
    })
}

function li(e, t, i = "") {
    switch ($("#alertBox").removeClass().addClass("alert").addClass(e), $("#alertTitle").text(i), $("#alertMessage").text(t), e) {
        case "warning":
            $("#alertCategory").text("Warning"), $("#alertIcon").attr("src", "../assets/Alert/error_new.svg"), $("#alertTitle").text("Warning"), $("#alertMessage").addClass("warning");
            break;
        case "success":
            $("#alertCategory").text("Success"), $("#alertIcon").attr("src", "../assets/Alert/info_new.svg"), $("#alertTitle").text("Your action was successful"), $("#alertMessage").addClass("success");
            break;
        case "error":
            $("#alertCategory").text("Error"), $("#alertIcon").attr("src", "../assets/Alert/error_new.svg"), $("#alertTitle").text("Uh-Oh!"), $("#alertMessage").addClass("error");
            break;
        case "info":
            $("#alertCategory").text("Info"), $("#alertIcon").attr("src", "../assets/Alert/info_new.svg"), $("#alertTitle").text("Information"), $("#alertMessage").addClass("info")
    }
    $("#alertOverlay").show(), $("#alertBox").show(), $("#okButton, #alertClose").click(function() {
        $("#alertBox").hide(), $("#alertOverlay").hide()
    })
}

function ci(e) {
    window.BlockerXMixpanel.track({
        distinctId: Ce,
        eventName: "new_ui" === oi ? `VA:${e.category}` : e.category,
        properties: {
            [e.props.key]: e.props.value
        }
    })
}

function ri(e) {
    ee && (mixpanel.identify(ee), mixpanel.people.set(e))
}

function di(e) {
    chrome.storage.local.set({
        securityCode: e
    })
}

function pi() {
    chrome.storage.local.set({
        premiumInfo: {
            premiumStatus: pe,
            category: {
                social: {
                    switch: Fe,
                    status: Ue
                },
                gaming: {
                    switch: We,
                    status: Ne
                },
                gambling: {
                    switch: Me,
                    status: De
                },
                dating: {
                    switch: Oe,
                    status: Re
                }
            }
        }
    })
}

function ui() {
    const e = {
        adult: z,
        dailyReport: ne,
        safeSearch: le,
        incognito: false,
        blockImage: ce,
        uninstallNotification: ae,
        customUrl: re,
        customMsg: de,
        blocklistSwitch: Ee,
        whitelistSwitch: Le,
        sentenceSwitch: xe,
        showNotification: Ke,
        instantApproval: He,
        emergencyAccess: je,
        penaltySwitch: rt
    };
    chrome.storage.local.set({
        switchStatus: e
    }), e.partnerStatus = oe, ri({
        "Switch Statuses": JSON.stringify(e)
    })
}

function hi() {
    chrome.storage.local.set({
        userInfo: {
            uid: ee,
            email: te,
            userDisplayName: nt,
            installTime: Se,
            newAuthToken: Y,
            lastActive: (new Date).getTime(),
            partner: {
                status: oe,
                email: ie
            }
        }
    })
}

function gi() {
    const e = 0 === ue.length && 0 === he.length && 0 === _e.length && 0 === we.length;
    $("#addingWebsite > hr").toggle(!e), $("#currentBlockedItemsList").css("overflow-y", e ? "hidden" : "auto"), $("#bulkBarBlock").toggle(!e);
    const t = 0 === me.length && 0 === ge.length && 0 === ke.length && 0 === $e.length;
    $("#addingWebsiteWhite > hr").toggle(!t), $("#currentWhiteItemsList").css("overflow-y", t ? "hidden" : "auto"), $("#bulkBarWhite").toggle(!t), si(document.getElementById("currentBlockedItemsList")), si(document.getElementById("currentWhiteItemsList"))
}

function mi() {
    chrome.storage.local.set({
        blockList: {
            keywords: he,
            websites: ue
        }
    })
}

function _i() {
    chrome.storage.local.set({
        temporaryBlockList: _e
    })
}

function wi() {
    chrome.storage.local.set({
        scheduledBlockList: we
    })
}

function ki() {
    chrome.storage.local.set({
        temporaryWhiteList: ke
    })
}

function $i() {
    chrome.storage.local.set({
        scheduledWhiteList: $e
    })
}

function fi() {
    chrome.storage.local.set({
        penaltyAmount: dt
    })
}

function bi() {
    chrome.storage.local.set({
        whiteList: {
            keywords: me,
            websites: ge
        }
    })
}

function vi() {
    chrome.storage.local.set({
        customData: {
            url: Pe,
            message: Te
        }
    })
}

function yi() {
    chrome.storage.local.set({
        autoOffPornSwitch: lt
    })
}
async function Si() {
    try {
        const e = await chrome.action.getUserSettings();
        Ge = e.isOnToolbar
    } catch (e) {
        console.error("Failed to check if extension is pinned:", e)
    }
}

function Bi() {
    z ? ($("#adultToggle").css("transform", "translate(20px,0)"), $("#adultToggle").css("background", "#1F8A70"), $("#adultSwitch").css("background", "#ffffff"), $(".switch_area").css("background", "#1F8A70")) : ($("#adultToggle").css("transform", "translate(0px,0)"), $("#adultToggle").css("background", "#ffffff"), $("#adultSwitch").css("background", "#698C94"), $(".switch_area").css("background", "#000000")), Ee ? ($("#blockListToggle").css("transform", "translate(29px, 0)"), $("#blockListToggle").css("background", "#ffffff"), $("#blockListSwitch").css("background", "rgba(1, 196, 14, 1)"), $("#blockListStatusp").text("Blocklist Enabled")) : ($("#blockListToggle").css("transform", "translate(0px, 0)"), $("#blockListToggle").css("background", "#ffffff"), $("#blockListSwitch").css("background", "#698C94"), $("#blockListStatusp").text("Blocklist Disabled")), Le ? ($("#whiteListToggle").css("transform", "translate(29px, 0)"), $("#whiteListToggle").css("background", "#ffffff"), $("#whiteListSwitch").css("background", "#3BB850"), $("#whiteListStatusp").text("Whitelist Enabled")) : ($("#whiteListToggle").css("transform", "translate(0px, 0)"), $("#whiteListToggle").css("background", "#ffffff"), $("#whiteListSwitch").css("background", "#698C94"), $("#whiteListStatusp").text("Whitelist Disabled")), ne && "active" === pe && ($("#dailyReportToggle").css("transform", "translate(15px,0)"), $("#dailyReportSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#dailyReportToggle").css("background", "white")), le && ($("#safeSearchToggle").css("transform", "translate(15px,0)"), $("#safeSearchSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#safeSearchToggle").css("background", "white")), Ke && ($("#showNotificationToggle").css("transform", "translate(15px,0)"), $("#showNotificationSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#showNotificationToggle").css("background", "white")), He && ($("#instantApprovalToggle").css("transform", "translate(15px,0)"), $("#instantApprovalSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#instantApprovalToggle").css("background", "white")), je && ($("#emergencyAccessToggle").css("transform", "translate(15px,0)"), $("#emergencyAccessSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#emergencyAccessToggle").css("background", "white")), chrome.extension.isAllowedIncognitoAccess(function(e) {
        e && ($("#incognitoToggle").css("transform", "translate(15px,0)"), $("#incognitoSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#incognitoToggle").css("background", "white"))
    }), ce && "active" === pe && ($("#blockImageToggle").css("transform", "translate(15px,0)"), $("#blockImageSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#blockImageToggle").css("background", "white")), ae && "active" === pe && ($("#uninstallToggle").css("transform", "translate(15px,0)"), $("#uninstallSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#uninstallToggle").css("background", "white")), re && "active" === pe && ($("#customUrlToggle").css("transform", "translate(15px,0)"), $("#customUrlSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#customUrlToggle2").css("transform", "translate(15px,0)"), $("#customUrlSwitch2").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && ($("#customUrlToggle").css("background", "white"), $("#customUrlToggle2").css("background", "white"))), de && "active" === pe && ($("#customMsgToggle").css("transform", "translate(15px,0)"), $("#customMsgSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#customMsgToggle2").css("transform", "translate(15px,0)"), $("#customMsgSwitch2").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && ($("#customMsgToggle2").css("background", "white"), $("#customMsgToggle").css("background", "white"))), We && "active" === Ne ? ($("#gaming_block_on").show(), $("#end_gaming_block").show(), $("#end_gaming_block2").show(), $("#end_gaming_block3").show(), $("#gaming_subscribed").show(), $("#gaming_price").hide(), $("#get_now_gaming").hide(), $("#get_now_gaming_2").hide(), $("#block_gaming_switch").hide(), $("#block_gaming_switch2").hide(), $("#block_gaming_switch3").hide()) : We || "active" !== Ne || ($("#gaming_price").hide(), $("#get_now_gaming").hide(), $("#get_now_gaming2").hide(), $("#gaming_subscribed").show(), $("#block_gaming_switch").show(), $("#block_gaming_switch2").show(), $("#block_gaming_switch3").show()), Me && "active" === De ? ($("#gambling_block_on").show(), $("#end_gambling_block").show(), $("#end_gambling_block2").show(), $("#end_gambling_block3").show(), $("#gambling_subscribed").show(), $("#gambling_price").hide(), $("#get_now_gambling").hide(), $("#get_now_gambling2").hide(), $("#block_gambling_switch").hide(), $("#block_gambling_switch2").hide(), $("#block_gambling_switch3").hide()) : Me || "active" !== De || ($("#gambling_price").hide(), $("#get_now_gambling").hide(), $("#get_now_gambling2").hide(), $("#gambling_subscribed").show(), $("#block_gambling_switch").show(), $("#block_gambling_switch2").show(), $("#block_gambling_switch3").show()), Oe && "active" === Re ? ($("#dating_block_on").show(), $("#end_dating_block").show(), $("#end_dating_block2").show(), $("#end_dating_block3").show(), $("#dating_subscribed").show(), $("#dating_price").hide(), $("#get_now_dating").hide(), $("#get_now_dating2").hide(), $("#block_dating_switch").hide(), $("#block_dating_switch2").hide(), $("#block_dating_switch3").hide()) : Oe || "active" !== Re || ($("#dating_price").hide(), $("#get_now_dating").hide(), $("#get_now_dating2").hide(), $("#dating_subscribed").show(), $("#block_dating_switch").show(), $("#block_dating_switch2").show(), $("#block_dating_switch3").show()), Fe && "active" === Ue ? ($("#social_block_on").show(), $("#end_social_block").show(), $("#end_social_block2").show(), $("#end_social_block3").show(), $("#social_subscribed").show(), $("#social_price").hide(), $("#get_now_social").hide(), $("#get_now_social2").hide(), $("#block_social_switch").hide(), $("#block_social_switch2").hide(), $("#block_social_switch3").hide()) : Fe || "active" !== Ue || ($("#social_price").hide(), $("#get_now_social").hide(), $("#get_now_social2").hide(), $("#social_subscribed").show(), $("#block_social_switch").show(), $("#block_social_switch2").show(), $("#block_social_switch3").show()), $("#dailyWebsiteUsage").empty();
    const e = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        t = Date.now() - Date.now() % 864e5,
        i = [];
    for (let e = 29; e >= 0; e--) i.push(t - 864e5 * e);
    let o = 1,
        n = 0,
        a = 0;
    i.forEach(e => {
        const t = vt[e] || {},
            i = Object.values(t).reduce((e, t) => e + (t.totalTime || 0), 0);
        i > o && (o = i), n += i, i > 0 && a++
    });
    const s = a > 0 ? n / a : 0;
    let l = 0;
    if ($("#weekly_chart_bars").empty(), $("#weekly_chart_days").empty(), i.forEach(i => {
            const n = vt[i] || {},
                a = Object.values(n).reduce((e, t) => e + (t.totalTime || 0), 0);
            i >= t - 5184e5 && (l += a);
            const s = Math.round(a / o * 100),
                c = i === t,
                r = new Date(i),
                d = e[r.getDay()],
                p = an(a);
            $("#weekly_chart_bars").append(`\n            <div class="chart_bar_wrap">\n                <div class="chart_bar_tooltip">${p}</div>\n                <div class="chart_bar ${c?"is_today":""}" style="height:${s}%"></div>\n            </div>\n        `), $("#weekly_chart_days").append(`\n            <div class="chart_day_label ${c?"is_today":""}">\n                <span class="chart_day_name">${d}</span>\n            </div>\n        `)
        }), $("#weekly_chart_avg_line").remove(), s > 0 && o > 1 && ($("#weekly_chart_avg_line").remove(), $("#weekly_chart_avg_tooltip").remove(), s > 0 && o > 1)) {
        const e = .8 * Math.min(1, s / o) * 120,
            t = an(s);
        $("#weekly_chart_bars").append(`<div id="weekly_chart_avg_line" style="bottom:${e}px;"></div>`);
        document.querySelector(".stats_chart_wrapper") && $(".stats_chart_wrapper").append(`<div id="weekly_chart_avg_tooltip" style="bottom:${e+8+24}px;">${t}</div>`)
    }
    setTimeout(() => {
        const e = document.querySelector(".stats_chart_container");
        e && (e.scrollLeft = e.scrollWidth)
    }, 300);
    const c = (l / 36e5).toFixed(1);
    $("#total_week_hours").text(c);
    const r = (Object.values(Be).reduce((e, t) => e + (t.totalTime || 0), 0) / 36e5).toFixed(1);
    $("#total_time_saved_display").text(`${r}hrs`), $("#total_time_saved_display_2").text(`${r}hrs`);
    let d = 0,
        p = 0;
    const u = Object.entries(Be).sort((e, t) => t[1].totalTime - e[1].totalTime);
    for (const [e, t] of u) {
        const i = an(t.totalTime);
        0;
        const o = "blocked" === t.symbol;
        o ? d++ : "not_blocked" === t.symbol && p++;
        const n = o ? "color_block" : "color_unblock",
            a = t.symbol ? `\n            <div class="stats_count_icon ${n}">\n                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">\n                    <path d="M12,0A12,12,0,1,0,24,12,12,12,0,0,0,12,0ZM7.282,4.847a8.553,8.553,0,0,1,9.441,0L4.851,16.723A8.571,8.571,0,0,1,7.282,4.847Zm9.437,14.306a8.553,8.553,0,0,1-9.441,0L19.149,7.277A8.571,8.571,0,0,1,16.719,19.153Z"/>\n                </svg>\n            </div>` : "";
        $("#dailyWebsiteUsage").append(`\n            <li>\n                <div class="stats_web_name">\n                    <span>${e}</span>\n                </div>\n                <div class="stats_count">\n                    <span>${i}</span>\n                    ${a}\n                </div>\n            </li>\n        `)
    }
    $("#count_of_Websites_Blocked").text(d);
    const h = d + p,
        g = h > 0 ? Math.round(d / h * 100) : 0;
    $("#count_of_Websites_Browsed").text(`${g}%`), $("#count_of_Websites_Browsed_2").text(`${g}%`), $("#count_of_Websites_Blocked_2").text(d), $("#count_of_Websites_Not_Blocked").text(p), Si(), chrome.storage.local.get("userInfo", function(e) {
        if (e.userInfo?.installTime) {
            const t = new Date(e.userInfo.installTime),
                i = new Date(t.getTime() + 3e5),
                o = new Date;
            if (i - o > 0) {
                const e = setInterval(function() {
                    const t = new Date,
                        o = Math.max(0, i - t),
                        n = Math.floor(o / 6e4),
                        a = Math.floor(o % 6e4 / 1e3);
                    $("#offer_timer").text(`${String(n).padStart(2,"0")}m : ${String(a).padStart(2,"0")}s`), o <= 0 && (clearInterval(e), $("#offer_timer").text("00m : 00s"), $("#discount_offer_timer").hide())
                }, 1e3);
                $("#discount_offer_timer").show()
            } else $("#discount_offer_timer").hide()
        }
    }), Pe && ($("#custom_url_content").html(Pe), $("#custom_url_content2").html(Pe)), Te && ($("#custom_msg_content").html(Te), $("#custom_msg_content2").html(Te)), xo.eq(Lo).addClass("active"), Wo = setInterval(Mo, 1e4)
}
async function Pi() {
    let e = !1;
    "active" === pe && (e = !0);
    const t = {
        uid: ee,
        email: te,
        installationSource: "ChromeWebStore",
        language: navigator.language,
        installedAt: Date.now(),
        appVersion: chrome.runtime.getManifest().version,
        premiumStatus: e
    };
    try {
        return (await fetch("https://events.blockerx.net/api/analysis/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify(t)
        })).ok ? {
            status: !0
        } : {
            status: !1
        }
    } catch (e) {
        return console.log("Error:", e), {
            status: !1
        }
    }
}
document.addEventListener("DOMContentLoaded", function() {
    A.forEach(e => {
        const t = document.getElementById(e);
        t && (t.innerHTML = i18next.t(e))
    }), ["currentBlockedItemsList", "currentWhiteItemsList"].forEach(e => {
        const t = document.getElementById(e);
        if (!t) return;
        const i = new MutationObserver(() => {
            i.disconnect(), si(t), i.observe(t, {
                childList: !0
            })
        });
        si(t), i.observe(t, {
            childList: !0
        })
    })
}), $("#macos_promo_banner_btn").click(function() {
    E("MacPromoBanner", "click", "download_now", ee), ci({
        category: "MacPromoBanner",
        props: {
            key: "click",
            value: "download_now"
        }
    }), window.open("https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086", "_self")
}), $("#closePinExtension, #closePinExtension2").click(function() {
    $("#pinExtensionPopup").hide()
}), $("#pinExtensionButton").click(function() {
    $("#pinExtensionPopup").hide()
});
const Ti = e => {
        const [t, i] = e.split(":"), o = new Date;
        return o.setHours(t, i, 0, 0), o.getTime()
    },
    Ci = e => {
        const [t, i] = e.split(":"), o = new Date;
        if (o.setHours(t, i, 0, 0), Date.now() > Ti(e)) return "Expired";
        const n = o.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            a = o.getDate();
        return `Expires ${n}, ${o.toLocaleDateString("en-US",{month:"short"})} ${a} at ${o.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0})}`
    },
    Ii = e => {
        if (Date.now() > e) return "Expired";
        const t = new Date(e),
            i = t.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            o = t.getDate();
        return `Expires ${i}, ${t.toLocaleDateString("en-US",{month:"short"})} ${o} at ${t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0})}`
    };
async function Ai(e, t) {
    const i = `variant:${e}`;
    try {
        const e = await chrome.storage.local.get(i);
        if (void 0 !== e[i] && null !== e[i]) return e[i]
    } catch (e) {
        console.log("getStickyVariant read error:", e)
    }
    const o = function(e, t) {
        const i = Dt[e];
        if (!i || !i.enabled) return null;
        if (i.timezones?.length > 0 && !i.timezones.includes(gt)) return null;
        const o = i.variants.reduce((e, t) => e + t.weight, 0);
        if (o <= 0) return null;
        const n = `${e}:${t}`;
        let a = 0;
        for (let e = 0; e < n.length; e++) a = 31 * a + n.charCodeAt(e) >>> 0;
        const s = a % 1e4 / 1e4 * o;
        let l = 0;
        for (const e of i.variants)
            if (l += e.weight, s < l) return e.id;
        return i.variants[i.variants.length - 1].id
    }(e, t);
    try {
        await chrome.storage.local.set({
            [i]: o
        })
    } catch (e) {
        console.log("getStickyVariant write error:", e)
    }
    return o
}
async function Ei(e) {
    const t = await async function(e) {
        try {
            const t = {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${Y}`,
                        "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                    },
                    body: JSON.stringify({
                        uid: e
                    })
                },
                i = await M(`${O}/api/v2/chrem/username-beta-feb26-p7v3l`, t, e),
                o = await i.json();
            return 200 === o.status && o.data ? {
                status: !0,
                data: o.data
            } : (426 === o.status && $("#authErrorPop").show(), {
                status: !1,
                data: null
            })
        } catch (e) {
            return console.log("Error fetching username:", e), {
                status: !1,
                data: null
            }
        }
    }(e);
    ct = !0 === t.status ? t.data : "SET USERNAME";
    const i = await
    function(e) {
        return new Promise(t => {
            const i = {
                url: `${O}/api/v2/feb-26/user-theta-jan26-l9s2k`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: e
                })
            };
            W(i, e).then(function(e) {
                try {
                    "success" === e.status ? t({
                        status: !0,
                        data: e.data
                    }) : t({
                        status: !1
                    })
                } catch {
                    t({
                        status: !1
                    })
                }
            }).catch(function(e) {
                console.log("Error", e), t({
                    status: !1
                })
            })
        })
    }(e), o = await
    function(e) {
        return new Promise(t => {
            const i = {
                url: `${O}/api/v2/chrem/conditionalblocklist-mu-feb26-y5p1h?uid=${e}`,
                method: "GET",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                }
            };
            W(i, e).then(function(e) {
                try {
                    200 === e.status ? t({
                        status: !0,
                        data: e.data.data
                    }) : t({
                        status: !1
                    })
                } catch {
                    t({
                        status: !1
                    })
                }
            }).catch(function(e) {
                console.log("Error", e), t({
                    status: !1
                })
            })
        })
    }(e);
    if (await Fi(i), i) {
        if (await Fn(), oi = await Ai("new_ui_v2", e), function(e) {
                const t = document.documentElement;
                t.classList.remove("exp-new-ui", "exp-control"), t.classList.add("new_ui" === e ? "exp-new-ui" : "exp-control")
            }(oi), i.status) {
            let e = [];
            te = i.data.email, ri({
                "App Version": chrome.runtime.getManifest().version,
                "Email Status": te ? "Present" : "Missing",
                $email: te
            }), null === ct || "" === ct || "SET USERNAME" === ct ? ($("#user_profile_email").html(i.data.email), $("#username").html("SET USERNAME")) : ($("#user_profile_email").html(ct), $("#username").html(ct), $(".tab_header .tab_header_greeting .tab_header_username").html(ct)), $("#useremail").html(i.data.email);
            try {
                if (i.data.premiumStatus.length > 0) {
                    if (pe = i.data.premiumStatus, pi(), await
                        function(e) {
                            if ("active" === e.data.premiumStatus) $("#strictOffer").hide(), $("#strictFreeTrial").hide(), $("#premiumInactiveCase1").hide(), $("#premiumInactiveCase2").hide(), $("#premiumInactiveCase3").hide(), $("#premiumActiveCase1").show(), $("#getPremiumDirect").hide(), $("#getAnnualPremiumDirectDevelopedNew").hide(), $("#getAnnualPremiumDirectDevelopingNew").hide();
                            else if ("active" === wt) {
                                $("#strictOffer").hide(), $("#strictFreeTrial").hide(), $("#premiumActiveCase1").hide(), pe = "active";
                                const e = document.querySelectorAll(".feature_premium_crown, .experiment_all_premium");
                                for (let t = 0; t < e.length; t++) e[t].style.display = "none"
                            } else "ended" === wt ? ($("#strictOffer").hide(), $("#strictFreeTrial").hide(), pe = "cancelled") : pe = "cancelled";
                            Gt = "windows" === V ? e.data.prevent_uninstall_switch && (e.data.accountabilityPartner?.length > 0 || e.data.long_sentence || e.data.charge_penalty) ? 2 : e.data.accountabilityPartner?.length > 0 || e.data.long_sentence || e.data.charge_penalty ? 1 : 0 : e.data.accountabilityPartner?.length > 0 || e.data.long_sentence || e.data.charge_penalty ? 2 : 0;
                            se = e.data.prevent_uninstall_switch, qi()
                        }(i), "active" === pe) {
                        $("#getPremium").hide(), $("#getPremiumArea1").hide(), $("#getPremiumArea2").hide(), $("#getPremiumArea3").hide(), $("#getPremiumArea4").hide(), $("#blocklistWebsiteLimit").hide(), $("#blocklistKeywordLimit").hide(), $("#whitelistWebsiteLimit").hide(), $("#whitelistKeywordLimit").hide(), $("#strictPromo").hide(), $("#dashPremiumBanner2").hide(), $("#discount_offer_timer").hide(), $("#premiumAndAllCategoryDeveloping").hide(), $("#premiumAndAllCategoryDeveloped").hide(), $("#strictFreeTrial").hide(), $("#macBanner").hide(), $("#advancedWindowsBanner").hide(), o.status && (_e = o.data.filter(e => "blocklist" === e.listType && "temporary" === e.conditionType), we = o.data.filter(e => "blocklist" === e.listType && "scheduled" === e.conditionType), $e = o.data.filter(e => "whitelist" === e.listType && "scheduled" === e.conditionType), ke = o.data.filter(e => "whitelist" === e.listType && "temporary" === e.conditionType));
                        if (i.data.blockList.length + _e.length + we.length + ke.length + $e.length > 0) {
                            e = i.data.blockList;
                            for (let t = 0; t < e.length; t++) "block" === e[t].type ? "website" === e[t].category ? ue.push({
                                [e[t]._id]: e[t].name
                            }) : "keyword" === e[t].category && he.push({
                                [e[t]._id]: e[t].name
                            }) : "whitelist" === e[t].type && ("website" === e[t].category ? ge.push({
                                [e[t]._id]: e[t].name
                            }) : "keyword" === e[t].category && me.push({
                                [e[t]._id]: e[t].name
                            }));
                            if (mi(), bi(), fe = ue.length, ue.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < fe; e++) $("#currentBlockedItemsList").append(`\n                                        <li id=webBlock_${Object.keys(ue[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Block</p>\n                                                </div>\n                                                <span>${Object.values(ue[e])[0]}</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            if (_i(), wi(), ki(), $i(), _e.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < _e.length; e++) {
                                    const t = _e[e];
                                    $("#currentBlockedItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}Block_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Temporary Block - ${Ii(t.temporaryBlockEndTime)}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            if (we.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < we.length; e++) {
                                    const t = we[e];
                                    $("#currentBlockedItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}Block_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Scheduled Block - ${t.scheduledBlockStartTime} to ${t.scheduledBlockEndTime}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            if (be = he.length, he.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < be; e++) $("#currentBlockedItemsList").append(`\n                                        <li id=keyBlock_${Object.keys(he[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Block</p>\n                                                </div>\n                                                <span>${Object.values(he[e])[0]} (keyword)</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            if (ve = ge.length, ge.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < ve; e++) $("#currentWhiteItemsList").append(`\n                                        <li id=webWhite_${Object.keys(ge[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Whitelist</p>\n                                                </div>\n                                                <span>${Object.values(ge[e])[0]}</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            if (ye = me.length, me.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < ye; e++) $("#currentWhiteItemsList").append(`\n                                        <li id=keyWhite_${Object.keys(me[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Whitelist</p>\n                                                </div>\n                                                <span>${Object.values(me[e])[0]} (keyword)</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            if (ke.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < ke.length; e++) {
                                    const t = ke[e];
                                    $("#currentWhiteItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}White_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Temporary Whitelist - ${Ii(t.temporaryBlockEndTime)}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            if ($e.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < $e.length; e++) {
                                    const t = $e[e];
                                    $("#currentWhiteItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}White_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Scheduled Whitelist - ${t.scheduledBlockStartTime} to ${t.scheduledBlockEndTime}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                        }
                        const t = document.querySelectorAll(".feature_premium_crown, .experiment_all_premium");
                        for (let e = 0; e < t.length; e++) t[e].style.display = "none";
                        const n = document.querySelectorAll(".crown_new");
                        for (let e = 0; e < n.length; e++) n[e].style.display = "none";
                        const a = document.querySelectorAll(".crown2");
                        for (let e = 0; e < a.length; e++) a[e].style.display = "none";
                        const s = document.querySelectorAll(".crown-feat-box");
                        for (let e = 0; e < s.length; e++) s[e].style.display = "none";
                        In("redeemCoin" === i.data.paymentMethod), chrome.storage.local.get("upsellPopupShown", e => {
                            e.upsellPopupShown || (chrome.storage.local.set({
                                upsellPopupShown: !0
                            }), function() {
                                const e = function(e) {
                                    const t = Dt[e];
                                    if (!t || !t.enabled) return null;
                                    if (t.timezones.length > 0 && !t.timezones.includes(gt)) return null;
                                    const i = t.variants.reduce((e, t) => e + t.weight, 0);
                                    let o = Math.random() * i;
                                    for (const e of t.variants)
                                        if (o -= e.weight, o <= 0) return e.id;
                                    return t.variants[t.variants.length - 1].id
                                }("upsellPopup");
                                "mobile" === e ? (Nn = null, Un(), $("#upsellMobilePopup").show()) : "desktop" === e && (Dn = null, Kn(), $("#upsellDesktopPopup").show())
                            }())
                        }), window.refreshDashBlocklist && window.refreshDashBlocklist()
                    } else {
                        Ve = i.data.itemsLimit.blockWebsiteLimit, Ye = i.data.itemsLimit.blockKeywordLimit, qe = i.data.itemsLimit.whiteWebsiteLimit, ze = i.data.itemsLimit.whiteKeywordLimit, o.status && (_e = o.data.filter(e => "blocklist" === e.listType && "temporary" === e.conditionType), we = o.data.filter(e => "blocklist" === e.listType && "scheduled" === e.conditionType), $e = o.data.filter(e => "whitelist" === e.listType && "scheduled" === e.conditionType), ke = o.data.filter(e => "whitelist" === e.listType && "temporary" === e.conditionType)), _i(), wi(), ki(), $i();
                        if (i.data.blockList.length + _e.length + we.length + ke.length + $e.length > 0) {
                            e = i.data.blockList;
                            for (let t = 0; t < e.length; t++) "block" === e[t].type ? "website" === e[t].category ? Ze && ue.length + he.length < 1 + Ve ? ue.push({
                                [e[t]._id]: e[t].name
                            }) : !Ze && ue.length + he.length < 3 + Ve && ue.push({
                                [e[t]._id]: e[t].name
                            }) : "keyword" === e[t].category && (Ze && he.length + ue.length < 1 + Ve ? he.push({
                                [e[t]._id]: e[t].name
                            }) : !Ze && he.length + ue.length < 3 + Ve && he.push({
                                [e[t]._id]: e[t].name
                            })) : "whitelist" === e[t].type && ("website" === e[t].category ? Ze && ge.length + me.length < 1 + qe ? ge.push({
                                [e[t]._id]: e[t].name
                            }) : !Ze && ge.length + me.length < 2 + qe && ge.push({
                                [e[t]._id]: e[t].name
                            }) : "keyword" === e[t].category && (Ze && me.length + ge.length < 1 + qe ? me.push({
                                [e[t]._id]: e[t].name
                            }) : !Ze && me.length + ge.length < 2 + qe && me.push({
                                [e[t]._id]: e[t].name
                            })));
                            if (mi(), bi(), fe = ue.length, be = he.length, ue.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < fe; e++) $("#currentBlockedItemsList").append(`\n                                        <li id=webBlock_${Object.keys(ue[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Block</p>\n                                                </div>\n                                                <span>${Object.values(ue[e])[0]}</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            if (he.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < be; e++) $("#currentBlockedItemsList").append(`\n                                        <li id=keyBlock_${Object.keys(he[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Block</p>\n                                                </div>\n                                                <span>${Object.values(he[e])[0]} (keyword)</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            const t = fe + be,
                                o = Ze ? 1 + Ve : 3 + Ve;
                            let n = 0;
                            if (_e.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < _e.length && !(t + n >= o); e++) {
                                    const t = _e[e];
                                    n++, $("#currentBlockedItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}Block_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Temporary Block - ${Ii(t.temporaryBlockEndTime)}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            if (we.length > 0) {
                                $("#noBlockedWebsites").hide();
                                for (let e = 0; e < we.length && !(t + n >= o); e++) {
                                    const t = we[e];
                                    n++, $("#currentBlockedItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}Block_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Scheduled Block - ${t.scheduledBlockStartTime} to ${t.scheduledBlockEndTime}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            if ($("#remainingBlockWebsite").html(o - t - n + " more"), ve = ge.length, ye = me.length, ge.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < ve; e++) $("#currentWhiteItemsList").append(`\n                                        <li id=webWhite_${Object.keys(ge[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Whitelist</p>\n                                                </div>\n                                                <span>${Object.values(ge[e])[0]}</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            if (me.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < ye; e++) $("#currentWhiteItemsList").append(`\n                                        <li id=keyWhite_${Object.keys(me[e])[0]}>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Strict Whitelist</p>\n                                                </div>\n                                                <span>${Object.values(me[e])[0]} (keyword)</span>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                            }
                            const a = ve + ye,
                                s = Ze ? 1 + qe : 2 + qe;
                            let l = 0;
                            if (ke.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < ke.length && !(a + l >= s); e++) {
                                    const t = ke[e];
                                    l++, $("#currentWhiteItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}White_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Temporary Whitelist - ${Ii(t.temporaryBlockEndTime)}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            if ($e.length > 0) {
                                $("#noWhiteWebsites").hide();
                                for (let e = 0; e < $e.length && !(a + l >= s); e++) {
                                    const t = $e[e];
                                    l++, $("#currentWhiteItemsList").append(`\n                                        <li id=${"website"===t.targetType?"web":"key"}White_${t._id}_cond>\n                                            <div class="block_item_name">\n                                                <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                                    <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                    <p>Scheduled Whitelist - ${t.scheduledBlockStartTime} to ${t.scheduledBlockEndTime}</p>\n                                                </div>\n                                                <span>${t.target} ${"keyword"===t.targetType?"(keyword)":""}</span>\n                                            </div>\n                                            <div class="toggle_item">\n                                                <div class="toggle_item_outer ${t.active?"active":""}">\n                                                    <div class="toggle_item_inner"></div>\n                                                </div>\n                                            </div>\n                                            <div class="block_item_delete_area">\n                                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                            </div>\n                                        </li>\n                                    `)
                                }
                            }
                            $("#remainingWhiteWebsite").html(s - a - l + " more"), window.refreshDashBlocklist && window.refreshDashBlocklist()
                        } else Ze ? ($("#remainingBlockWebsite").html(1 + Ve - fe + " more"), $("#remainingBlockKeyword").html(1 + Ye - be + " more"), $("#remainingWhiteWebsite").html(1 + qe - ve + " more"), $("#remainingWhiteKeyword").html(1 + ze - ye + " more")) : ($("#remainingBlockWebsite").html(3 + Ve - fe + " more"), $("#remainingBlockKeyword").html(3 + Ye - be + " more"), $("#remainingWhiteWebsite").html(2 + qe - ve + " more"), $("#remainingWhiteKeyword").html(2 + ze - ye + " more"));
                        $("#uninstall_switch_box").addClass("premium_border"), $("#block_image_switch_box").addClass("premium_border");
                        const t = document.getElementsByClassName("experiment_all_premium");
                        for (let e = 0; e < t.length; e++) t[e].style.display = "none"
                    }
                    ne && ($("#dailyReportToggle").css("transform", "translate(15px,0)"), $("#dailyReportSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#dailyReportToggle").css("background", "white")), ce && ($("#blockImageToggle").css("transform", "translate(15px,0)"), $("#blockImageSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#blockImageToggle").css("background", "white")), ae && ($("#uninstallToggle").css("transform", "translate(15px,0)"), $("#uninstallSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#uninstallToggle").css("background", "white")), re && ($("#customUrlToggle").css("transform", "translate(15px,0)"), $("#customUrlSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#customUrlToggle2").css("transform", "translate(15px,0)"), $("#customUrlSwitch2").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && ($("#customUrlToggle").css("background", "white"), $("#customUrlToggle2").css("background", "white"))), de && ($("#customMsgToggle").css("transform", "translate(15px,0)"), $("#customMsgSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#customMsgToggle2").css("transform", "translate(15px,0)"), $("#customMsgSwitch2").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && ($("#customMsgToggle").css("background", "white"), $("#customMsgToggle2").css("background", "white"))), Ke && ($("#showNotificationToggle").css("transform", "translate(15px,0)"), $("#showNotificationSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#showNotificationToggle").css("background", "white")), He && ($("#instantApprovalToggle").css("transform", "translate(15px,0)"), $("#instantApprovalSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#instantApprovalToggle").css("background", "white")), je && ($("#emergencyAccessToggle").css("transform", "translate(15px,0)"), $("#emergencyAccessSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#emergencyAccessToggle").css("background", "white"))
                }
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                "accountabilityPartner" in i.data && i.data.accountabilityPartner.length > 0 ? (ie = i.data.accountabilityPartner, oe = "present", hi()) : (ie = null, oe = "not_present", hi())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                if (i.data.currentStreak.startTime && void 0 !== i.data.currentStreak.startTime) {
                    chrome.storage.local.set({
                        currentStreakStartTime: i.data.currentStreak.startTime
                    });
                    const e = (new Date).getTime() - i.data.currentStreak.startTime,
                        t = (n = e, `<strong>${Math.floor(n/864e5)}</strong>`);
                    $("#value_for_current_streak").html(t), $("#value_for_current_streak_2").html(t)
                }
                if (i.data.longestStreak.totalTime && void 0 !== i.data.longestStreak.totalTime) {
                    const e = function(e) {
                        const t = Math.floor(e / 1e3);
                        if (t < 86400) {
                            const e = Math.floor(t / 3600),
                                i = t % 3600,
                                o = Math.floor(i / 60);
                            return `${e?`<strong>${e}</strong>h`:""}${o?` <strong>${o}</strong>m`:"<strong>0</strong>m"}`
                        }
                        const i = Math.floor(t / 86400),
                            o = t % 86400,
                            n = Math.floor(o / 3600);
                        return `${i?`<strong>${i}</strong>d`:""}${n?` <strong>${n}</strong>h`:""}`
                    }(i.data.longestStreak.totalTime);
                    $("#value_for_longest_streak").html(e)
                }
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.prevent_uninstall_switch && (se = !0, $("#preventUninstallToggle").css("transform", "translate(15px,0)"), $("#preventUninstallSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#showPreventUninstallCode").show(), "new_ui" === oi && $("#preventUninstallToggle").css("background", "white"))
            } catch {}
            try {
                i.data.block_incognito_switch && (Xe = !0, $("#blockIncognitoToggle").css("transform", "translate(15px,0)"), $("#showPreventUninstallCode2").show(), "new_ui" === oi && $("#blockIncognitoToggle").css("background", "white"))
            } catch {}
            try {
                i.data.vpn_switch && (Qe = !0, $("#vpnFilterToggle").css("transform", "translate(15px,0)"), $("#showPreventUninstallCode3").show())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.unsupported_browser_switch && (et = !0, $("#unsupportedBrowserToggle").css("transform", "translate(15px,0)"), $("#showPreventUninstallCode4").show())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.block_guest_mode_switch && (tt = !0, $("#blockGuestModeToggle").css("transform", "translate(15px,0)"), $("#showPreventUninstallCode5").show())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.block_emulators && (it = !0, $("#blockEmulatorsToggle").css("transform", "translate(15px,0)"), $("#showPreventUninstallCode6").show())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.block_add_profile_switch && (ot = !0, $("#blockProfileToggle").css("transform", "translate(15px,0)"), $("#showPreventUninstallCode7").show())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.long_sentence && "present" !== oe ? (xe = !0, $("#longSentenceToggle").css("transform", "translate(15px,0)"), $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white"), ui()) : ($("#longSentenceToggle").css("transform", "translate(0px,0)"), $("#longSentenceSwitch").css("background", "#676767"), "new_ui" === oi && ($("#longSentenceToggle").css("background", "rgba(38, 105, 151, 1)"), $("#longSentenceSwitch").css("background", "white")), xe = !1, ui())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                let e = !1;
                "accountabilityPartner" in i.data && i.data.accountabilityPartner.length > 0 && (e = !0), i.data.long_sentence && "present" !== oe && (e = !0), e && ($("#strictDashboardToggleInner").css("transform", "translate(17px,0)"), $("#strictDashboardToggleOuter").css("background", "#0BDB00"), "new_ui" === oi && $("#strictDashboardToggleInner").css("background", "white"))
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                i.data.book_purchased.PAT_pdf && ($("#recoveryRoadMapPreview1, #recoveryRoadMapPreview2, #recoveryRoadMapPreview3, #recoveryRoadMapPreview5").hide(), $("#recoveryRoadMapBuyBtn1, #recoveryRoadMapBuyBtn2, #recoveryRoadMapBuyBtn3, #recoveryRoadMapBuyBtn4, #recoveryRoadMapBuyBtn5").hide(), $("#openRecoveryRoadMap1, #openRecoveryRoadMap2, #openRecoveryRoadMap3").show()), i.data.book_purchased.ed_book && ($("#edHandBookPreview1, #edHandBookPreview2, #edHandBookPreview3").hide(), $("#edHandbookBuyBtn1, #edHandbookBuyBtn2, #edHandbookBuyBtn3,#edHandbookBuyBtn4").hide(), $("#openEDHandBook1, #openEDHandBook2, #openEDHandBook3").show()), i.data.book_purchased.nnn_book && ($("#noNutNovemberPreview1, #noNutNovemberPreview2, #noNutNovemberPreview3, #noNutNovemberPreview5").hide(), $("#noNutNovemberBuyBtn1, #noNutNovemberBuyBtn2, #noNutNovemberBuyBtn3, #noNutNovemberBuyBtn4").hide(), $("#openNoNutNovember1, #openNoNutNovember2, #openNoNutNovember3 ").show()), i.data.book_purchased.porn_book && ($("#releaseYourAlphaPreview1, #releaseYourAlphaPreview2, #releaseYourAlphaPreview3").hide(), $("#releaseYourAlphaBuyBtn1, #releaseYourAlphaBuyBtn2, #releaseYourAlphaBuyBtn3, #releaseYourAlphaBuyBtn4").hide(), $("#openReleaseYourAlpha1, #openReleaseYourAlpha2, #openReleaseYourAlpha3").show())
            } catch (e) {
                console.log("Error :", e)
            }
            try {
                "active" === i.data.CategoryChrome.gaming && (Ne = "active", We ? ($("#gaming_block_on").show(), $("#end_gaming_block").show(), $("#end_gaming_block2").show(), $("#end_gaming_block3").show(), $("#block_gaming_switch").hide(), $("#block_gaming_switch2").hide(), $("#block_gaming_switch3").hide()) : ($("#block_gaming_switch").show(), $("#block_gaming_switch2").show(), $("#block_gaming_switch3").show()), $("#gaming_subscribed").show(), $("#gaming_price").hide(), $("#get_now_gaming").hide(), $("#get_now_gaming2").hide(), $("#categoryBundleCard").hide(), $("#premiumAndAllCategoryDeveloped").hide(), $("#premiumAndAllCategoryDeveloping").hide()), "active" === i.data.CategoryChrome.gambling && (De = "active", Me ? ($("#gambling_block_on").show(), $("#end_gambling_block").show(), $("#end_gambling_block2").show(), $("#end_gambling_block3").show(), $("#block_gambling_switch").hide(), $("#block_gambling_switch2").hide(), $("#block_gambling_switch3").hide()) : ($("#block_gambling_switch").show(), $("#block_gambling_switch2").show(), $("#block_gambling_switch3").show()), $("#gambling_subscribed").show(), $("#gambling_price").hide(), $("#get_now_gambling").hide(), $("#get_now_gambling2").hide(), $("#categoryBundleCard").hide(), $("#premiumAndAllCategoryDeveloped").hide(), $("#premiumAndAllCategoryDeveloping").hide()), "active" === i.data.CategoryChrome.dating && (Re = "active", Oe ? ($("#dating_block_on").show(), $("#end_dating_block").show(), $("#end_dating_block2").show(), $("#end_dating_block3").show(), $("#block_dating_switch").hide(), $("#block_dating_switch2").hide(), $("#block_dating_switch3").hide()) : ($("#block_dating_switch").show(), $("#block_dating_switch2").show(), $("#block_dating_switch3").show()), $("#dating_subscribed").show(), $("#dating_price").hide(), $("#get_now_dating").hide(), $("#get_now_dating2").hide(), $("#categoryBundleCard").hide(), $("#premiumAndAllCategoryDeveloped").hide(), $("#premiumAndAllCategoryDeveloping").hide()), "active" === i.data.CategoryChrome.social_media && (Ue = "active", Fe ? ($("#social_block_on").show(), $("#end_social_block").show(), $("#end_social_block2").show(), $("#end_social_block3").show(), $("#block_social_switch").hide(), $("#block_social_switch2").hide(), $("#block_social_switch3").hide()) : ($("#block_social_switch").show(), $("#block_social_switch2").show(), $("#block_social_switch3").show()), $("#social_subscribed").show(), $("#social_price").hide(), $("#get_now_social").hide(), $("#get_now_social2").hide(), $("#categoryBundleCard").hide(), $("#premiumAndAllCategoryDeveloped").hide(), $("#premiumAndAllCategoryDeveloping").hide()), Wi()
            } catch (e) {
                console.error("An error occurred: ", e)
            }
        } else $("#authErrorPop").show();
        setTimeout(() => {
            $("#page_loader").hide()
        }, 500)
    }
    var n;
    await
    function(e) {
        return new Promise(t => {
            const i = {
                uid: e,
                version: chrome.runtime.getManifest().version,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                language: navigator.language,
                os: window.navigator.userAgent,
                browser: JSON.stringify(navigator.userAgentData.brands)
            };
            "" !== nt && null != nt && (i.userDisplayName = nt);
            const o = {
                url: `${O}/api/v2/feb-26/userdata-mu-jan26-j3k7w`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify(i)
            };
            W(o, e).then(function() {
                t({
                    status: !0
                })
            }).catch(function(e) {
                console.log("Error", e), 426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), t({
                    status: !1
                })
            })
        })
    }(e), await Pi(), Mi(i.data.installedAt)
}

function Li() {
    return new Promise((e, t) => {
        chrome.storage.local.get(["newInstall", "userInfo", "premiumInfo", "switchStatus", "feedback", "blockList", "whiteList", "weekBrowseInfo", "today", "customData", "tempUid", "openCount", "instantApprovalStore", "isSingleLimitUser", "isStrictTrialUser", "increaseLimitStore", "mandatorySignup", "profilePicture", "penaltyAmount", "penaltyAmountChangeInfo", "penaltySwitchChangeStartTime", "penaltyApprovalStore", "autoOffPornSwitch", "userEventStatus", "lastFeedbackTime"]).then(t => {
            e({
                data: t
            })
        }).catch(e => {
            t({})
        })
    })
}
async function xi() {
    try {
        const e = await M("/api/v1/chrem/chprice-upsilon-apr26-y4p1h", {}, ee),
            t = await e.json();
        if (t.data.success && t.data.data) {
            const e = t.data.data;
            yt = e.dashboardDevelopedPremium, Bt = e.dashboardDevelopedPremiumVA, St = e.dashboardDevelopingPremium, Pt = e.dashboardDevelopingPremiumVA, Tt = e.instantApprovalDeveloped, Ct = e.instantApprovalDeveloping, It = e.chargePenaltyPlans, At = e.eBookPlans, Et = e.categoryBlockingPlans, Lt = e.otherAppsDevelopedPlans, xt = e.otherAppsDevelopingPlans, Wt = e.pricingMeta, q = e.coinsPlans, Ot = e.upsellDisplayPricing || {}, Ft = e.upsellAppPlans, Nt = !0, I.includes(gt) ? $("#instantApprovalPrice1, #instantApprovalPrice2, #instantApprovalPrice3, #instantApprovalPrice4").text(Wt.instantApprovalPriceDeveloping) : $("#instantApprovalPrice1, #instantApprovalPrice2, #instantApprovalPrice3, #instantApprovalPrice4").text(Wt.instantApprovalPriceDeveloped), Wt.pricePerItem && (zt = Wt.pricePerItem), Wt.maxItems && (Jt = Wt.maxItems), e.displayPricing && (Mt = e.displayPricing, function(e) {
                if (e.developed || e.developedVA) {
                    const t = e.developed,
                        i = e.developedVA;
                    "new_ui" === oi ? (i.lifetime && ($("#developed_lifetime_card .plan_amount h1 strong").text(` ${i.lifetime.price} `), $("#developed_lifetime_card .plan_info strike").text(` ${i.lifetime.originalPrice} `), $("#developedLifetimeSavings").text(`Saves ${i.lifetime.savings} every year`)), i.annual && ($("#developed_annual_card .plan_amount strong").text(i.annual.price), $("#developedAnnualOriginal").text(` ${i.annual.originalPrice} `), $("#everyyear").text(i.annual.billedText)), i.monthly && ($("#developed_monthly_card .plan_amount strong").text(i), $("#developedMonthlyBilledAmount").text(` ${i.monthly.billedText}`))) : (t.lifetime && ($("#developed_lifetime_card .plan_amount h1 strong").text(` ${t.lifetime.price} `), $("#developed_lifetime_card .plan_info strike").text(` ${t.lifetime.originalPrice} `), $("#developedLifetimeSavings").text(`Saves ${t.lifetime.savings} every year`)), t.annual && ($("#developed_annual_card .plan_amount strong").text(t.annual.price), $("#developedAnnualOriginal").text(` ${t.annual.originalPrice} `), $("#everyyear").text(t.annual.billedText)), t.monthly && ($("#developed_monthly_card .plan_amount strong").text(t.monthly.price), $("#developedMonthlyBilledAmount").text(` ${t.monthly.billedText}`)))
                }
                if (e.developing || e.developingVA) {
                    const t = e.developing,
                        i = e.developingVA;
                    "new_ui" === oi ? (i.lifetime && ($("#developing_lifetime_card #lifetimeAmnt strong").text(` ${i.lifetime.price} `), $("#developing_lifetime_card .plan_info strike").text(` ${i.lifetime.originalPrice} `), $("#developingLifetimeSavings").text(`Saves ${i.lifetime.savings} every year`)), i.annual && ($("#developing_annual_card .plan_amount strong").text(i.annual.price), $("#developingAnnualOriginal").text(` ${i.annual.originalPrice} `), $("#everyyear_developing").text(i.annual.billedText)), i.monthly && ($("#developing_monthly_card .plan_amount strong").text(i.monthly.price), $("#developingMonthlyBilledAmount").text(` ${i.monthly.billedText}`))) : (t.lifetime && ($("#developing_lifetime_card #lifetimeAmnt strong").text(` ${t.lifetime.price} `), $("#developing_lifetime_card .plan_info strike").text(` ${t.lifetime.originalPrice} `), $("#developingLifetimeSavings").text(`Saves ${t.lifetime.savings} every year`)), t.annual && ($("#developing_annual_card .plan_amount strong").text(t.annual.price), $("#developingAnnualOriginal").text(` ${t.annual.originalPrice} `), $("#everyyear_developing").text(t.annual.billedText)), t.monthly && ($("#developing_monthly_card .plan_amount strong").text(t.monthly.price), $("#developingMonthlyBilledAmount").text(` ${t.monthly.billedText}`)))
                }
                if (e.categories) {
                    const t = e.categories;
                    t.gaming && $("#gamingCategoryPriceHeader").text(`Block this category for just ${t.gaming.price}${t.gaming.period} `), t.gambling && $("#gamblingCategoryPriceHeader").text(`Block this category for just ${t.gambling.price}${t.gambling.period} `), t.dating && $("#datingCategoryPriceHeader").text(`Block this category for just ${t.dating.price}${t.dating.period} `), t.social && $("#socialCategoryPriceHeader").text(`Block this category for just ${t.social.price}${t.social.period} `), t.premiumWithAllDeveloped && ($("#premiumAndAllCategoryDeveloped .pack_price h2").text(`${t.premiumWithAllDeveloped.price}${t.premiumWithAllDeveloped.period}`), $("#premiumAndAllCategoryDeveloped .pack_price p strike").text(`${t.premiumWithAllDeveloped.originalPrice}${t.premiumWithAllDeveloped.period}`)), t.premiumWithAllDeveloping && ($("#premiumAndAllCategoryDeveloping .pack_price h2").text(`${t.premiumWithAllDeveloping.price}${t.premiumWithAllDeveloping.period}`), $("#premiumAndAllCategoryDeveloping .pack_price p strike").text(`${t.premiumWithAllDeveloping.originalPrice}${t.premiumWithAllDeveloping.period}`)), t.allCategoryBundle && ($("#categoryBundleCards .pack_price h2").text(`${t.allCategoryBundle.price}${t.allCategoryBundle.period}`), $("#categoryBundleCards .pack_price p strike").text(`${t.allCategoryBundle.originalPrice}${t.allCategoryBundle.period}`)), t.gaming && $("#gaming_card .pack_price h2").text(`${t.gaming.price}/MONTH`), t.gambling && $("#gambling_card .pack_price h2").text(`${t.gambling.price}/MONTH`), t.dating && $("#dating_card .pack_price h2").text(`${t.dating.price}/MONTH`), t.social && $("#social_card .pack_price h2").text(`${t.social.price}/MONTH`)
                }
                if (e.ebooks) {
                    const t = e.ebooks;
                    t.recoveryRoadmap && $(".recoveryRoadmapPrice").text(`Buy Now ${t.recoveryRoadmap.displayPrice}`), t.NNN && $(".nnnPrice").text(`Buy Now ${t.NNN.displayPrice}`), t.ED && $(".edPrice").text(`Buy Now ${t.ED.displayPrice}`), t.releaseAlpha && $(".releaseAlphaPrice").text(`Buy Now ${t.releaseAlpha.displayPrice}`)
                }
                e.itemLimit && ($("#increaseLimitLabel").text(`$${e.itemLimit.pricePerItem.toFixed(2)}/ item`), zt = e.itemLimit.pricePerItem, Jt = e.itemLimit.maxItems, Co(parseInt(Yt.text(), 10)));
                const t = I.includes(gt) ? Mt.coins.developing : Mt.coins.developed;
                $("#coins_bundle_179_amount").html(t.coins179.coins), $("#coins_purchase_179").html(t.coins179.price), $("#coins_bundle_579_amount").html(t.coins579.coins), $("#coins_purchase_579").html(t.coins579.price), $("#coins_bundle_1079_amount").html(t.coins1079.coins), $("#coins_purchase_1079").html(t.coins1079.price)
            }(Mt))
        }
    } catch (e) {
        console.log("Failed to fetch pricing plans: ", e)
    }
}

function Wi() {
    "not_present" === oe && xe ? (rt = !1, ui(), $("#longSentenceSwitchDiv").show(), $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#longSentenceToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white"), ee && (Ao(ee, "charge_penalty", !1), Eo(ee, "charge_penalty", !1))) : "present" === oe && ie && xe ? (xe = !1, rt = !1, ui(), $("#added_partner_state").show(), $("#accountabilityRemovalArea").show(), $("#longSentenceToggle").css("transform", "translate(0px,0)"), $("#longSentenceSwitch").css("background", "#676767"), "new_ui" === oi && ($("#longSentenceToggle").css("background", "rgba(38, 105, 151, 1)"), $("#longSentenceSwitch").css("background", "white")), $("#penaltyToggle").css("transform", "translate(0px,0)"), $("#penaltySwitch").css("background", "#676767"), $("#emailSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#emailToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#emailToggle").css("background", "white"), $("#dailyReportBox").show(), $("#partner_details_name").html(ie), ee && (Ao(ee, "long_sentence", !1), Eo(ee, "long_sentence", !1))) : "present" === oe && ie && !xe ? (rt = !1, ui(), $("#added_partner_state").show(), $("#accountabilityRemovalArea").show(), $("#dailyReportBox").show(), $("#emailSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#emailToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#emailToggle").css("background", "white"), $("#partner_details_name").html(ie), ee && (Ao(ee, "charge_penalty", !1), Eo(ee, "charge_penalty", !1))) : rt && ($("#penaltySwitch").css("background", "rgba(11, 219, 0, 1)"), $("#penaltyToggle").css("transform", "translate(15px,0)"), ee && (Ao(ee, "charge_penalty", !0), Eo(ee, "charge_penalty", !0)))
}

function Mi(e) {
    if (ee && e) {
        Date.now() - e <= 36e5 && !ft && (Ni("Auth", "open", "new_user_created", ee), ft = !0, chrome.storage.local.set({
            userEventStatus: ft
        }))
    }
}

function Oi() {
    st && lt ? ($("#adultToggle").css("transform", "translate(0px,0)"), $("#adultToggle").css("background", "#ffffff"), $("#adultSwitch").css("background", "#698C94"), $(".switch_area").css("background", "#000000"), z = !1, ui()) : ($("#adultToggle").css("transform", "translate(20px,0)"), $("#adultToggle").css("background", "#1F8A70"), $("#adultSwitch").css("background", "#ffffff"), $(".switch_area").css("background", "#1F8A70"), z = !0, ui())
}
async function Fi(e) {
    const t = await L(ee);
    if ("active" !== e.data.premiumStatus && e.data.installedAt > Se && kt) {
        if (t && null !== t.expiryTime) {
            if (!(Date.now() - t.expiryTime < 0)) return void(wt = "ended");
            wt = "active"
        } else wt = "inactive";
        "active" !== wt && "inactive" !== wt || !("windows" !== V && (e.data.accountabilityPartner?.length > 0 || e.data.long_sentence) || "windows" === V && (e.data.accountabilityPartner?.length > 0 || e.data.long_sentence || e.data.charge_penalty) && e.data.prevent_uninstall_switch) || ($t = !0), $t && "inactive" === wt && t && null === t.expiryTime && (await x(), wt = "active"), "inactive" === wt ? Ie % 3 == 1 && ($("#strictModeTrial").show(), $("#getRatingPop").hide(), $("#longSentenceMethod").hide(), $("#pinExtensionPopup").hide(), $("#incognitoModeOnPopup").hide()) : ($("#strictOffer").hide(), $("#strictFreeTrial").hide())
    } else wt = "ended"
}

function Ni(e, t, i, o) {
    E(e, t, i, o), ci({
        category: e,
        props: {
            key: t,
            value: i
        }
    })
}!async function() {
    $("#currentAppVersion").html(chrome.runtime.getManifest().version);
    const e = await Li();
    if (e) {
        z = e?.data?.switchStatus?.adult ?? !0, Se = e?.data?.userInfo?.installTime ?? 0, ne = e?.data?.switchStatus?.dailyReport ?? !1, le = e?.data?.switchStatus?.safeSearch ?? !1, ce = e?.data?.switchStatus?.blockImage ?? !1, ae = e?.data?.switchStatus?.uninstallNotification ?? !1, re = e?.data?.switchStatus?.customUrl ?? !1, de = e?.data?.switchStatus?.customMsg ?? !1, Ae = e?.data?.newInstall ?? !1;
        const t = e?.data?.weekBrowseInfo ?? {},
            i = e?.data?.today ?? (() => {
                const e = Date.now();
                return e - e % 864e5
            })();
        if (Be = t[i] ?? {}, vt = t, Pe = e?.data?.customData?.url ?? null, Te = e?.data?.customData?.message ?? null, Ie = e?.data?.openCount ?? 0, Ee = e?.data?.switchStatus?.blocklistSwitch ?? !0, Le = e?.data?.switchStatus?.whitelistSwitch ?? !0, xe = e?.data?.switchStatus?.sentenceSwitch ?? !1, We = e?.data?.premiumInfo?.category?.gaming?.switch ?? !1, Me = e?.data?.premiumInfo?.category?.gambling?.switch ?? !1, Oe = e?.data?.premiumInfo?.category?.dating?.switch ?? !1, Fe = e?.data?.premiumInfo?.category?.social?.switch ?? !1, Ke = e?.data?.switchStatus?.showNotification ?? !0, He = e?.data?.switchStatus?.instantApproval ?? !0, Ze = e?.data?.isSingleLimitUser ?? !1, nt = e?.data?.userInfo?.userDisplayName ?? null, at = e?.data?.userInfo?.userAuthToken ?? null, Y = e?.data?.userInfo?.newAuthToken ?? null, je = e?.data?.switchStatus?.emergencyAccess ?? !0, st = e?.data?.mandatorySignup ?? !1, lt = e?.data?.autoOffPornSwitch ?? !0, _t = e?.data?.profilePicture ?? mt, dt = e?.data?.penaltyAmount ?? "$60", rt = e?.data?.switchStatus?.penaltySwitch, pt = e?.data?.penaltySwitchChangeStartTime ?? 0, ut = e?.data?.penaltyAmountChangeInfo?.penaltyAmountChangeStartTime ?? 0, ht = e?.data?.penaltyAmountChangeInfo?.pendingPenaltyAmount ?? null, kt = e?.data?.isStrictTrialUser ?? !1, ft = e?.data?.userEventStatus ?? !1, bt = e?.data?.lastFeedbackTime, await Si(), !navigator.onLine) return void $("#internetIssue").show();
        if (oi = await Ai("new_ui_v2", ee), await xi(), F && void 0 !== F) {
            const t = await on(F);
            if (!t.status) return void $("#authErrorPop").show();
            Y = t.data.token, chrome.runtime.setUninstallURL(`https://accounts.blockerx.net/chrome-uninstall?uid=${F}`), chrome.storage.local.set({
                userInfo: {
                    uid: F,
                    email: K,
                    userDisplayName: H,
                    userAuthToken: N,
                    newAuthToken: Y,
                    installTime: e.data.userInfo.installTime,
                    lastActive: (new Date).getTime(),
                    partner: e.data.userInfo.partner
                }
            }).then(() => {
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html")
                }), chrome.tabs.getCurrent(e => {
                    chrome.tabs.remove(e.id)
                })
            }).catch(() => {
                chrome.tabs.create({
                    url: chrome.runtime.getURL("/Dashboard/dashboard.html")
                }), chrome.tabs.getCurrent(e => {
                    chrome.tabs.remove(e.id)
                })
            })
        }
        Ae && ($("#signupPop").show(), lt = !0, yi(), chrome.storage.local.set({
            newInstall: !1
        })), Bi(), ee = e.data.userInfo.uid, Bo(), So(), ee ? (Ce = ee, st && (lt = !1, yi(), Oi()), $("#logoutBtn").show(), $("#stats_streak_outer").show(), $("#user_profile_info").show(), $("#stats_relapse").show(), $("#stats_relapse_2").show(), $("#tab_6").hide(), $("#tab_8").hide(), Xi(), await Ei(ee), chrome.storage.local.get([Hi], function(e) {
            const t = e[Hi];
            t && (Ri = t.start || null, Ui = t.end || null, Ki = t.days || [], Ri && $("#strictStartTime").val(Ri), Ui && $("#strictEndTime").val(Ui), $(".dayPill").removeClass("active"), Ki.forEach(function(e) {
                $(`.dayPill[data-day="${e}"]`).addClass("active")
            }), Vi())
        }), function() {
            const e = {
                url: `${O}/api/v2/feb-26/code-iota-jan26-n6m3q`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: ee,
                    type: "generate_code"
                })
            };
            W(e, ee).then(function(e) {
                try {
                    if (200 === e.status) {
                        const t = e.data.code;
                        $("#newVerficationCode").html(t), $("#preventUninstallCode").html(t), $("#preventUninstallCode2").html(t), $("#preventUninstallCode3").html(t), $("#preventUninstallCode4").html(t), $("#preventUninstallCode5").html(t), $("#preventUninstallCode6").html(t), $("#preventUninstallCode7").html(t)
                    } else li("error", "Something went Wrong")
                } catch {
                    li("error", "Something went Wrong")
                }
            }).catch(function(e) {
                426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), li("error", "Something went Wrong")
            })
        }(), async function() {
            if (!ee) return;
            await new Promise(e => {
                chrome.storage.local.get(["coinsBalance", "coinsClaimState", "currentStreakStartTime"], t => {
                    ii.balance = Number(t.coinsBalance) || 0;
                    const i = t.coinsClaimState || {};
                    ii.signupBonusClaimed = Boolean(i.signupBonusClaimed), ii.lastClaimedStreakMilestone = Number(i.lastClaimedStreakMilestone) || 0, ii.lastStreakClaimTimestamp = Number(i.lastStreakClaimTimestamp) || 0, ti = Number(t.currentStreakStartTime) || 0, e()
                })
            }), Bn(), await Tn({
                fetchFromBackend: !0
            }), await async function() {
                    const e = await (ee ? new Promise(e => {
                        const t = new URLSearchParams({
                            uid: ee
                        });
                        ti && t.append("streakStartTime", String(ti)), W({
                            url: `${O}/api/v1/bloke/signupclaimed-mu-may26-q8v3c?${t.toString()}`,
                            method: "GET",
                            timeout: 0,
                            headers: {
                                "Content-Type": "application/json; charset=utf-8",
                                Authorization: `Bearer ${Y}`,
                                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                            }
                        }, ee).then(t => {
                            let i = t;
                            if ("string" == typeof t) try {
                                i = JSON.parse(t)
                            } catch {
                                i = {}
                            }
                            e(i?.data || null)
                        }).catch(t => {
                            console.error("[coins] fetchSignupBonusStatus failed", t), e(null)
                        })
                    }) : null);
                    if (!e) return;
                    e.signupBonusClaimed && !ii.signupBonusClaimed && (ii.signupBonusClaimed = !0);
                    const {
                        highestMilestone: t,
                        lastClaimedAt: i
                    } = function(e) {
                        if (!Array.isArray(e) || 0 === e.length) return {
                            highestMilestone: 0,
                            lastClaimedAt: 0
                        };
                        let t = 0,
                            i = 0;
                        for (const o of e) {
                            const e = o.plan?.match(/^chrome_streak_5d_(\d+)_\d+$/);
                            if (!e) continue;
                            const n = Number(e[1]);
                            n > t && (t = n);
                            const a = Number(o.createdAt) || 0;
                            a > i && (i = a)
                        }
                        return {
                            highestMilestone: t,
                            lastClaimedAt: i
                        }
                    }(e.streakClaims);
                    let o = !1;
                    t > ii.lastClaimedStreakMilestone && (ii.lastClaimedStreakMilestone = t, o = !0);
                    i > (ii.lastStreakClaimTimestamp || 0) && (ii.lastStreakClaimTimestamp = i, o = !0);
                    (e.signupBonusClaimed || o) && (vn(), Pn())
                }(), Pn(), Wn(),
                function() {
                    if (On) return;
                    if (ii.signupBonusClaimed) return;
                    if (!ee) return;
                    On = !0, $("#welcomeBonusPopup").show(), E("Coins", "open", "welcome_bonus_popup", ee), ci({
                        category: "Coins",
                        props: {
                            key: "open",
                            value: "welcome_bonus_popup"
                        }
                    })
                }()
        }(), Date.now() - Se > 6048e5 && (bt ? Date.now() - bt > 6048e5 && ($(".feedback-floater").show(), $("#feedbackPopup1").show()) : ($(".feedback-floater").show(), $("#feedbackPopup1").show()))) : (Ce = e.data.tempUid, Ce || (Ce = `uid_${(new Date).getTime().toString()}`, chrome.storage.local.set({
            tempUid: Ce
        })), st && ($("#signupPop").show(), Oi()), $("#loginBtn").show(), $("#stats_streak_alert").show(), oe = e.data.userInfo.partner.status, ue = e.data.blockList.websites, he = e.data.blockList.keywords, ge = e.data.whiteList.websites, me = e.data.whiteList.keywords, function() {
            if (fe = ue.length, Ze ? $("#remainingBlockWebsite").html(1 + Ve - fe + " more") : $("#remainingBlockWebsite").html(3 + Ve - fe + " more"), ue.length > 0) {
                $("#noBlockedWebsites").hide();
                for (let e = 0; e < fe; e++) $("#currentBlockedItemsList").append(`\n                <li id=webBlock_${Object.keys(ue[e])[0]}>\n                    <div class="block_item_name">\n                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                            viewBox="0 0 20 20">\n                            <g id="Website_icon" data-name="Website icon"\n                                transform="translate(0)">\n                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                    height="20" transform="translate(0)" fill="none" />\n                                <g id="website" transform="translate(0.266 0.266)">\n                                    <path id="Path_30" data-name="Path 30"\n                                        d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                        transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                    <g id="Group_5" data-name="Group 5">\n                                        <path id="Path_31" data-name="Path 31"\n                                            d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                            transform="translate(-3 -3)" fill="#394fe1" />\n                                        <path id="Path_32" data-name="Path 32"\n                                            d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                            transform="translate(-4.758 -3)" fill="#394fe1" />\n                                        <path id="Path_33" data-name="Path 33"\n                                            d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                            transform="translate(-3.509 -7.019)"\n                                            fill="#394fe1" />\n                                        <path id="Path_34" data-name="Path 34"\n                                            d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                            transform="translate(-3.491 -4.318)"\n                                            fill="#394fe1" />\n                                    </g>\n                                </g>\n                            </g>\n                        </svg>\n                        <span>${Object.values(ue[e])[0]}</span>\n                    </div>\n                    <div class="block_item_delete_area">\n                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                    </div>\n                </li>\n            `)
            }
            if (be = he.length, Ze ? $("#remainingBlockKeyword").html(1 + Ye - be + " more") : $("#remainingBlockKeyword").html(3 + Ye - be + " more"), he.length > 0) {
                $("#noBlockedKeywords").hide();
                for (let e = 0; e < be; e++) $("#currentBlockedKeywordsList").append(`\n                <li id=keyBlock_${Object.keys(he[e])[0]}>\n                    <div class="block_item_name">\n                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                            viewBox="0 0 20 20">\n                            <g id="Keyword_icon" data-name="Keyword icon"\n                                transform="translate(0)">\n                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                    height="20" transform="translate(0)" fill="none" />\n                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                    <path id="Path_11611" data-name="Path 11611"\n                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                        transform="translate(0 0)" fill="#394fe1"\n                                        fill-rule="evenodd" />\n                                    <path id="Path_11612" data-name="Path 11612"\n                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                        fill-rule="evenodd" />\n                                    <path id="Path_11613" data-name="Path 11613"\n                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                        fill-rule="evenodd" />\n                                </g>\n                            </g>\n                        </svg>\n                        <span>${Object.values(he[e])[0]}</span>\n                    </div>\n                    <div class="block_item_delete_area">\n                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                    </div>\n                </li>\n            `)
            }
            if (ve = ge.length, Ze ? $("#remainingWhiteWebsite").html(1 + qe - ve + " more") : $("#remainingWhiteWebsite").html(2 + qe - ve + " more"), ge.length > 0) {
                $("#noWhiteWebsites").hide();
                for (let e = 0; e < ve; e++) $("#currentWhiteWebsitesList").append(`\n                <li id=webWhite_${Object.keys(ge[e])[0]}>\n                    <div class="block_item_name">\n                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                            viewBox="0 0 20 20">\n                            <g id="Website_icon" data-name="Website icon"\n                                transform="translate(0)">\n                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                    height="20" transform="translate(0)" fill="none" />\n                                <g id="website" transform="translate(0.266 0.266)">\n                                    <path id="Path_30" data-name="Path 30"\n                                        d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                        transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                    <g id="Group_5" data-name="Group 5">\n                                        <path id="Path_31" data-name="Path 31"\n                                            d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                            transform="translate(-3 -3)" fill="#394fe1" />\n                                        <path id="Path_32" data-name="Path 32"\n                                            d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                            transform="translate(-4.758 -3)" fill="#394fe1" />\n                                        <path id="Path_33" data-name="Path 33"\n                                            d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                            transform="translate(-3.509 -7.019)"\n                                            fill="#394fe1" />\n                                        <path id="Path_34" data-name="Path 34"\n                                            d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                            transform="translate(-3.491 -4.318)"\n                                            fill="#394fe1" />\n                                    </g>\n                                </g>\n                            </g>\n                        </svg>\n                        <span>${Object.values(ge[e])[0]}</span>\n                    </div>\n                    <div class="block_item_delete_area">\n                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                    </div>\n                </li>\n            `)
            }
            if (ye = me.length, Ze ? $("#remainingWhiteKeyword").html(1 + ze - ye + " more") : $("#remainingWhiteKeyword").html(2 + ze - ye + " more"), me.length > 0) {
                $("#noWhiteKeyword").hide();
                for (let e = 0; e < ye; e++) $("#currentWhiteKeywordsList").append(`\n                <li id=keyWhite_${Object.keys(me[e])[0]}>\n                    <div class="block_item_name">\n                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                            viewBox="0 0 20 20">\n                            <g id="Keyword_icon" data-name="Keyword icon"\n                                transform="translate(0)">\n                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                    height="20" transform="translate(0)" fill="none" />\n                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                    <path id="Path_11611" data-name="Path 11611"\n                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                        transform="translate(0 0)" fill="#394fe1"\n                                        fill-rule="evenodd" />\n                                    <path id="Path_11612" data-name="Path 11612"\n                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                        fill-rule="evenodd" />\n                                    <path id="Path_11613" data-name="Path 11613"\n                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                        fill-rule="evenodd" />\n                                </g>\n                            </g>\n                        </svg>\n                        <span>${Object.values(me[e])[0]}</span>\n                    </div>\n                    <div class="block_item_delete_area">\n                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                    </div>\n                </li>    \n            `)
            }
            Wi(), $("#uninstall_switch_box").addClass("premium_border"), $("#block_image_switch_box").addClass("premium_border");
            const e = document.getElementsByClassName("experiment_all_premium");
            for (let t = 0; t < e.length; t++) e[t].style.display = "none";
            setTimeout(() => {
                $("#page_loader").hide()
            }, 1e3), gi()
        }());
        const o = await new Promise(e => {
            chrome.extension.isAllowedIncognitoAccess(t => {
                e(t)
            })
        });
        if (Ie) try {
            oe = e.data.userInfo.partner.status, Ie % 5 == 2 && ee ? $("#getRatingPop").show() : Ie % 10 != 3 || xe || "not_present" !== oe || !ee || rt ? Ie % 4 == 0 && !Ge && ee ? $("#pinExtensionPopup").show() : Ie % 4 == 1 && !o && ee && $("#incognitoModeOnPopup").show() : $("#longSentenceMethod").show(), Ie += 1, chrome.storage.local.set({
                openCount: Ie
            })
        } catch {
            chrome.storage.local.set({
                openCount: 1
            })
        } else chrome.storage.local.set({
            openCount: 1
        });
        if (D && void 0 !== D) {
            const t = e.data.instantApprovalStore.reason;
            if (t) {
                switch (t) {
                    case "REMOVE_PARTNER":
                        ro();
                        break;
                    case "PORN_SWITCH_TURN_OFF":
                        uo("porn");
                        break;
                    case "DAILY_REPORT_SWITCH_TURN_OFF":
                        uo("daily_report");
                        break;
                    case "LONG_SENTENCE_SWITCH_TURN_OFF":
                        uo("long_sentence");
                        break;
                    case "UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF":
                        uo("uninstall_notification");
                        break;
                    case "SAFE_SEARCH_SWITCH_TURN_OFF":
                        uo("safe_search");
                        break;
                    case "SHOW_NOTIFICATION_TURN_OFF":
                        uo("show_notification");
                        break;
                    case "BLOCK_SOCIAL_MEDIA_OFF":
                        uo("social_media_category");
                        break;
                    case "BLOCK_DATING_OFF":
                        uo("dating_category");
                        break;
                    case "BLOCK_GAMBLING_OFF":
                        uo("gambling_category");
                        break;
                    case "BLOCK_GAMING_OFF":
                        uo("gaming_category");
                        break;
                    case "EMERGENCY_ACCESS_TURN_ON":
                        po("emergency_access");
                        break;
                    case "BLOCK_IMAGE_SWITCH_TURN_OFF":
                        uo("block_image");
                        break;
                    case "BLOCKLIST_SWITCH_TURN_OFF":
                        uo("blocklist_switch");
                        break;
                    case "WHITELIST_SWITCH_TURN_ON":
                        po("whitelist_switch");
                        break;
                    case "DELETE_BLOCK_WEBSITE_ITEM":
                    case "DELETE_BLOCK_KEYWORD_ITEM":
                        ho(e.data.instantApprovalStore.itemId);
                        break;
                    case "ADD_WHITELIST_WEBSITE_ITEM":
                        mo();
                        break;
                    case "ADD_WHITELIST_KEYWORD_ITEM":
                        _o();
                        break;
                    case "TOGGLE_ITEM":
                        Vt = !0, zo(e.data.instantApprovalStore.itemId);
                        break;
                    case "UPDATE_STRICT_TIMER":
                        ji();
                        break;
                    case "LOGOUT_USER":
                        tn()
                }
                chrome.storage.local.set({
                    instantApprovalStore: {
                        reason: null
                    }
                })
            }
            E("InstantApproval", "click", t, ee), ci({
                category: "InstantApproval",
                props: {
                    key: "success",
                    value: t
                }
            })
        }
        if ("success" === R) {
            const t = e.data.penaltyApprovalStore.reason;
            if (t) {
                switch (t) {
                    case "REMOVE_PARTNER":
                        ro();
                        break;
                    case "PORN_SWITCH_TURN_OFF":
                        uo("porn");
                        break;
                    case "DAILY_REPORT_SWITCH_TURN_OFF":
                        uo("daily_report");
                        break;
                    case "LONG_SENTENCE_SWITCH_TURN_OFF":
                        uo("long_sentence");
                        break;
                    case "UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF":
                        uo("uninstall_notification");
                        break;
                    case "SAFE_SEARCH_SWITCH_TURN_OFF":
                        uo("safe_search");
                        break;
                    case "SHOW_NOTIFICATION_TURN_OFF":
                        uo("show_notification");
                        break;
                    case "BLOCK_SOCIAL_MEDIA_OFF":
                        uo("social_media_category");
                        break;
                    case "BLOCK_DATING_OFF":
                        uo("dating_category");
                        break;
                    case "BLOCK_GAMBLING_OFF":
                        uo("gambling_category");
                        break;
                    case "BLOCK_GAMING_OFF":
                        uo("gaming_category");
                        break;
                    case "INSTANT_APPROVAL_TURN_ON":
                        po("instant_approval");
                        break;
                    case "EMERGENCY_ACCESS_TURN_ON":
                        po("emergency_access");
                        break;
                    case "BLOCK_IMAGE_SWITCH_TURN_OFF":
                        uo("block_image");
                        break;
                    case "BLOCKLIST_SWITCH_TURN_OFF":
                        uo("blocklist_switch");
                        break;
                    case "WHITELIST_SWITCH_TURN_ON":
                        po("whitelist_switch");
                        break;
                    case "DELETE_BLOCK_WEBSITE_ITEM":
                    case "DELETE_BLOCK_KEYWORD_ITEM":
                        ho(e.data.penaltyApprovalStore.itemId);
                        break;
                    case "ADD_WHITELIST_WEBSITE_ITEM":
                        mo();
                        break;
                    case "ADD_WHITELIST_KEYWORD_ITEM":
                        _o();
                        break;
                    case "TOGGLE_ITEM":
                        Vt = !0, zo(e.data.penaltyApprovalStore.itemId);
                        break;
                    case "UPDATE_STRICT_TIMER":
                        ji();
                        break;
                    case "LOGOUT_USER":
                        tn()
                }
                chrome.storage.local.set({
                    penaltyApprovalStore: {
                        reason: null
                    }
                })
            }
            E("PenaltyApproval", "click", t, ee), ci({
                category: "PenaltyApproval",
                props: {
                    key: "success",
                    value: t
                }
            })
        }
        if (yo(), U && void 0 !== U) {
            const t = e.data.increaseLimitStore.limitIncreasedFor,
                i = e.data.increaseLimitStore.increaseLimit;
            (function(e, t, i) {
                return new Promise(o => {
                    const n = {
                        url: `${O}/api/v2/feb-26/limit-omicron-jan26-l5v2m`,
                        method: "POST",
                        timeout: 0,
                        headers: {
                            "Content-Type": "application/json; charset=utf-8",
                            Authorization: `Bearer ${Y}`,
                            "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                        },
                        data: JSON.stringify({
                            uid: e,
                            listType: t,
                            increaseLimit: i
                        })
                    };
                    W(n, e).then(function(e) {
                        try {
                            200 === e.status && "success" === e.message ? o(!0) : (console.log("Response status not success", e), o(!1))
                        } catch (e) {
                            console.log("Error", e), o(!1)
                        }
                    }).catch(function(e) {
                        426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), console.log("Request failed", e), o(!1)
                    })
                })
            })(ee, t, i).then(e => {
                $("#page_loader").show(), e ? (chrome.storage.local.set({
                    increaseLimitStore: {
                        limitIncreasedFor: null,
                        increaseLimit: null
                    }
                }, () => {
                    const e = window.location.href,
                        t = e.indexOf("?");
                    if (-1 !== t) {
                        const i = e.substring(0, t);
                        window.location.href = i
                    } else window.location.reload()
                }), console.log("Item limit successfully increased, storage updated, and page will reload")) : console.log("Failed to increase item limit")
            }).catch(e => {
                console.error("Error increasing item limit", e)
            })
        }!Z || "rrm" !== Z && "ed" !== Z && "alpha" !== Z && "nnn" !== Z || $("#ebook_successful_purchase").show(), E("Dashboard", "open", "initial_setup", ee), ci({
            category: "Dashboard",
            props: {
                key: "open",
                value: "initial_setup"
            }
        })
    } else li("error", "Something went wrong, Please reload the page")
}(), I.includes(gt) ? ($("#developed_lifetime_card").hide(), $("#developed_annual_card").hide(), $("#developed_monthly_card").hide(), $("#premiumAndAllCategoryDeveloped").hide(), $("#getAnnualPremiumDirectDevelopedNew").hide(), $("#getAnnualPremiumDirectDevelopingNew").show(), $("#developing_annual_card").show(), $("#developing_biannual_card").show(), $("#developing_monthly_card").show(), $("#developing_lifetime_card").show(), $("#premiumAndAllCategoryDeveloping").show(), $("#instantApprovalPrice1, #instantApprovalPrice2, #instantApprovalPrice3, #instantApprovalPrice4").text(Wt.instantApprovalPriceDeveloping || "$4.95"), $("#penaltySwitchDiv").hide(), $("#penaltyOption").hide(), E("Dashboard", "open", "Developing_user", ee), ci({
    category: "Dashboard",
    props: {
        key: "open",
        value: "Developing_User"
    }
})) : ($("#developing_annual_card").hide(), $("#developing_biannual_card").hide(), $("#developing_monthly_card").hide(), $("#developing_lifetime_card").hide(), $("#premiumAndAllCategoryDeveloping").hide(), $("#getAnnualPremiumDirectDevelopingNew").hide(), $("#getAnnualPremiumDirectDevelopedNew").show(), $("#developed_lifetime_card").show(), $("#developed_annual_card").show(), $("#developed_monthly_card").show(), $("#premiumAndAllCategoryDeveloped").show(), $("#instantApprovalPrice1, #instantApprovalPrice2, #instantApprovalPrice3, #instantApprovalPrice4").text(Wt.instantApprovalPriceDeveloped || "$9.95"), E("Dashboard", "open", "Developed_user", ee), ci({
    category: "Dashboard",
    props: {
        key: "open",
        value: "Developed_User"
    }
})), $("#closeStrictModeTrial").click(function() {
    $("#strictModeTrial").hide(), Ni("StrictMode", "click", "closeStrictModeTrialPopup", ee)
}), $("#turnStrictModeOn").click(function() {
    $("#strictModeTrial").hide(), ao(13), so(13), Ni("StrictMode", "click", "openStrictModeTab", ee)
}), $("#closeChooseAccountability").click(function() {
    $("#chooseAccountability").hide(), $(".strictAccountability").removeClass("selectedCard"), Ni("StrictMode", "click", "closeChooseAccountabilityPopup", ee)
});
let Di = null;
$(".strictAccountability").click(function() {
    $(".strictAccountability").removeClass("selectedCard"), $(this).addClass("selectedCard"), Di = $(this).attr("id")
}), $(".penaltyAmountDiv").on("click", function() {
    $(".penaltyAmountDiv").removeClass("selectedCard"), $(this).addClass("selectedCard"), dt = $(this).text().trim(), fi()
}), $("#penaltySetupContinue").click(function() {
    $(".penaltyAmountDiv").removeClass("selectedCard"), $("#selectPenaltyAmount").hide(), fi(), yo(), rt = !0, ee && (Ao(ee, "charge_penalty", !0), Eo(ee, "charge_penalty", !0)), $("#penaltySwitch").css("background", "rgba(11, 219, 0, 1)"), $("#penaltyToggle").css("transform", "translate(15px,0)"), "windows" !== V ? (Gt = 2, qi()) : (Gt = 1, qi()), $("#congratulationsPopup").show(), ui(), Ni("StrictMode", "click", "chargePenaltyTurnedOn", ee)
}), $("#accountabilitySetupContinue").click(function() {
    if (Di) switch ($("#chooseAccountability").hide(), Di) {
        case "penaltyOption":
            $("#selectPenaltyAmount").show(), Ni("StrictMode", "click", "chargePenaltySelected", ee);
            break;
        case "emailOption":
            $("#addPartnerPop").show(), Ni("StrictMode", "click", "emailPartnerSelected", ee);
            break;
        case "sentenceOption":
            ee && (Ao(ee, "long_sentence", !0), Eo(ee, "long_sentence", !0)), $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#longSentenceToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white"), Ni("StrictMode", "click", "longSentencedTurnedOn", ee), xe = !0, ui(), "windows" !== V ? (Gt = 2, qi()) : (Gt = 1, qi()), $("#congratulationsPopup").show();
            break;
        default:
            alert("No option selected.")
    } else alert("Please select an accountability option before continuing.")
}), $("#continueStrictStep2").click(function() {
    $("#congratulationsPopup").hide(), "windows" === V && ($("#strictPreventUninstall").show(), Ni("StrictMode", "click", "proceedWithPreventUinstall", ee))
}), $("#closePenaltyAmountDiv").click(function() {
    $("#selectPenaltyAmount").hide(), Ni("StrictMode", "click", "closePenaltyAmountDiv", ee)
});
let Ri = null,
    Ui = null,
    Ki = [];
const Hi = "strictModeSchedule";
async function ji() {
    const e = await chrome.storage.local.get(["strictApprovalSchedule"]);
    if (e.strictApprovalSchedule) {
        const t = e.strictApprovalSchedule,
            i = t.start,
            o = t.end,
            n = t.days;
        Ri = t.start, Ui = t.end, Ki = t.days, Gi(i, o, n), Vi(), await chrome.storage.local.remove(["strictApprovalSchedule"])
    }
}

function Gi(e, t, i) {
    const o = {
        start: e,
        end: t,
        days: i
    };
    chrome.storage.local.set({
        [Hi]: o
    }, function() {
        Ri = e, Ui = t, Ki = i, Vi()
    })
}

function Zi(e, t, i) {
    const o = {
        start: e,
        end: t,
        days: i
    };
    chrome.storage.local.set({
        strictApprovalSchedule: o
    })
}

function Vi() {
    if (!Ri || !Ui || !Ki.length) return void $("#strictTimerNote").hide();
    const e = Ki.join(", ");
    $("#strictTimerNote").text(`Active ${Ri} – ${Ui} on ${e}`).show()
}

function Yi() {
    if (!Zt) return !1;
    if (!Ri || !Ui || !Ki.length) return !0;
    const e = new Date,
        t = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][e.getDay()];
    if (!Ki.includes(t)) return !1;
    const [i, o] = Ri.split(":").map(Number), [n, a] = Ui.split(":").map(Number), s = 60 * e.getHours() + e.getMinutes();
    return s >= 60 * i + o && s <= 60 * n + a
}

function qi() {
    0 === Gt ? (Zt = !1, $("#strictMainSwitch").css("background", "#676767"), $("#strictMainToggle").css("transform", "translate(0px, 0)"), "new_ui" === oi && ($("#strictMainSwitch").css("background", "white"), $("#strictMainToggle").css("background", "rgba(38, 105, 151, 1)")), $("#strictModePauseBtn").addClass("disabledDiv"), $("#strictModePauseBtn").text("Resume"), $("#strictBottomLeft").addClass("disabledDiv"), $("#essentialStrict").addClass("disabledDiv"), $("#swipeStep1, #swipeStep2, #strictModeFinalStep").hide(), $("#strictTimerSection").addClass("timerDisabled"), $("#essentialStrict").addClass("disabledDiv")) : 1 === Gt ? (Zt = !0, $("#strictMainSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#strictMainToggle").css("transform", "translate(25px, 0)"), "new_ui" === oi && $("#strictMainToggle").css("background", "white"), $("#strictModePauseBtn").removeClass("disabledDiv"), $("#strictModePauseBtn").text("Pause"), $("#strictTimerSection").removeClass("timerDisabled"), se && "windows" === V ? ($("#strictBottomLeft").addClass("disabledDiv"), $("#essentialStrict").removeClass("disabledDiv")) : ($("#strictModeFinalStep").show(), $("#strictBottomLeft").removeClass("disabledDiv"), $("#essentialStrict").removeClass("disabledDiv"))) : 2 === Gt && (Zt = !0, $("#strictMainSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#strictMainToggle").css("transform", "translate(25px, 0)"), "new_ui" === oi && $("#strictMainToggle").css("background", "white"), $("#strictModePauseBtn").removeClass("disabledDiv"), $("#strictModePauseBtn").text("Pause"), $("#swipeStep1, #swipeStep2, #strictModeFinalStep").hide(), $("#essentialStrict").removeClass("disabledDiv"), $("#strictBottomLeft").removeClass("disabledDiv"), $("#strictOffer").hide(), $("#strictFreeTrial").hide(), $("#strictTimerSection").removeClass("timerDisabled"))
}
$(document).on("click", ".dayPill", function() {
    $(this).toggleClass("active")
}), $("#strictModePauseBtn").on("click", function() {
    if (Zt) {
        if (xe) return void $("#longSentenceSwitch").click();
        if ("present" === oe) return void $("#emailSwitch").click();
        Zt = !1, $("#strictModePauseBtn").text("Resume")
    } else Zt = !0, $("#strictModePauseBtn").text("Pause")
}), $("#strictMainSwitch").click(function() {
    0 === Gt ? "active" === pe ? ($("#chooseAccountability").show(), Ni("StrictMode", "click", "selectAccountability", ee)) : li("info", "Purchase Premium to get this Feature") : 1 !== Gt && 2 !== Gt || (xe ? $("#longSentenceSwitch").click() : "present" === oe && $("#emailSwitch").click())
}), $("#closeCongratulationsPopup").click(function() {
    $("#congratulationsPopup").hide(), Ni("StrictMode", "click", "closeCongratulationsPopup", ee)
}), $("#turnOnPreventUninstall").click(function() {
    $("#strictPreventUninstall").hide(), $("#preventUninstallFirst").show(), E("PreventUninstall", "click", "open_setup", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "open_setup"
        }
    })
}), $("#closePreventUninstallPopup").click(function() {
    $("#strictPreventUninstall").hide(), E("PreventUninstall", "click", "close_setup_popup", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "close_setup_popup"
        }
    })
});
let zi = _t;
const Ji = ct;

function Xi() {
    $("#user_profile_icon").attr("src", _t), $(".profile_image_inner img").attr("src", _t)
}

function Qi() {
    $(".profile_image_inner img").attr("src", _t), $(".image_options .imageOption").removeClass("selected").each(function() {
        $(this).find("img").attr("src") === _t && $(this).addClass("selected")
    })
}

function eo(e) {
    $("#saveUsername").toggle(e), $("#editUsername").toggle(!e), $("#username").toggle(!e), $("#usernameHeading").toggle(e), $("#usernameInput").toggle(e).val(Ji).focus()
}
async function to() {
    const e = $("#usernameInput").val().trim();
    if (function(e) {
            return "SET USERNAME" === e ? (li("info", "Please enter a username!"), !1) : e ? e.length < 3 || e.length > 20 ? (li("info", "Username must be 3-20 characters long."), !1) : !!/^[a-zA-Z0-9]+$/.test(e) || (li("info", "Username can only contain letters and numbers."), !1) : (li("info", "Please enter a username!"), !1)
        }(e)) try {
        const t = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                body: JSON.stringify({
                    uid: ee,
                    userName: e
                })
            },
            i = await M(`${O}/api/v2/chrem/setname-gamma-feb26-h5d2x`, t, ee);
        if (!i.ok) throw new Error(`HTTP error! Status: ${i.status}`);
        "success" === (await i.json()).status ? (ct = e, $("#username").html(e), $("#user_profile_email").html(e), li("success", "Username successfully updated!")) : li("error", "Failed to update username. Please try again.")
    } catch {
        li("error", "Failed to update username. Please try again.")
    } else console.error("Invalid username:", e)
}

function io() {
    return new Promise((e, t) => {
        const i = document.getElementsByClassName("active_tab");
        try {
            e({
                result: i[0].id.match(/\d+/)[0]
            })
        } catch {
            t({
                result: null
            })
        }
    })
}
$(".image_options .imageOption").each(function() {
    $(this).find("img").attr("src") === _t && $(this).addClass("selected")
}), $("#editProfilePicture").click(function() {
    $("#profile_popup").hide(), $("#profile_image_edit").show(), zi = _t, Qi(), E("ProfilePopup", "click", "edit_profile_picture", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "edit_profile_picture"
        }
    })
}), $("#previousButton").click(function() {
    $("#profile_image_edit").hide(), Qi(), $("#profile_popup").show(), E("ProfilePopup", "click", "previous_button", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "previous_button"
        }
    })
}), $("#saveProfilePicture").click(function() {
    chrome.storage.local.set({
        profilePicture: zi
    }), _t = zi, Xi(), $("#user_profile_icon").attr("src", zi), li("success", "Profile picture saved!"), E("ProfilePopup", "click", "save_profile_picture", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "save_profile_picture"
        }
    })
}), $(".image_options .imageOption").click(function() {
    $(".image_options .imageOption").removeClass("selected"), $(this).addClass("selected"), zi = $(this).find("img").attr("src"), $(".profile_image_inner img").attr("src", zi)
}), $("#editUsername").click(function(e) {
    e.stopPropagation(), eo(!0), E("ProfilePopup", "click", "edit_user_name", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "edit_user_name"
        }
    })
}), $("#saveUsername").click(function(e) {
    e.stopPropagation(), to(), $("#username").html(ct), E("ProfilePopup", "click", "save_user_name", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "save_user_name"
        }
    })
}), $("#usernameInput").on("keypress", function(e) {
    13 === e.which && to(), $("#username").html(ct), E("ProfilePopup", "click", "save_user_name", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "save_user_name"
        }
    })
}), $(document).click(function(e) {
    $(e.target).closest(".profile_popup").length || function() {
        "" !== ct || null !== ct || "SET USERNAME" !== ct ? $("#username").html(ct) : $("#username").html("SET USERNAME");
        eo(!1)
    }()
}), $("#closeProfilePopup").click(function() {
    $("#profile_popup").hide(), E("ProfilePopup", "click", "close_profile_popup", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "close_profile_popup"
        }
    })
}), $("#user_profile_info").click(function() {
    $("#profile_popup").show(), E("ProfilePopup", "open", "profile_popup", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "open",
            value: "profile_popup"
        }
    })
});
const oo = [{
    keywords: ["advanced", "settings", "general"],
    tabId: "tab_1"
}, {
    keywords: ["premium", "upgrade", "pro", "subscription"],
    tabId: "tab_4"
}, {
    keywords: ["strict", "mode", "strict mode"],
    tabId: "tab_13"
}, {
    keywords: ["blocklist", "block", "website", "keyword"],
    tabId: "tab_2"
}, {
    keywords: ["whitelist", "white", "allow"],
    tabId: "tab_3"
}, {
    keywords: ["products", "our products", "apps"],
    tabId: "tab_12"
}, {
    keywords: ["categories", "block categories", "gaming", "gambling", "social", "dating"],
    tabId: "tab_10"
}, {
    keywords: ["resources", "articles", "books"],
    tabId: "tab_9"
}, {
    keywords: ["community"],
    tabId: "tab_11"
}, {
    keywords: ["stats", "my stats", "streak", "analytics"],
    tabId: "tab_5"
}, {
    keywords: ["rate", "rate us", "review"],
    tabId: "tab_6"
}, {
    keywords: ["support", "help", "contact"],
    tabId: "tab_8"
}];
let no = null;
async function ao(e) {
    const t = await io().catch(() => ({
        result: null
    }));
    t?.result && e !== t.result && ($(`#tab_${t.result}`).removeClass("active_tab"), $(`#tab_${t.result} .active_tab_indicator`).removeClass("active"), $(`#tab_${t.result} span`).removeClass("active_span")), $(`#tab_${e}`).addClass("active_tab"), $(`#tab_${e} .active_tab_indicator`).addClass("active"), $(`#tab_${e} span`).addClass("active_span")
}
async function so(e) {
    const t = await new Promise((e, t) => {
        const i = document.getElementsByClassName("active_content");
        try {
            e({
                result: i[0].id.match(/\d+/)[0]
            })
        } catch {
            t({
                result: null
            })
        }
    });
    t?.result && e !== t.result && ($(`#content_${t.result}`).removeClass("active_content"), $(`#content_${e}`).addClass("active_content"))
}

function lo(e, t, i) {
    return new Promise(o => {
        const n = {
            url: `${O}/api/v2/feb-26/partner-theta-jan26-a4d9s`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: ee,
                userEmail: te,
                partnerEmail: e,
                code: t,
                reason: ai[i]
            })
        };
        W(n, ee).then(function(e) {
            try {
                "success" === e.status ? o(!0) : o(!1)
            } catch {
                o(!1)
            }
        }).catch(function(e) {
            console.log("Error", e), 426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), o(!1)
        }), ci({
            category: "Partner Flow",
            props: {
                key: "sent",
                value: "otp_to_partner"
            }
        })
    })
}
async function co() {
    var e;
    await (e = J, new Promise(t => {
        const i = {
            url: `${O}/api/v2/chrem/partner-eta-feb26-c8v2p`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: ee,
                email: te,
                type: "add",
                friendEmail: e
            })
        };
        W(i, ee).then(function(e) {
            try {
                "success" === e.status ? t(!0) : t(!1)
            } catch {
                t(!1)
            }
        }).catch(function(e) {
            console.log("Error", e), t(!1)
        })
    })) ? (xe = !1, ui(), ie = J, J = null, oe = "present", hi(), $("#partner_details_name").html(ie), X = null, $("#otpInputContainer").hide(), $("#partnerSwitch").hide(), $("#dailyReportBox").show(), $("#added_partner_state").show(), $("#accountabilityRemovalArea").show(), $("#longSentenceToggle").css("transform", "translate(0px,0)"), $("#longSentenceSwitch").css("background", "#676767"), "new_ui" === oi && ($("#longSentenceToggle").css("background", "rgba(38, 105, 151, 1)"), $("#longSentenceSwitch").css("background", "white")), $("#emailSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#emailToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#emailToggle").css("background", "white"), "windows" !== V ? (Gt = 2, qi()) : (Gt = 1, qi()), $("#congratulationsPopup").show()) : li("error", "Something went wrong. Please try again")
}
async function ro({
    currentAccountabilityStep: e = !1
} = {}) {
    await new Promise(e => {
        const t = {
            url: `${O}/api/v2/chrem/partner-eta-feb26-c8v2p`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: ee,
                email: te,
                type: "remove",
                friendEmail: ie
            })
        };
        W(t, ee).then(function(t) {
            try {
                "success" === t.status ? e(!0) : e(!1)
            } catch {
                e(!1)
            }
        }).catch(function(t) {
            426 !== t.status && 403 !== t.status || $("#authErrorPop").show(), console.log("Error", t), e(!1)
        })
    }) ? (ie = null, oe = "not_present", hi(), $("#partner_details_name").html(""), X = null, $("#otpInputContainer").hide(), $("#added_partner_state").hide(), $("#partnerSwitch").show(), $("#accountabilityRemovalArea").hide(), $("#dailyReportBox").hide(), $("#emailSwitch").css("background", "#676767"), $("#emailToggle").css("transform", "translate(0px,0)"), "new_ui" === oi && ($("#emailSwitch").css("background", "white"), $("#emailToggle").css("background", "rgba(38, 105, 151, 1)")), $("#submitOtpButton2").hide(), $("#submitOtpButton").show(), "windows" === V && se ? (Gt = 1, qi()) : (Gt = e ? 1 : 0, qi())) : li("error", "Something went wrong. Please try again")
}
async function po(e) {
    "whitelist_switch" === e ? (ee && await Eo(ee, "whitelist_switch", !0), $("#whiteListToggle").css("transform", "translate(29px, 0)"), $("#whiteListToggle").css("background", "#ffffff"), $("#whiteListSwitch").css("background", "#3BB850"), $("#whiteListStatusp").text("Whitelist Enabled"), Le = !0, ui(), X = null, $("#otpInputContainer").hide()) : "instant_approval" === e ? (ee && await Eo(ee, "instant_approval", !0), $("#instantApprovalToggle").css("transform", "translate(15px,0)"), $("#instantApprovalSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#instantApprovalToggle").css("background", "white"), He = !0, ui(), X = null, $("#otpInputContainer").hide()) : "emergency_access" === e && (ee && await Eo(ee, "emergency_access", !0), $("#emergencyAccessToggle").css("transform", "translate(15px,0)"), $("#emergencyAccessSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#emergencyAccessToggle").css("background", "white"), je = !0, ui(), X = null, $("#otpInputContainer").hide())
}
async function uo(e) {
    if ("porn" === e) ee && await Eo(ee, "adult_switch", !1), $("#adultToggle").css("transform", "translate(0px,0)"), $("#adultToggle").css("background", "#ffffff"), $("#adultSwitch").css("background", "#698C94"), $(".switch_area").css("background", "#000000"), z = !1, ui(), X = null, $("#otpInputContainer").hide();
    else if ("daily_report" === e) {
        const e = await Ao(ee, "daily_report", !1);
        await Eo(ee, "daily_report", !1), e ? ($("#dailyReportToggle").css("transform", "translate(0px,0)"), $("#dailyReportSwitch").css("background", "#676767"), $("#daily_report_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#dailyReportToggle").css("background", "rgba(38, 105, 151, 1)"), $("#dailyReportSwitch").css("background", "white")), ne = !1, ui()) : li("error", "Something went wrong! Please try again"), X = null, $("#otpInputContainer").hide()
    } else if ("uninstall_notification" === e) {
        const e = await Ao(ee, "uninstall_notification", !1);
        await Eo(ee, "uninstall_notification", !1), e ? ($("#uninstallToggle").css("transform", "translate(0px,0)"), $("#uninstallSwitch").css("background", "#676767"), $("#uninstall_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#uninstallToggle").css("transform", "rgba(38, 105, 151, 1)"), $("#uninstallSwitch").css("background", "white")), ae = !1, ui()) : li("error", "Something went wrong! Please try again"), X = null, $("#otpInputContainer").hide()
    } else "safe_search" === e ? (ee && await Eo(ee, "safe_search", !1), $("#safeSearchToggle").css("transform", "translate(0px,0)"), $("#safeSearchSwitch").css("background", "#676767"), $("#safe_search_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#safeSearchToggle").css("background", "rgba(38, 105, 151, 1)"), $("#safeSearchSwitch").css("background", "white")), le = !1, ui(), X = null, $("#otpInputContainer").hide()) : "block_image" === e ? (ee && await Eo(ee, "block_image", !1), $("#blockImageToggle").css("transform", "translate(0px,0)"), $("#blockImageSwitch").css("background", "#676767"), $("#block_image_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#blockImageToggle").css("background", "rgba(38, 105, 151, 1)"), $("#blockImageSwitch").css("background", "white")), ce = !1, ui(), X = null, $("#otpInputContainer").hide()) : "blocklist_switch" === e ? (ee && await Eo(ee, "blocklist_switch", !1), $("#blockListToggle").css("transform", "translate(0px, 0)"), $("#blockListToggle").css("background", "#ffffff"), $("#blockListSwitch").css("background", "#698C94"), $("#blockListStatusp").text("Blocklist Disabled"), Ee = !1, ui(), X = null, $("#otpInputContainer").hide()) : "long_sentence" === e ? (ee && (await Ao(ee, "long_sentence", !1), await Eo(ee, "long_sentence", !1)), $("#longSentenceToggle").css("transform", "translate(0px,0)"), $("#longSentenceSwitch").css("background", "#676767"), "new_ui" === oi && ($("#longSentenceToggle").css("background", "rgba(38, 105, 151, 1)"), $("#longSentenceSwitch").css("background", "white")), xe = !1, ui(), "windows" === V && se ? (Gt = 1, qi()) : (Gt = 0, qi()), X = null) : "show_notification" === e ? (ee && await Eo(ee, "show_notification", !1), $("#showNotificationToggle").css("transform", "translate(0px,0)"), $("#showNotificationSwitch").css("background", "#676767"), $("#show_notification_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#showNotificationToggle").css("background", "rgba(38, 105, 151, 1)"), $("#showNotificationSwitch").css("background", "white")), Ke = !1, ui(), X = null, $("#otpInputContainer").hide()) : "social_media_category" === e ? (Fe = !1, $("#social_price").hide(), $("#social_block_on").hide(), $("#get_now_social").hide(), $("#get_now_social2").hide(), $("#end_social_block").hide(), $("#end_social_block2").hide(), $("#end_social_block3").hide(), $("#social_subscribed").show(), $("#block_social_switch").show(), $("#block_social_switch2").show(), $("#block_social_switch3").show(), $("#otpInputContainer").hide(), pi()) : "dating_category" === e ? (Oe = !1, $("#dating_price").hide(), $("#dating_block_on").hide(), $("#get_now_dating").hide(), $("#get_now_dating2").hide(), $("#end_dating_block").hide(), $("#end_dating_block2").hide(), $("#end_dating_block3").hide(), $("#dating_subscribed").show(), $("#block_dating_switch").show(), $("#block_dating_switch2").show(), $("#block_dating_switch3").show(), $("#otpInputContainer").hide(), pi()) : "gambling_category" === e ? (Me = !1, $("#gambling_price").hide(), $("#gambling_block_on").hide(), $("#get_now_gambling").hide(), $("#get_now_gambling2").hide(), $("#end_gambling_block").hide(), $("#end_gambling_block2").hide(), $("#end_gambling_block3").hide(), $("#gambling_subscribed").show(), $("#block_gambling_switch").show(), $("#block_gambling_switch2").show(), $("#block_gambling_switch3").show(), $("#otpInputContainer").hide(), pi()) : "gaming_category" === e && (We = !1, $("#gaming_price").hide(), $("#gaming_block_on").hide(), $("#get_now_gaming").hide(), $("#get_now_gaming2").hide(), $("#end_gaming_block").hide(), $("#end_gaming_block2").hide(), $("#end_gaming_block3").hide(), $("#gaming_subscribed").show(), $("#block_gaming_switch").show(), $("#block_gaming_switch2").show(), $("#block_gaming_switch3").show(), $("#otpInputContainer").hide(), pi())
}
async function ho(e) {
    const t = e.split("_"),
        i = t[0],
        o = t[1],
        n = t[2] && "cond" === t[2];
    let a = null,
        s = null,
        l = null,
        c = null;
    if ("active" === pe && ee) {
        let t = null;
        if ($("#page_loader").show(), t = n ? await qo(ee, o) : await Yo(ee, o), t) switch ($(`#${e}`).hide(), i) {
            case "keyBlock":
                for (const e in he)
                    if (Object.keys(he[e])[0] === o) {
                        he.splice(e, 1);
                        break
                    } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : be -= 1, a = _e.length, s = we.length, 0 === fe && 0 === be && 0 === a && 0 === s && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                break;
            case "webBlock":
                for (const e in ue)
                    if (Object.keys(ue[e])[0] === o) {
                        ue.splice(e, 1);
                        break
                    } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : fe -= 1, a = _e.length, s = we.length, 0 === fe && 0 === be && 0 === a && 0 === s && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                break;
            case "keyWhite":
                for (const e in me)
                    if (Object.keys(me[e])[0] === o) {
                        me.splice(e, 1);
                        break
                    } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ye -= 1, l = ke.length, c = $e.length, 0 === ve && 0 === ye && 0 === l && 0 === c && $("#noWhiteWebsite").show(), bi(), n && (ki(), $i());
                break;
            case "webWhite":
                for (const e in ge)
                    if (Object.keys(ge[e])[0] === o) {
                        ge.splice(e, 1);
                        break
                    } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ve -= 1, l = ke.length, c = $e.length, 0 === ve && 0 === ye && 0 === l && 0 === c && $("#noWhiteWebsites").show(), bi(), n && (ki(), $i())
        } else li("error", "Something went wrong, Pls try again");
        $("#page_loader").hide()
    } else if (ee) {
        $("#page_loader").show();
        if (await Yo(ee, o)) switch ($(`#${e}`).hide(), i) {
            case "keyBlock": {
                for (const e in he)
                    if (Object.keys(he[e])[0] === o) {
                        he.splice(e, 1);
                        break
                    } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : be -= 1;
                const e = fe + be + _e.length + we.length,
                    t = Ze ? 1 + Ve : 3 + Ve;
                $("#remainingBlockWebsite").html(t - e + " more"), a = _e.length, s = we.length, 0 === fe && 0 === be && 0 === a && 0 === s && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                break
            }
            case "webBlock": {
                for (const e in ue)
                    if (Object.keys(ue[e])[0] === o) {
                        ue.splice(e, 1);
                        break
                    } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : fe -= 1;
                const e = fe + be + _e.length + we.length,
                    t = Ze ? 1 + Ve : 3 + Ve;
                $("#remainingBlockWebsite").html(t - e + " more"), a = _e.length, s = we.length, 0 === fe && 0 === be && 0 === a && 0 === s && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                break
            }
            case "keyWhite": {
                for (const e in me)
                    if (Object.keys(me[e])[0] === o) {
                        me.splice(e, 1);
                        break
                    } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ye -= 1;
                const e = ve + ye + ke.length + $e.length,
                    t = Ze ? 1 + qe : 2 + qe;
                $("#remainingWhiteWebsite").html(t - e + "more"), 0 === ye && 0 === ve && 0 === l && 0 === c && $("#noWhiteWebsites").show(), bi(), n && (ki(), $i());
                break
            }
            case "webWhite": {
                for (const e in ge)
                    if (Object.keys(ge[e])[0] === o) {
                        ge.splice(e, 1);
                        break
                    } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ve -= 1;
                const e = ve + ye + ke.length + $e.length,
                    t = Ze ? 1 + qe : 2 + qe;
                $("#remainingWhiteWebsite").html(t - e + "more"), 0 === ye && 0 === ve && 0 === l && 0 === c && $("#noWhiteWebsites").show(), bi(), n && (ki(), $i());
                break
            }
        } else li("error", "Something went wrong, Pls try again");
        $("#page_loader").hide()
    } else {
        switch ($("#page_loader").show(), $(`#${e}`).hide(), i) {
            case "keyBlock":
                for (const e in he)
                    if (Object.keys(he[e])[0] === o) {
                        he.splice(e, 1);
                        break
                    } be -= 1, 0 === be && $("#noBlockedKeywords").show(), Ze ? $("#remainingBlockKeyword").html(1 - be + " more") : $("#remainingBlockKeyword").html(3 - be + " more"), mi();
                break;
            case "webBlock":
                for (const e in ue)
                    if (Object.keys(ue[e])[0] === o) {
                        ue.splice(e, 1);
                        break
                    } fe -= 1, 0 === fe && $("#noBlockedWebsites").show(), Ze ? $("#remainingBlockWebsite").html(1 - fe + " more") : $("#remainingBlockWebsite").html(3 - fe + " more"), mi();
                break;
            case "keyWhite":
                for (const e in me)
                    if (Object.keys(me[e])[0] === o) {
                        me.splice(e, 1);
                        break
                    } ye -= 1, 0 === ye && $("#noWhiteKeyword").show(), Ze ? $("#remainingWhiteKeyword").html(1 - ye + " more") : $("#remainingWhiteKeyword").html(2 - ye + " more"), bi();
                break;
            case "webWhite":
                for (const e in ge)
                    if (Object.keys(ge[e])[0] === o) {
                        ge.splice(e, 1);
                        break
                    } ve -= 1, 0 === ve && $("#noWhiteWebsites").show(), Ze ? $("#remainingWhiteWebsite").html(1 - ve + " more") : $("#remainingWhiteWebsite").html(2 - ve + " more"), bi()
        }
        $("#page_loader").hide()
    }
    window.refreshDashBlocklist && window.refreshDashBlocklist(), gi(), X = null, $("#otpInputContainer").hide()
}
async function go() {
    const e = $("#websiteInput").val().trim();
    await chrome.storage.local.set({
        pendingApprovalState: {
            currentBlockType: Rt,
            currentListType: jt,
            currentBlockListType: Ht,
            inputVal: e,
            addedWebsites: [...Ut],
            selectedDays: [...Kt],
            startTime: Xt.value,
            endTime: Qt.value
        }
    })
}

function mo() {
    X = null, $("#otpInputContainer").hide(), Vt = !0, $("#addBlocklistBtn").click()
}

function _o() {
    X = null, $("#otpInputContainer").hide(), Vt = !0, $("#addBlocklistBtn").click()
}

function wo() {
    if ("present" === oe && ie) {
        const e = Math.floor(1e5 + 9e5 * Math.random());
        di(e), X = fo(), Q = vo(), lo(ie, e, X).then(e => {
            e ? ($("#partnerEmailAddress").text(ie), $("#otpInputContainer").show()) : (X = null, li("error", "Something went wrong, Please try again"))
        }).catch(e => {
            X = null, li("error", "Something went wrong, Please try again"), console.error(e)
        }), E("Partner_flow", "click", "request_otp", ee), ci({
            category: "Partner Flow",
            props: {
                key: "click",
                value: "request_otp"
            }
        })
    }
}

function ko() {
    let e = "";
    return $(".otpInput").each(function() {
        e += $(this).val()
    }), e
}

function $o(e) {
    X = e
}

function fo() {
    return X
}

function bo(e) {
    Q = e
}

function vo() {
    return Q
}

function yo() {
    $(".penaltyAmountValue").text(dt), dt && $(`#dropdownMenu li[data-value='${dt}']`).addClass("selected")
}

function So() {
    if (0 !== pt) {
        const e = new Date(pt + 2592e5),
            t = new Date;
        if (e - t > 0) {
            const t = setInterval(function() {
                const i = new Date,
                    o = Math.max(0, e - i),
                    n = Math.floor(o / 36e5),
                    a = Math.floor(o % 36e5 / 6e4),
                    s = Math.floor(o % 6e4 / 1e3);
                $("#switchUpdateTimeLeft").text(`Switch Update Time Left: ${String(n).padStart(2,"0")}h : ${String(a).padStart(2,"0")}m : ${String(s).padStart(2,"0")}s`), o <= 0 && (clearInterval(t), $("#switchUpdateTime").hide(), chrome.storage.local.remove("penaltySwitchChangeStartTime", function() {
                    $("#switchUpdateTime").hide(), rt = !1, pt = 0, $("#penaltySwitch").css("background", "#676767"), $("#penaltyToggle").css("transform", "translate(0px,0)"), "windows" === V && se ? (Gt = 1, qi()) : (Gt = 0, qi()), ee && (Ao(ee, "charge_penalty", !1), Eo(ee, "charge_penalty", !1)), ui()
                }), li("info", "Switch Status changed.")), $("#switchUpdateTime").show()
            }, 1e3);
            $("#removeSwitchButton").off("click").on("click", function() {
                $("#switchUpdateTime").hide(), $("#removeSwitchRequestPopup").hide(), pt = 0, clearInterval(t), chrome.storage.local.remove("penaltySwitchChangeStartTime"), "windows" === V && se ? (Gt = 1, qi()) : (Gt = 0, qi()), li("success", "Charge Penalty Switch Off Request Successfully Removed.")
            })
        } else chrome.storage.local.remove("penaltySwitchChangeStartTime"), $("#switchUpdateTime").hide(), rt = !1, pt = 0, $("#penaltySwitch").css("background", "#676767"), $("#penaltyToggle").css("transform", "translate(0px,0)"), ui(), "windows" === V && se ? (Gt = 1, qi()) : (Gt = 0, qi()), ee && (Ao(ee, "charge_penalty", !1), Eo(ee, "charge_penalty", !1))
    }
}

function Bo() {
    if (0 !== ut) {
        const e = new Date(ut + 864e5),
            t = new Date;
        if (e - t > 0) {
            const t = setInterval(function() {
                const i = new Date,
                    o = Math.max(0, e - i),
                    n = Math.floor(o / 36e5),
                    a = Math.floor(o % 36e5 / 6e4),
                    s = Math.floor(o % 6e4 / 1e3);
                $("#amountUpdateTimeLeft").text(`Amount Update Time Left: ${String(n).padStart(2,"0")}h : ${String(a).padStart(2,"0")}m : ${String(s).padStart(2,"0")}s`), o <= 0 && (clearInterval(t), chrome.storage.local.remove("penaltyAmountChangeInfo", function() {
                    $("#amountUpdateTime").hide(), $("#currentPenaltyAmount").html(ht), $("#dropdownMenu li").removeClass("selected"), $(`#dropdownMenu li[data-value='${ht}']`).addClass("selected"), dt = ht, ut = 0, fi()
                }), li("info", "Charge Penalty Amount changed.")), $("#amountUpdateTime").show()
            }, 1e3);
            $("#removeAmountButton").off("click").on("click", function() {
                $("#removeAmountRequestPopup").hide(), $("#amountUpdateTime").hide(), ut = 0, clearInterval(t), chrome.storage.local.remove("penaltyAmountChangeInfo"), li("success", "Amount Change Request Successfully Removed.")
            })
        } else $("#amountUpdateTime").hide(), dt = ht, ut = 0, fi(), chrome.storage.local.remove("penaltyAmountChangeInfo")
    }
}

function Po() {
    const e = $(".premium_pack.selected").data("type");
    switch ($(".category_purchase_button button").hide(), e) {
        case "developed":
            $("#getPremiumWithAllCategoriesDeveloped").show();
            break;
        case "developing":
            $("#getPremiumWithAllCategoriesDeveloping").show();
            break;
        case "bundle":
            $("#getAllCategories").show();
            break;
        case "gaming":
            $("#get_gaming_continue2").show();
            break;
        case "gambling":
            $("#get_gambling_continue2").show();
            break;
        case "dating":
            $("#get_dating_continue2").show();
            break;
        case "social":
            $("#get_social_continue2").show();
            break;
        default:
            console.log("Switch case not found")
    }
}

function To() {
    let e = "";
    e = I.includes(gt) ? "active" !== pe ? "premiumAndAllCategoryDeveloping" : "categoryBundleCards" : "active" !== pe ? "premiumAndAllCategoryDeveloped" : "categoryBundleCards";
    const t = $(`#${e}`);
    $(".premium_pack").removeClass("selected"), t.addClass("selected"), Po()
}

function Co(e) {
    qt.text(`$${(e*zt).toFixed(2)}`)
}

function Io(e) {
    Je = e,
        function(e) {
            let t = null,
                i = null,
                o = null;
            switch (e) {
                case "blockWebsiteLimit":
                default:
                    t = "Blocklist Website", i = "Blocklist", o = "Website";
                    break;
                case "blockKeywordLimit":
                    t = "Blocklist Keyword", i = "Blocklist", o = "Keyword";
                    break;
                case "whiteWebsiteLimit":
                    t = "Whitelist Website", i = "Whitelist", o = "Website";
                    break;
                case "whiteKeywordLimit":
                    t = "Whitelist Keyword", i = "Whitelist", o = "Keyword"
            }
            $("#itemName").html(t), $("#typeOfItem").html(i), $("#typeOfList").html(o), $("#typeOfItem2").html(i), $("#typeOfList2").html(o), An()
        }(Je)
}

function Ao(e, t, i) {
    return new Promise(o => {
        const n = {
            url: `${O}/api/v2/feb-26/switch-eta-jan26-f8y1h`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: e,
                category: t,
                state: i
            })
        };
        W(n, ee).then(function(e) {
            try {
                "success" === e.status ? o(!0) : o(!1)
            } catch {
                o(!1)
            }
        }).catch(function(e) {
            console.log("Error", e), 426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), o(!1)
        })
    })
}
async function Eo(e, t, i) {
    try {
        const o = {
                url: `${O}/api/v2/chrem/sync-delta-feb26-r8n1w`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: e,
                    platform: "chrome",
                    switches: [{
                        name: t,
                        status: i
                    }]
                })
            },
            n = await W(o, e);
        return "success" === n.status || (426 === n.status && $("#authErrorPop").show(), !1)
    } catch (e) {
        return console.log("Error", e), !1
    }
}
$(document).on("input", ".search_bar input", function() {
    clearTimeout(no);
    const e = $(this);
    no = setTimeout(function() {
        const t = e.val().trim().toLowerCase();
        if (!t) return;
        const i = oo.find(e => e.keywords.some(e => e.includes(t) || t.includes(e)));
        if (i) {
            const t = i.tabId.match(/\d+/)[0];
            "11" === t || "6" === t || ("8" === t && "active" === pe ? window.open("https://accounts.blockerx.net/chatbot", "_blank") : (ao(t), so(t))), e.val("")
        }
    }, 3e3)
}), (async () => {
    if (j && void 0 !== j)
        if ("prefrences" === j) ao(1), so(1);
        else if ("blocklist" === j) ao(2), so(2), "website" === G ? ($("#blockNav1").addClass("active_nav_item"), $("#blockNav2").removeClass("active_nav_item"), $("#addingWebsite").show(), $("#addingKeyword").hide()) : "keyword" === G && ($("#blockNav2").addClass("active_nav_item"), $("#blockNav1").removeClass("active_nav_item"), $("#addingWebsite").hide(), $("#addingKeyword").show());
    else if ("whitelist" === j) ao(3), so(3), "website" === G ? ($("#whiteNav1").addClass("active_nav_item"), $("#whiteNav2").removeClass("active_nav_item"), $("#addingWebsiteWhite").show(), $("#addingKeywordWhite").hide()) : "keyword" === G && ($("#whiteNav2").addClass("active_nav_item"), $("#whiteNav1").removeClass("active_nav_item"), $("#addingWebsiteWhite").hide(), $("#addingKeywordWhite").show());
    else if ("premium" === j) ao(4), so(4);
    else if ("stats" === j) ao(5), so(5);
    else if ("strict" === j) ao(13), so(13);
    else if ("resources" === j) {
        if (ao(9), so(9), "ebook" === G) $(".ebook_section").show(), $(".courseSection").hide(), $(".articleSection").hide(), $("#ebookSectionButton").addClass("activeSection"), $("#courseSectionButton, #articleSectionButton").removeClass("activeSection");
        else if ("course" === G) {
            $(".ebook_section").hide(), $("#page_loader").show();
            try {
                await Fo(), $(".courseSection").show()
            } catch (e) {
                console.error("Error fetching and rendering courses:", e)
            } finally {
                $("#page_loader").hide()
            }
            $(".articleSection").hide(), $("#courseSectionButton").addClass("activeSection"), $("#ebookSectionButton, #articleSectionButton").removeClass("activeSection")
        } else if ("article" === G) {
            $(".ebook_section").hide(), $(".courseSection").hide(), $("#page_loader").show();
            try {
                await No(), $(".articleSection").show()
            } catch (e) {
                console.error("Error fetching and rendering articles:", e)
            } finally {
                $("#page_loader").hide()
            }
            $("#articleSectionButton").addClass("activeSection"), $("#ebookSectionButton, #courseSectionButton").removeClass("activeSection")
        }
    } else "category" === j ? (ao(10), so(10)) : "ourProducts" === j ? (ao(12), so(12)) : "strictMode" === j && (ao(13), so(13))
})(), $("#rateUsButton").click(function() {
    window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self"), E("ProfilePopup", "click", "rate_us", ee), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "rate_us"
        }
    })
}), $("#helpAndSupportButton").click(function() {
    window.open("https://accounts.blockerx.net/chatbot", "_blank"), ci({
        category: "ProfilePopup",
        props: {
            key: "click",
            value: "support"
        }
    })
}), $("#downloadDesktop, #downloadDesktop2").click(function() {
    "windows" === V ? ($("#preventUninstallFirst").show(), E("Sidebar", "click", "blockerxWindowsButton"), ci({
        category: "Sidebar",
        props: {
            key: "click",
            value: "blockerxWindowsButton"
        }
    })) : (window.open("https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086", "_blank"), E("Sidebar", "click", "blockerxMacButton"), ci({
        category: "Sidebar",
        props: {
            key: "click",
            value: "blockerxMacButton"
        }
    }))
}), $("#redirectStrictFromDashboard, #redirectStrictFromDashboard2").on("click", function() {
    ao(13), so(13), E("Preferences", "click", "redirectStrictMode", ee), ci({
        category: "Preferences",
        props: {
            key: "click",
            value: "redirectStrictMode"
        }
    })
}), $("#redirectBlocklistFromDashboard, #redirectBlocklistFromDashboard2").on("click", function() {
    ao(2), so(2), E("Preferences", "click", "redirectBlocklist", ee), ci({
        category: "Preferences",
        props: {
            key: "click",
            value: "redirectBlocklist"
        }
    })
}), $("#redirectToPremium, #redirectToPremium2, #redirectToPremium3, #redirectToPremium4").on("click", function() {
    ao(4), so(4)
}), $("#redirectResources, #redirectResources2").on("click", function() {
    ao(9), so(9), "redirectResources" === this.id ? (E("Navbar", "click", "open_resources_tab", ee), ci({
        category: "Navbar",
        props: {
            key: "click",
            value: "open_resources_tab"
        }
    })) : (E("Preferences", "click", "redirectResources", ee), ci({
        category: "Preferences",
        props: {
            key: "click",
            value: "redirectResources"
        }
    }))
}), $("#redirectCoins").on("click", function() {
    !async function() {
        const e = await io();
        e?.result && ($(`#tab_${e.result}`).removeClass("active_tab"), $(`#tab_${e.result} .active_tab_indicator`).removeClass("active"), $(`#tab_${e.result} span`).removeClass("active_span"))
    }(), so(14), E("Navbar", "click", "open_coins_tab", ee), ci({
        category: "Navbar",
        props: {
            key: "click",
            value: "open_coins_tab"
        }
    })
}), $("#redirectCommunity, #redirectCommunityFromDashboard2, #redirectCommunityFromDashboard3").on("click", function() {
    ee ? window.open(`https://community.blockerx.net?authToken=${at}`, "_blank") : window.open("https://community.blockerx.net", "_blank"), "redirectCommunity" === this.id ? (E("Navbar", "click", "open_community_tab", ee), ci({
        category: "Navbar",
        props: {
            key: "click",
            value: "open_community_tab"
        }
    })) : (E("Preferences", "click", "redirectCommunity", ee), ci({
        category: "Preferences",
        props: {
            key: "click",
            value: "redirectCommunity"
        }
    }))
}), $("#redirectStats").on("click", function() {
    ao(5), so(5), E("Navbar", "click", "open_stats_tab", ee), ci({
        category: "Navbar",
        props: {
            key: "click",
            value: "open_stats_tab"
        }
    })
}), $(".tab_area").on("click", ".single_tab", function() {
    const e = $(this).attr("id").match(/\d+/)[0];
    "6" === e ? window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self") : "8" === e ? "active" === pe ? window.open("https://accounts.blockerx.net/chatbot", "_blank") : (ao(e), so(e)) : "11" === e ? ee ? window.open(`https://community.blockerx.net?authToken=${at}`, "_blank") : window.open("https://community.blockerx.net", "_blank") : (ao(e), so(e));
    E("Sidebar", "click", `tab_page_${e}`, ee), ci({
        category: "Sidebar",
        props: {
            key: "click",
            value: `tab_page_${e}`
        }
    })
}), $("#blockNav1").click(function() {
    $("#blockNav1").addClass("active_nav_item"), $("#blockNav2").removeClass("active_nav_item"), $("#addingWebsite").show(), $("#addingKeyword").hide(), E("Blocklist", "click", "websites_tab", ee), ci({
        category: "Blocklist",
        props: {
            key: "click",
            value: "websites_tab"
        }
    })
}), $("#blockNav2").click(function() {
    $("#blockNav2").addClass("active_nav_item"), $("#blockNav1").removeClass("active_nav_item"), $("#addingWebsite").hide(), $("#addingKeyword").show(), E("Blocklist", "click", "keywords_tab", ee), ci({
        category: "Blocklist",
        props: {
            key: "click",
            value: "keywords_tab"
        }
    })
}), $("#whiteNav1").click(function() {
    $("#whiteNav1").addClass("active_nav_item"), $("#whiteNav2").removeClass("active_nav_item"), $("#addingWebsiteWhite").show(), $("#addingKeywordWhite").hide(), E("Whitelist", "click", "websites_tab", ee), ci({
        category: "Whitelist",
        props: {
            key: "click",
            value: "websites_tab"
        }
    })
}), $("#whiteNav2").click(function() {
    $("#whiteNav2").addClass("active_nav_item"), $("#whiteNav1").removeClass("active_nav_item"), $("#addingWebsiteWhite").hide(), $("#addingKeywordWhite").show(), E("Whitelist", "click", "keywords_tab", ee), ci({
        category: "Whitelist",
        props: {
            key: "click",
            value: "keywords_tab"
        }
    })
}), $("#emailSwitch").click(function() {
    !rt || "windows" !== V || I.includes(gt) ? xe ? (ee ? $("#removeSentenceMethodDiv").show() : li("info", "Login to use this Feature"), E("Partner_flow", "click", "remove_long_sentence", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "remove_long_sentence"
        }
    })) : (ee && "present" !== oe ? $("#addPartnerPop").show() : ee ? ($o("REMOVE_PARTNER"), $("#submitOtpButton2").hide(), $("#submitOtpButton").show(), He ? $("#approvalMethod").show() : Ln()) : ee || li("info", "Login to use this Feature"), E("Partner_flow", "click", "adding_email_partner", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "adding_partner"
        }
    })) : li("info", "Turn Off Charge Penalty Accountability First.")
}), $("#pending_partner_state").click(function() {
    ee ? ($("#pending_partner_state").hide(), $("#added_partner_state").show(), oe = "present", hi()) : li("info", "Login to use this Feature")
}), $("#request_otp_button").click(function() {
    $("#approvalMethod").hide(), wo();
    const e = X || "unknown";
    E("PartnerFlow", "click", `request_otp_for_${e}`, ee), ci({
        category: "PartnerFlow",
        props: {
            key: "click",
            value: `request_otp_for_${e}`
        }
    })
}), $("#get_instant_approval_button").click(function() {
    X = fo(), Q = vo(), chrome.storage.local.set({
        instantApprovalStore: {
            reason: X,
            itemId: Q
        }
    }), E("InstantApproval", "click", X, ee), ci({
        category: "InstantApproval",
        props: {
            key: "click",
            value: X
        }
    }), I.includes(gt) ? window.open(Ct, "_self") : window.open(Tt, "_self")
}), $("#get_instant_approval_button2").click(function() {
    $("#approvalMethod2").hide(), X = fo(), Q = vo(), chrome.storage.local.set({
        instantApprovalStore: {
            reason: X,
            itemId: Q
        }
    }), E("InstantApproval", "click", X, ee), ci({
        category: "InstantApproval",
        props: {
            key: "click",
            value: X
        }
    }), I.includes(gt) ? window.open(Ct, "_self") : window.open(Tt, "_self")
}), $("#added_partner_state2").click(function() {
    ee ? ($o("REMOVE_PARTNER"), $("#submitOtpButton").hide(), $("#submitOtpButton2").show(), $("#removePartner2").hide(), He ? $("#approvalMethod").show() : wo()) : li("info", "Login to use this Feature"), E("Partner_flow", "click", "remove_email_partner", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "removing_partner"
        }
    })
}), $("#cancel_remove_partner").click(function() {
    $("#removePartner2").hide(), ci({
        category: "Partner Flow",
        props: {
            key: "close",
            value: "remove_partner_popup_close"
        }
    })
}), $("#closeRemovePartnerDiv").click(function() {
    $("#removePartner2").hide(), ci({
        category: "Partner Flow",
        props: {
            key: "close",
            value: "remove_partner_popup_close"
        }
    })
}), $("#added_partner_state").click(function() {
    ee ? ($o("REMOVE_PARTNER"), $("#submitOtpButton2").hide(), $("#submitOtpButton").show(), He ? $("#approvalMethod").show() : wo()) : li("info", "Login to use this Feature"), E("Partner_flow", "click", "remove_email_partner", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "removing_partner"
        }
    })
}), $("#addPartnerPopClose").click(function() {
    $("#addPartnerPop").hide(), ci({
        category: "Partner Flow",
        props: {
            key: "close",
            value: "adding_partner_popup_close"
        }
    })
}), $("#email1ForPartner").keyup(function() {
    const e = $("#email1ForPartner").val().trim(),
        t = $("#email2ForPartner").val().trim();
    nn(e) && nn(t) && e === t ? $("#submitForPartner").prop("disabled", !1) : $("#submitForPartner").prop("disabled", !0)
}), $("#email2ForPartner").keyup(function() {
    const e = $("#email1ForPartner").val().trim(),
        t = $("#email2ForPartner").val().trim();
    nn(e) && nn(t) && e === t ? $("#submitForPartner").prop("disabled", !1) : $("#submitForPartner").prop("disabled", !0)
}), $("#email2ForPartner").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#submitForPartner").prop("disabled") || $("#submitForPartner").click()
}), $("#submitForPartner").click(async function() {
    const e = $("#email1ForPartner").val().trim();
    if (e === te) li("info", "You cannot add yourself as Partner");
    else {
        const t = Math.floor(1e5 + 9e5 * Math.random());
        di(t), J = e, $("#partnerEmailAddress").html(J), X = "ADD_PARTNER";
        await lo(e, t, X) ? ($("#addPartnerPop").hide(), $("#otpInputContainer").show()) : (X = null, li("error", "Something went wrong, Please try again"))
    }
    E("Partner_flow", "click", "submit_partner_email", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "submit_partner"
        }
    })
}), $("#addOtpPopClose").click(function() {
    X = null, $("#addOtpPop").hide(), ci({
        category: "Partner Flow",
        props: {
            key: "close",
            value: "otp_window"
        }
    })
}), $("#otpContainerClose").click(function() {
    X = null, $("#otpInputContainer").hide(), ci({
        category: "Partner Flow",
        props: {
            key: "close",
            value: "otp_window"
        }
    })
}), $("#closeApprovalMethod").click(function() {
    X = null, $("#approvalMethod").hide(), ci({
        category: "Approval Method",
        props: {
            key: "close",
            value: "approval_window"
        }
    })
}), $("#otpContainer").on("input", ".otpInput", function() {
    const e = parseInt($(this).attr("maxlength"));
    $(this).val().length === e && $(this).next(".otpInput").focus()
}), $("#otpContainer").on("keydown", ".otpInput", function(e) {
    "Backspace" === e.key && 0 === $(this).val().length && $(this).prev(".otpInput").focus()
}), $("#otpInput").keyup(function() {
    6 === $("#otpInput").val().trim().length ? $("#submitForOtp").prop("disabled", !1) : $("#submitForOtp").prop("disabled", !0)
}), $("#submitOtpButton").click(function() {
    const e = ko(),
        t = parseInt(e.trim());
    t && t > 99999 && t < 1e6 ? chrome.storage.local.get("securityCode").then(e => {
        if (e.securityCode === t) switch (li("success", "OTP verified"), $(".otpInput").val(""), X) {
            case "ADD_PARTNER":
                co();
                break;
            case "REMOVE_PARTNER":
                ro();
                break;
            case "PORN_SWITCH_TURN_OFF":
                uo("porn");
                break;
            case "DAILY_REPORT_SWITCH_TURN_OFF":
                uo("daily_report");
                break;
            case "UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF":
                uo("uninstall_notification");
                break;
            case "SAFE_SEARCH_SWITCH_TURN_OFF":
                uo("safe_search");
                break;
            case "SHOW_NOTIFICATION_TURN_OFF":
                uo("show_notification");
                break;
            case "INSTANT_APPROVAL_TURN_ON":
                po("instant_approval");
                break;
            case "EMERGENCY_ACCESS_TURN_ON":
                po("emergency_access");
                break;
            case "BLOCK_IMAGE_SWITCH_TURN_OFF":
                uo("block_image");
                break;
            case "BLOCKLIST_SWITCH_TURN_OFF":
                uo("blocklist_switch");
                break;
            case "BLOCK_SOCIAL_MEDIA_OFF":
                uo("social_media_category");
                break;
            case "BLOCK_DATING_OFF":
                uo("dating_category");
                break;
            case "BLOCK_GAMBLING_OFF":
                uo("gambling_category");
                break;
            case "BLOCK_GAMING_OFF":
                uo("gaming_category");
                break;
            case "WHITELIST_SWITCH_TURN_ON":
                po("whitelist_switch");
                break;
            case "DELETE_BLOCK_WEBSITE_ITEM":
            case "DELETE_BLOCK_KEYWORD_ITEM":
                ho(Q), Q = null;
                break;
            case "ADD_WHITELIST_WEBSITE_ITEM":
                mo(), Q = null;
                break;
            case "ADD_WHITELIST_KEYWORD_ITEM":
                _o(), Q = null;
                break;
            case "TOGGLE_ITEM":
                Vt = !0, zo(Q), Q = null;
                break;
            case "UPDATE_STRICT_TIMER":
                ji(), X = null;
                break;
            case "LOGOUT_USER":
                tn(), X = null
        } else li("error", "Wrong OTP")
    }).catch(() => {
        li("error", "Invalid OTP")
    }) : li("error", "Invalid OTP"), E("Partner_flow", "click", "submit_otp", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "submit_otp"
        }
    })
}), $("#submitOtpButton2").click(function() {
    const e = ko(),
        t = parseInt(e.trim());
    t && t > 99999 && t < 1e6 ? chrome.storage.local.get("securityCode").then(e => {
        if (e.securityCode === t) {
            if ($(".otpInput").val(""), "REMOVE_PARTNER" === X) ro({
                currentAccountabilityStep: !0
            }), async function() {
                ee && (await Ao(ee, "long_sentence", !0), await Eo(ee, "long_sentence", !0));
                $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#longSentenceToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white");
                xe = !0, ui(), li("success", "Long Sentence Switch Turned On"), E("Switches", "click", "sentence_switch_turn_on", ee), ci({
                    category: "Switches",
                    props: {
                        key: "click",
                        value: "sentence_switch_turn_on"
                    }
                })
            }()
        } else li("error", "Wrong OTP")
    }).catch(() => {
        li("error", "Invalid OTP")
    }) : li("error", "Invalid OTP"), E("Partner_flow", "click", "submit_otp", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "submit_otp"
        }
    })
}), $("#confirmPenaltyOffCancel").click(function() {
    $("#confirmPenaltyTurnOff").hide(), E("Switches", "click", "cancelPenaltyConfirmOff", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "cancelPenaltyConfirmOff"
        }
    })
}), $("#confirmPenaltyOffButton").click(function() {
    $("#confirmPenaltyTurnOff").hide(), pt = Date.now(), chrome.storage.local.set({
        penaltySwitchChangeStartTime: Date.now()
    }), So(), E("Switches", "click", "confirm_charge_penalty_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "confirm_charge_penalty_turn_off"
        }
    })
}), $("#penaltySwitch").click(async function() {
    rt ? (0 === pt ? $("#confirmPenaltyTurnOff").show() : li("info", "A request to turn off the switch has already been received."), E("Switches", "click", "charge_penalty_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "charge_penalty_turn_off"
        }
    })) : xe ? (li("info", "Remove Sentence Accountability First."), E("Switches", "click", "penalty_on_with_sentence_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "penalty_on_with_sentence_on"
        }
    })) : "present" === oe && ie ? (li("info", "Remove Email Accountability First."), E("Switches", "click", "penalty_on_with_email_partner", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "penalty_on_with_email_partner"
        }
    })) : rt || (rt = !0, ee && (await Ao(ee, "charge_penalty", !0), await Eo(ee, "charge_penalty", !0)), $("#penaltySwitch").css("background", "rgba(11, 219, 0, 1)"), $("#penaltyToggle").css("transform", "translate(15px,0)"), "windows" !== V ? (Gt = 2, qi()) : (Gt = 1, qi()), $("#congratulationsPopup").show(), ui(), E("Switches", "click", "charge_penalty_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "charge_penalty_on"
        }
    }))
}), $("#confirmPenaltyAmountReduce").click(function() {
    const e = $("#confirmPenaltyAmountChange").data("selected-value");
    $("#confirmPenaltyAmountChange").hide(), ht = e, ut = Date.now(), $("#amountUpdateTime").show(), chrome.storage.local.set({
        penaltyAmountChangeInfo: {
            penaltyAmountChangeStartTime: Date.now(),
            pendingPenaltyAmount: ht
        }
    }), Bo(), li("success", "The amount will update after the wait time of 24 hours"), E("PenaltyApproval", "click", "amountDecreseConfirmed", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "amountDecreseConfirmed"
        }
    })
}), $("#penaltyReduceCancel").click(function() {
    $("#confirmPenaltyAmountChange").hide(), E("PenaltyApproval", "click", "cancelAmountDecrese", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "cancelAmountDecrese"
        }
    })
}), $("#dropdownMenu li").click(function() {
    ! function(e) {
        const t = parseInt(e.slice(1)),
            i = parseInt(dt.slice(1));
        t !== i && (0 === ut ? t > i ? (dt = e, fi(), $(".penaltyAmountValue").text(e), $("#dropdownMenu li").removeClass("selected"), $(`#dropdownMenu li[data-value='${e}']`).addClass("selected"), $("#dropdownMenu").hide(), E("PenaltyApproval", "click", "amountIncreased", ee), ci({
            category: "PenaltyApproval",
            props: {
                key: "click",
                value: "amountIncreased"
            }
        })) : t < i ? ($("#dropdownMenu").hide(), $("#confirmPenaltyAmountChange").data("selected-value", e).show(), E("PenaltyApproval", "click", "amountDecreseConfirmation", ee), ci({
            category: "PenaltyApproval",
            props: {
                key: "click",
                value: "amountDecreseConfirmation"
            }
        })) : li("info", "You must wait for 24 hours to reduce the penalty amount.") : li("info", "You already have a active change request. Kindly delete that first"))
    }($(this).data("value"))
}), $("#payPenaltyButton").click(function() {
    const e = {
        $5: It.penaltyCharge_5,
        $10: It.penaltyCharge_10,
        $25: It.penaltyCharge_25,
        $60: It.penaltyCharge_60,
        $100: It.penaltyCharge_100
    } [dt];
    e ? window.open(e, "_self") : alert("Invalid penalty amount selected."), $("#payPenaltyPopup").hide(), X = fo(), Q = vo(), chrome.storage.local.set({
        penaltyApprovalStore: {
            reason: X,
            itemId: Q
        }
    }), E("PenaltyApproval", "click", X, ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: X
        }
    })
}), $("#payPenaltyCancelButton").click(function() {
    $("#payPenaltyPopup").hide(), E("PenaltyApproval", "click", "cancelPayment", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "cancelPayment"
        }
    })
}), $(".penaltyDropdown").click(function() {
    rt && ($("#dropdownMenu").toggle(), E("PenaltyApproval", "click", "dropdownToggle", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "dropdownToggle"
        }
    }))
}), $(document).click(function(e) {
    $(e.target).closest(".penaltyAmount").length || $("#dropdownMenu").hide()
}), $("#payPenaltyCancelButton").click(function() {
    $("#payPenaltyPopup").hide(), E("PenaltyApproval", "click", "cancelPayment", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "cancelPayment"
        }
    })
}), $("#payPenaltyButton").click(function() {
    $("#payPenaltyPopup").hide(), X = fo(), Q = vo(), chrome.storage.local.set({
        penaltyApprovalStore: {
            reason: X,
            itemId: Q
        }
    }), E("PenaltyApproval", "click", X, ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: X
        }
    })
}), $("#blockerxAndroidButton").click(function() {
    window.open("https://play.google.com/store/apps/details?id=io.funswitch.blocker", "_blank"), E("OurProducts", "click", "blockerxAndroidCTA"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "blockerxAndroidCTA"
        }
    })
}), $("#blockerProButton").click(function() {
    window.open("https://apps.apple.com/in/app/blockerx-pro-app-blocker/id6462085247", "_blank"), E("OurProducts", "click", "blockerProButton"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "blockerProButton"
        }
    })
}), $("#zenzeAndroidButton").click(function() {
    window.open("https://play.google.com/store/apps/details?id=org.atmana.zenze", "_blank"), E("OurProducts", "click", "zenzeAndroidButton"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "zenzeAndroidButton"
        }
    })
}), $("#websiteBlockerAndroid").click(function() {
    window.open("https://play.google.com/store/apps/details?id=org.atmana.websiteblocker", "_blank"), E("OurProducts", "click", "websiteBlockerAndroid"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "websiteBlockerAndroid"
        }
    })
}), $("#zenzeIOSButton").click(function() {
    window.open("https://apps.apple.com/in/app/zenze-app-time-limit/id6447419790", "_blank"), E("OurProducts", "click", "zenzeIOSButton"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "zenzeIOSButton"
        }
    })
}), $("#websiteBlockerIOS").click(function() {
    window.open("https://apps.apple.com/us/app/website-blocker-block-sites/id6741067501", "_blank"), E("OurProducts", "click", "websiteBlockerIOS"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "websiteBlockerIOS"
        }
    })
}), $("#blockerxMacButton").click(function() {
    window.open("https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086", "_blank"), E("OurProducts", "click", "blockerxMacButton"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "blockerxMacButton"
        }
    })
}), $("#blockerxWindowsButton").click(function() {
    window.open("https://getpremium.blockerx.net/desktop-app/windows", "_blank"), E("OurProducts", "click", "blockerxWindowsButton"), ci({
        category: "OurProducts",
        props: {
            key: "click",
            value: "blockerxWindowsButton"
        }
    })
}), $("#block_gaming_switch, #block_gaming_switch2, #block_gaming_switch3").click(function() {
    We = !0, $("#gaming_block_on").show(), $("#end_gaming_block").show(), $("#end_gaming_block2").show(), $("#end_gaming_block3").show(), $("#gaming_subscribed").show(), $("#gaming_price").hide(), $("#get_now_gaming").hide(), $("#get_now_gaming2").hide(), $("#block_gaming_switch").hide(), $("#block_gaming_switch2").hide(), $("#block_gaming_switch3").hide(), pi(), E("CategoryBlocking", "click", "block_gaming_on", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_gaming_on"
        }
    })
}), $("#end_gaming_block, #end_gaming_block2, #end_gaming_block3").click(function() {
    $o("BLOCK_GAMING_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (We = !1, $("#gaming_price").hide(), $("#gaming_block_on").hide(), $("#get_now_gaming").hide(), $("#get_now_gaming2").hide(), $("#end_gaming_block").hide(), $("#end_gaming_block2").hide(), $("#end_gaming_block3").hide(), $("#gaming_subscribed").show(), $("#block_gaming_switch").show(), $("#block_gaming_switch2").show(), $("#block_gaming_switch3").show(), pi(), E("CategoryBlocking", "click", "block_gaming_off", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_gaming_off"
        }
    }))
}), $("#block_gambling_switch, #block_gambling_switch2, #block_gambling_switch3").click(function() {
    Me = !0, $("#gambling_block_on").show(), $("#end_gambling_block").show(), $("#end_gambling_block2").show(), $("#end_gambling_block3").show(), $("#gambling_subscribed").show(), $("#gambling_price").hide(), $("#get_now_gambling").hide(), $("#get_now_gambling2").hide(), $("#block_gambling_switch").hide(), $("#block_gambling_switch2").hide(), $("#block_gambling_switch3").hide(), pi(), E("CategoryBlocking", "click", "block_gambling_on", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_gambling_on"
        }
    })
}), $("#end_gambling_block, #end_gambling_block2, #end_gambling_block3").click(function() {
    $o("BLOCK_GAMBLING_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (Me = !1, $("#gambling_price").hide(), $("#gambling_block_on").hide(), $("#get_now_gambling").hide(), $("#get_now_gambling2").hide(), $("#end_gambling_block").hide(), $("#end_gambling_block2").hide(), $("#end_gambling_block3").hide(), $("#gambling_subscribed").show(), $("#block_gambling_switch").show(), $("#block_gambling_switch2").show(), $("#block_gambling_switch3").show(), pi(), E("CategoryBlocking", "click", "block_gambling_off", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_gambling_off"
        }
    }))
}), $("#block_dating_switch, #block_dating_switch2, #block_dating_switch3").click(function() {
    Oe = !0, $("#dating_block_on").show(), $("#end_dating_block").show(), $("#end_dating_block2").show(), $("#end_dating_block3").show(), $("#dating_subscribed").show(), $("#dating_price").hide(), $("#get_now_dating").hide(), $("#get_now_dating2").hide(), $("#block_dating_switch").hide(), $("#block_dating_switch2").hide(), $("#block_dating_switch3").hide(), pi(), E("CategoryBlocking", "click", "block_dating_on", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_dating_on"
        }
    })
}), $("#end_dating_block, #end_dating_block2, #end_dating_block3").click(function() {
    $o("BLOCK_DATING_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (Oe = !1, $("#dating_price").hide(), $("#dating_block_on").hide(), $("#get_now_dating").hide(), $("#get_now_dating2").hide(), $("#end_dating_block").hide(), $("#end_dating_block2").hide(), $("#end_dating_block3").hide(), $("#dating_subscribed").show(), $("#block_dating_switch").show(), $("#block_dating_switch2").show(), $("#block_dating_switch3").show(), pi(), E("CategoryBlocking", "click", "block_dating_off", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_dating_off"
        }
    }))
}), $("#block_social_switch, #block_social_switch2, #block_social_switch3").click(function() {
    Fe = !0, $("#social_block_on").show(), $("#end_social_block").show(), $("#end_social_block2").show(), $("#end_social_block3").show(), $("#social_subscribed").show(), $("#social_price").hide(), $("#get_now_social").hide(), $("#get_now_social2").hide(), $("#block_social_switch").hide(), $("#block_social_switch2").hide(), $("#block_social_switch3").hide(), pi(), E("CategoryBlocking", "click", "block_social_on", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_social_on"
        }
    })
}), $("#end_social_block, #end_social_block2, #end_social_block3").click(function() {
    $o("BLOCK_SOCIAL_MEDIA_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (Fe = !1, $("#social_price").hide(), $("#social_block_on").hide(), $("#get_now_social").hide(), $("#get_now_social2").hide(), $("#end_social_block").hide(), $("#end_social_block2").hide(), $("#end_social_block3").hide(), $("#social_subscribed").show(), $("#block_social_switch").show(), $("#block_social_switch2").show(), $("#block_social_switch3").show(), pi(), E("CategoryBlocking", "click", "block_social_off", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "block_social_off"
        }
    }))
}), $("#closeCategoryPaymentBox").click(function() {
    $("#categoryPaymentConfirmation").hide(), $("#gaming_category_detail").hide(), $("#gambling_category_detail").hide(), $("#dating_category_detail").hide(), $("#social_category_detail").hide(), E("CategoryBlocking", "click", "closeCategoryPaymentBox", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "closeCategoryPaymentBox"
        }
    })
}), $("#get_now_gaming, #get_now_gaming2").click(function() {
    ee ? ("active" !== Ne && "active" !== De && "active" !== Re && "active" !== Ue ? (To(), $("#dating_card").hide(), $("#gambling_card").hide(), $("#social_card").hide(), $("#gaming_card").show(), $("#categoryPaymentOptions").show()) : ($("#categoryPaymentConfirmation").show(), $("#gaming_category_detail").show()), E("CategoryBlocking", "click", "getGaming", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getGaming"
        }
    })) : ($("#loginPop").show(), E("CategoryBlocking", "click", "getGamingNonLoggedIn", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getGamingNonLoggedIn"
        }
    }))
}), $("#get_now_gambling, #get_now_gambling2").click(function() {
    ee ? ("active" !== Ne && "active" !== De && "active" !== Re && "active" !== Ue ? (To(), $("#dating_card").hide(), $("#gaming_card").hide(), $("#social_card").hide(), $("#gambling_card").show(), $("#categoryPaymentOptions").show()) : ($("#categoryPaymentConfirmation").show(), $("#gambling_category_detail").show()), E("CategoryBlocking", "click", "getGambling", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getGambling"
        }
    })) : ($("#loginPop").show(), E("CategoryBlocking", "click", "getGamblingNonLoggedIn", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getGamblingNonLoggedIn"
        }
    }))
}), $("#get_now_dating, #get_now_dating2").click(function() {
    ee ? ("active" !== Ne && "active" !== De && "active" !== Re && "active" !== Ue ? (To(), $("#gaming_card").hide(), $("#gambling_card").hide(), $("#social_card").hide(), $("#dating_card").show(), $("#categoryPaymentOptions").show()) : ($("#categoryPaymentConfirmation").show(), $("#dating_category_detail").show()), E("CategoryBlocking", "click", "getDating", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getDating"
        }
    })) : ($("#loginPop").show(), E("CategoryBlocking", "click", "getDatingNonLoggedIn", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getDatingNonLoggedIn"
        }
    }))
}), $("#get_now_social, #get_now_social2").click(function() {
    ee ? ("active" !== Ne && "active" !== De && "active" !== Re && "active" !== Ue ? (To(), $("#dating_card").hide(), $("#gambling_card").hide(), $("#gaming_card").hide(), $("#social_card").show(), $("#categoryPaymentOptions").show()) : ($("#categoryPaymentConfirmation").show(), $("#social_category_detail").show()), E("CategoryBlocking", "click", "getSocial", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "getSocial"
        }
    })) : ($("#loginPop").show(), E("CategoryBlocking", "click", "getSocialNonLoggedIn", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "geSocialNonLoggedIn"
        }
    }))
}), $("#closeCategoryPayment").click(function() {
    $("#categoryPaymentOptions").hide(), E("CategoryBlocking", "click", "closeCategoryPayment", ee), ci({
        category: "CategoryBlocking",
        props: {
            key: "click",
            value: "closeCategoryPayment"
        }
    })
}), $(".premium_pack").on("click", function() {
    $(".premium_pack").removeClass("selected"), $(this).addClass("selected"), Po()
}), $("#closeAllowInIncognito").click(function() {
    $("#incognitoModeOnPopup").hide()
}), $("#turnOnAllowInIncognito").click(function() {
    $("#incognitoModeOnPopup").hide(), chrome.tabs.create({
        url: `chrome://extensions/?id=${chrome.runtime.id}`
    }), E("Switches", "click", "incognito_switch_from_popup", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "incognito_switch_from_popup"
        }
    })
}), $("#closeIncreaseLimitPopup").click(function() {
    $("#increaseListLimitPopup").hide()
}), $("#closeSetItemLimit").click(function() {
    $("#setItemLimit").hide()
}), $("#incrementItemBtn").click(function() {
    let e = parseInt(Yt.text(), 10);
    e < Jt && (e += 1, Yt.text(e), Co(e))
}), $("#decreamentItemBtn").click(function() {
    let e = parseInt(Yt.text(), 10);
    e > 1 && (e -= 1, Yt.text(e), Co(e))
}), Co(parseInt(Yt.text(), 10)), $("#increaseLimitButton").click(function() {
    Co(1), $("#itemQuantity").text(1), $("#setItemLimit").show(), $("#increaseListLimitPopup").hide()
}), $("#getPremiumFromIncreaseLimit1").click(function() {
    Xo("premium_redirect_increase_limit_popup1"), $(".blocklist_modal").hide(), $("#increaseListLimitPopup").hide()
}), $("#getPremiumFromIncreaseLimit2").click(function() {
    Xo("premium_redirect_increase_limit_popup2"), $("#setItemLimit").hide()
}), $("#getItemsBtn").click(function() {
    const e = parseInt(Yt.text(), 10);
    chrome.storage.local.set({
        increaseLimitStore: {
            limitIncreasedFor: Je,
            increaseLimit: e
        }
    }), async function(e) {
        try {
            const t = {
                    url: `${O}/api/v2/chrem/payment-theta-feb26-b4x7s`,
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${Y}`,
                        "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                    },
                    data: JSON.stringify({
                        itemQuantity: e
                    })
                },
                i = await W(t, ee);
            i.url && (window.location.href = i.url)
        } catch (e) {
            console.log("AJAX request failed:", e)
        }
    }(e), E("Increase_Item_Limit", "click", "generate_payment_link", ee), ci({
        category: "Increase_Item_Limit",
        props: {
            key: "click",
            value: "generate_payment_link"
        }
    })
}), $("#deleteAmountRequest").click(function() {
    $("#removeAmountRequestPopup").show(), E("PenaltyApproval", "click", "delete_amount_request", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "delete_amount_request"
        }
    })
}), $("#removeAmountCancelButton").click(function() {
    $("#removeAmountRequestPopup").hide(), E("PenaltyApproval", "click", "cancel_delete_amount_request", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "cancel_delete_amount_request"
        }
    })
}), $("#deleteSwitchRequest").click(function() {
    $("#removeSwitchRequestPopup").show(), E("PenaltyApproval", "click", "delete_switch_off_request", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "delete_switch_off_request"
        }
    })
}), $("#removeSwitchCancelButton").click(function() {
    E("PenaltyApproval", "click", "cancel_delete_switch_off_request", ee), ci({
        category: "PenaltyApproval",
        props: {
            key: "click",
            value: "cancel_delete_switch_off_request"
        }
    })
}), $("#adultSwitch").click(async function() {
    z ? ($o("PORN_SWITCH_TURN_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "adult_switch", !1), $("#adultToggle").css("transform", "translate(0px,0)"), $("#adultToggle").css("background", "#ffffff"), $("#adultSwitch").css("background", "#698C94"), $(".switch_area").css("background", "#000000"), z = !1, ui()), E("Sidebar", "click", "porn_switch_off", ee), ci({
        category: "Sidebar",
        props: {
            key: "click",
            value: "porn_switch_off"
        }
    })) : (ee && await Eo(ee, "adult_switch", !0), $("#adultToggle").css("transform", "translate(20px,0)"), $("#adultToggle").css("background", "#1F8A70"), $("#adultSwitch").css("background", "#ffffff"), $(".switch_area").css("background", "#1F8A70"), z = !0, ui(), E("Sidebar", "click", "porn_switch_on", ee), ci({
        category: "Sidebar",
        props: {
            key: "click",
            value: "porn_switch_on"
        }
    }))
}), $("#blockListSwitch").click(async function() {
    Ee ? ($o("BLOCKLIST_SWITCH_TURN_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "blocklist_switch", !1), $("#blockListToggle").css("transform", "translate(0px, 0)"), $("#blockListToggle").css("background", "#ffffff"), $("#blockListSwitch").css("background", "#698C94"), $("#blockListStatusp").text("Blocklist Disabled"), Ee = !1, ui()), E("Sidebar", "click", "blocklist_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "blocklist_switch_off"
        }
    })) : (ee && await Eo(ee, "blocklist_switch", !0), $("#blockListToggle").css("transform", "translate(29px, 0)"), $("#blockListToggle").css("background", "#ffffff"), $("#blockListSwitch").css("background", "rgba(1, 196, 14, 1)"), $("#blockListStatusp").text("Blocklist Enabled"), Ee = !0, ui(), E("Switches", "click", "blocklist_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "blocklist_switch_on"
        }
    }))
}), $("#whiteListSwitch").click(async function() {
    Le ? (ee && await Eo(ee, "whitelist_switch", !1), $("#whiteListToggle").css("transform", "translate(0px, 0)"), $("#whiteListToggle").css("background", "#ffffff"), $("#whiteListSwitch").css("background", "#698C94"), $("#whiteListStatusp").text("Whitelist Disabled"), Le = !1, ui(), E("Switches", "click", "whitelist_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "whitelist_switch_off"
        }
    })) : ($o("WHITELIST_SWITCH_TURN_ON"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "whitelist_switch", !0), $("#whiteListToggle").css("transform", "translate(29px, 0)"), $("#whiteListToggle").css("background", "#ffffff"), $("#whiteListSwitch").css("background", "#3BB850"), $("#whiteListStatusp").text("Whitelist Enabled"), Le = !0, ui()), E("Switches", "click", "whitelist_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "whitelist_switch_on"
        }
    }))
}), $("#longSentenceSwitch").click(async function() {
    "present" === oe && ie ? $("#removePartner2").show() : rt && "windows" === V && !I.includes(gt) ? li("info", "Turn Off Charge Penalty Accountability First.") : xe ? ($o("LONG_SENTENCE_SWITCH_TURN_OFF"), $("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), He ? $("#approvalMethod2").show() : Ln()) : xe || (ee && (await Ao(ee, "long_sentence", !0), await Eo(ee, "long_sentence", !0)), $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#longSentenceToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white"), xe = !0, $("#longSentenceMethod").hide(), ui(), "windows" !== V ? (Gt = 2, qi()) : (Gt = 1, qi()), $("#congratulationsPopup").show(), E("Switches", "click", "sentence_switch_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "sentence_switch_turn_on"
        }
    }))
}), $("#closeApprovalMethod2").click(function() {
    $("#approvalMethod2").hide()
}), $("#turnOnSentenceSwitch").click(async function() {
    "present" === oe && ie ? ($("#submitOtpButton2").show(), $("#submitOtpButton").hide(), $("#turnOnSentenceDiv").hide(), $o("REMOVE_PARTNER"), He ? ($("#turnOnSentenceDiv").hide(), $("#removePartner2").show()) : Ln()) : (ee && (await Ao(ee, "long_sentence", !0), await Eo(ee, "long_sentence", !0)), $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#longSentenceToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white"), xe = !0, ui(), li("success", "Long Sentence Switch Turned On"), E("Switches", "click", "sentence_switch_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "sentence_switch_turn_on"
        }
    }))
}), $("#closeSentenceMethod").click(function() {
    $("#longSentenceMethod").hide(), E("Partner_flow", "click", "close_sentence_method_popup", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "close_sentence_method_popup"
        }
    })
}), $("#dailyReportSwitch").click(async function() {
    if (ne && "active" === pe) {
        if ($o("DAILY_REPORT_SWITCH_TURN_OFF"), Yi() && "present" === oe && ie) He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
        else if (Yi() && xe) He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln();
        else if (Yi() && rt && !I.includes(gt) && "windows" === V) $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
        else {
            const e = await Ao(ee, "daily_report", !1);
            await Eo(ee, "daily_report", !1), e ? ($("#dailyReportToggle").css("transform", "translate(0px,0)"), $("#dailyReportSwitch").css("background", "#676767"), $("#daily_report_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#dailyReportToggle").css("background", "rgba(38, 105, 151, 1)"), $("#dailyReportSwitch").css("background", "white")), ne = !1, ui()) : li("error", "Something went wrong! Please try again")
        }
        E("Switches", "click", "daily_report_switch_off", ee), ci({
            category: "Switches",
            props: {
                key: "click",
                value: "daily_report_switch_off"
            }
        })
    } else if ("active" === pe) {
        const e = await Ao(ee, "daily_report", !0);
        await Eo(ee, "daily_report", !0), e ? ($("#dailyReportToggle").css("transform", "translate(15px,0)"), $("#dailyReportSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#dailyReportToggle").css("background", "white"), ne = !0, ui()) : li("error", "Something went wrong! Please try again"), E("Switches", "click", "daily_report_switch_on", ee), ci({
            category: "Switches",
            props: {
                key: "click",
                value: "daily_report_switch_on"
            }
        })
    } else li("info", "Purchase Premium to get this Feature"), E("Switches", "click", "daily_report_switch_free", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "daily_report_switch_free"
        }
    })
}), $("#uninstallSwitch").click(async function() {
    if (ae && "active" === pe) {
        if ($o("UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF"), Yi() && "present" === oe && ie) He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
        else if (Yi() && xe) He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln();
        else if (Yi() && rt && !I.includes(gt) && "windows" === V) $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
        else {
            const e = await Ao(ee, "uninstall_notification", !1);
            await Eo(ee, "uninstall_notification", !1), e ? ($("#uninstallToggle").css("transform", "translate(0px,0)"), $("#uninstallSwitch").css("background", "#676767"), $("#uninstall_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#uninstallToggle").css("background", "rgba(38, 105, 151, 1)"), $("#uninstallSwitch").css("background", "white")), ae = !1, ui()) : li("error", "Something went wrong! Please try again")
        }
        E("Switches", "click", "uninstall_notification_switch_off", ee), ci({
            category: "Switches",
            props: {
                key: "click",
                value: "uninstall_notification_switch_off"
            }
        })
    } else if ("active" === pe) {
        const e = await Ao(ee, "uninstall_notification", !0);
        await Eo(ee, "uninstall_notification", !0), e ? ($("#uninstallToggle").css("transform", "translate(15px,0)"), $("#uninstallSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#uninstallToggle").css("background", "white"), ae = !0, ui()) : li("error", "Something went wrong! Please try again"), E("Switches", "click", "uninstall_notification_switch_on", ee), ci({
            category: "Switches",
            props: {
                key: "click",
                value: "uninstall_notification_switch_on"
            }
        })
    } else li("info", "Purchase Premium to get this Feature"), E("Switches", "click", "uninstall_notification_switch_free", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "uninstall_notification_switch_free"
        }
    })
}), $("#incognitoSwitch").click(function() {
    chrome.tabs.create({
        url: `chrome://extensions/?id=${chrome.runtime.id}`
    }), E("Switches", "click", "incognito_switch", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "incognito_switch"
        }
    })
}), $("#safeSearchSwitch").click(async function() {
    le ? ($o("SAFE_SEARCH_SWITCH_TURN_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "safe_search", !1), $("#safeSearchToggle").css("transform", "translate(0px,0)"), $("#safeSearchSwitch").css("background", "#676767"), $("#safe_search_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#safeSearchToggle").css("background", "rgba(38, 105, 151, 1)"), $("#safeSearchSwitch").css("background", "white")), le = !1, ui()), E("Switches", "click", "safe_search_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "safe_search_switch_off"
        }
    })) : (ee && await Eo(ee, "safe_search", !0), $("#safeSearchToggle").css("transform", "translate(15px,0)"), $("#safeSearchSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#safeSearchToggle").css("background", "white"), le = !0, ui(), E("Switches", "click", "safe_search_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "safe_search_switch_on"
        }
    }))
}), $("#showNotificationSwitch").click(async function() {
    Ke ? ($o("SHOW_NOTIFICATION_TURN_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "show_notification", !1), $("#showNotificationToggle").css("transform", "translate(0px,0)"), $("#showNotificationSwitch").css("background", "#676767"), $("#show_notification_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#showNotificationToggle").css("background", "rgba(38, 105, 151, 1)"), $("#showNotificationSwitch").css("background", "white")), Ke = !1, ui()), E("Switches", "click", "show_notification_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "show_notification_switch_off"
        }
    })) : (ee && await Eo(ee, "show_notification", !0), $("#showNotificationToggle").css("transform", "translate(15px,0)"), $("#showNotificationSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#showNotificationToggle").css("background", "white"), Ke = !0, ui(), E("Switches", "click", "show_notification_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "show_notification_switch_on"
        }
    }))
}), $("#instantApprovalSwitch").click(async function() {
    He ? (ee && await Eo(ee, "instant_approval", !1), $("#instantApprovalToggle").css("transform", "translate(0px,0)"), $("#instantApprovalSwitch").css("background", "#676767"), $("#instant_approval_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#instantApprovalToggle").css("background", "rgba(38, 105, 151, 1)"), $("#instantApprovalSwitch").css("background", "white")), He = !1, ui(), E("Switches", "click", "instant_approval_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "instant_approval_switch_off"
        }
    })) : ($o("INSTANT_APPROVAL_TURN_ON"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : (ee && await Eo(ee, "instant_approval", !0), $("#instantApprovalToggle").css("transform", "translate(15px,0)"), $("#instantApprovalSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#instantApprovalToggle").css("background", "white"), He = !0, ui()), E("Switches", "click", "instant_approval_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "instant_approval_switch_on"
        }
    }))
}), $("#emergencyAccessSwitch").click(async function() {
    je ? (ee && await Eo(ee, "emergency_access", !1), $("#emergencyAccessToggle").css("transform", "translate(0px,0)"), $("#emergencyAccessSwitch").css("background", "#676767"), $("#emergency_access_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#emergencyAccessToggle").css("background", "rgba(38, 105, 151, 1)"), $("#emergencyAccessSwitch").css("background", "white")), je = !1, ui(), E("Switches", "click", "emergency_access_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "emergency_access_switch_off"
        }
    })) : ($o("EMERGENCY_ACCESS_TURN_ON"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "emergency_access", !0), $("#emergencyAccessToggle").css("transform", "translate(15px,0)"), $("#emergencyAccessSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#emergencyAccessToggle").css("background", "white"), je = !0, ui()), E("Switches", "click", "emergency_access_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "emergency_access_switch_on"
        }
    }))
}), $("#blockIncognitoSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode2").show(), Xe ? ($("#preventUninstallFirst").show(), E("Switches", "click", "block_incognito_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_incognito_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "block_incognito_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_incognito_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "block_incognito_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_incognito_not_logged_in"
        }
    }))
}), $("#vpnFilterSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode3").show(), Qe ? ($("#preventUninstallFirst").show(), E("Switches", "click", "vpn_filter_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "vpn_filter_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "vpn_filter_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "vpn_filter_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "vpn_filter_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "vpn_filter_not_logged_in"
        }
    }))
}), $("#unsupportedBrowserSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode4").show(), et ? ($("#preventUninstallFirst").show(), E("Switches", "click", "unsupported_browser_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "unsupported_browser_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "unsupported_browser_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "unsupported_browser_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "unsupported_browser_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "unsupported_browser_not_logged_in"
        }
    }))
}), $("#blockGuestModeSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode5").show(), tt ? ($("#preventUninstallFirst").show(), E("Switches", "click", "block_guest_mode_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_guest_mode_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "block_guest_mode_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_guest_mode_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "block_guest_mode_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_guest_mode_not_logged_in"
        }
    }))
}), $("#blockEmulatorsSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode6").show(), it ? ($("#preventUninstallFirst").show(), E("Switches", "click", "block_emulators_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_emulators_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "block_emulators_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_emulators_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "block_emulators_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_emulators_not_logged_in"
        }
    }))
}), $("#blockProfileSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode7").show(), it ? ($("#preventUninstallFirst").show(), E("Switches", "click", "block_emulators_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_emulators_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "block_emulators_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_emulators_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "block_emulators_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_emulators_not_logged_in"
        }
    }))
}), $("#preventUninstallSwitch").click(function() {
    ee ? ($("#showPreventUninstallCode").show(), se ? ($("#preventUninstallFirst").show(), E("Switches", "click", "prevent_uninstall_turn_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "prevent_uninstall_turn_off"
        }
    })) : ($("#preventUninstallFirst").show(), E("Switches", "click", "prevent_uninstall_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "prevent_uninstall_turn_on"
        }
    }))) : (li("info", "Login to use this Feature"), E("Switches", "click", "prevent_uninstall_not_logged_in", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "prevent_uninstall_not_logged_in"
        }
    }))
}), $("#strictSetTimeBtn").click(function() {
    const e = $("#strictStartTime").val(),
        t = $("#strictEndTime").val();
    if (Ti(t) <= Ti(e)) return void li("info", "Start time cannot be greater or equal to end time");
    const i = $(".dayPill.active").map(function() {
        return $(this).data("day")
    }).get();
    if ($o("UPDATE_STRICT_TIMER"), Zt && "present" === oe && ie) Zi(e, t, i), He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
    else if (Zt && xe) Zi(e, t, i), He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln();
    else if (Zt && rt && !I.includes(gt) && "windows" === V) Zi(e, t, i), $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
    else {
        if (!e || !t) return void li("info", "Please select both start and end times.");
        if (e >= t) return void li("info", "End time must be after start time.");
        E("StrictMode", "click", "save_strict_schedule", ee), ci({
            category: "StrictMode",
            props: {
                key: "click",
                value: "save_strict_schedule"
            }
        }), Gi(e, t, i)
    }
}), $("#blockImageSwitch").click(async function() {
    ce && "active" === pe ? ($o("BLOCK_IMAGE_SWITCH_TURN_OFF"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : (ee && await Eo(ee, "block_image", !1), $("#blockImageToggle").css("transform", "translate(0px,0)"), $("#blockImageSwitch").css("background", "#676767"), $("#block_image_switch_box").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#blockImageToggle").css("background", "rgba(38, 105, 151, 1)"), $("#blockImageSwitch").css("background", "white")), ce = !1, ui()), E("Switches", "click", "block_Image_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_Image_switch_off"
        }
    })) : "active" === pe ? (ee && await Eo(ee, "block_image", !0), $("#blockImageToggle").css("transform", "translate(15px,0)"), $("#blockImageSwitch").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && $("#blockImageToggle").css("background", "white"), ce = !0, ui(), E("Switches", "click", "block_Image_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_Image_switch_on"
        }
    })) : (li("info", "Purchase Premium to get this Feature"), E("Switches", "click", "block_Image_switch_free", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "block_Image_switch_free"
        }
    }))
});
let Lo = 0;
const xo = $(".top_sliding_banner");
let Wo = null;

function Mo() {
    xo.eq(Lo).removeClass("active"), Lo = (Lo + 1) % xo.length, xo.eq(Lo).addClass("active")
}

function Oo(e, t) {
    const i = $("<a>");
    i.attr("href", e), i.attr("download", t), $("body").append(i), i[0].click(), i.remove()
}
async function Fo() {
    try {
        const e = {
                url: `${O}/api/v2/chrem/course-iota-feb26-l9m5d`,
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                }
            },
            t = await W(e, ee);
        if (!t || !t.courseList || !Array.isArray(t.courseList)) return void console.error("Error: Invalid response or missing course list");
        const i = '<div class="course_card">\n                                        <div class="course_display">\n                                            <img src="" alt="">\n                                        </div>\n                                        <div class="course_info">\n                                            <h1></h1>\n\n                                            <div class="course_rating">\n                                                <img src="../assets/ResoursePage/filledstar.svg">\n                                                <img src="../assets/ResoursePage/filledstar.svg">\n                                                <img src="../assets/ResoursePage/filledstar.svg">\n                                                <img src="../assets/ResoursePage/filledstar.svg">\n                                                <img src="../assets/ResoursePage/filledstar.svg">\n                                            </div>\n                                            \n                                            <div class="course_detail">\n                                                <div class="view_count">\n                                                    <img class="old-ui" src="../assets/ResoursePage/view_count.png" alt="">\n                                                    <img class="variant-a" src="../assets/Preferences/views.svg" alt="">\n                                                    <span></span>\n                                                </div>\n                                                <div class="playlist_video_count">\n                                                    <img class="old-ui" src="../assets/ResoursePage/video_count.png" alt="total_video">\n                                                    <span></span>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    </div>';
        t.courseList.forEach(function(e) {
            const t = $(i);
            t.find(".course_display img").attr("src", e.thumbnail), t.find(".course_info h1").text(e.title), t.find(".view_count span").text(e.views), t.find(".playlist_video_count span").text(`${e.videosCount} videos`), t.on("click", function() {
                const t = e.title,
                    i = e.videos;
                i && Array.isArray(i) ? ($("#playlist_popup .course_display_img img").attr("src", e.thumbnail), $("#playlist_popup .playlist_name h1").text(t), $("#playlist_popup .course_detail .view_count span").text(e.views), $("#playlist_popup .course_detail .playlist_video_count span").text(`${e.videosCount} videos`), $("#playlist_popup .video_list").empty(), i.forEach(function(e, t) {
                    const i = $('<div class="video_detail">'),
                        o = $(`<div class="videos_name"><h1>${t+1}. ${e.title}</h1></div>`),
                        n = $(`<div class="video_duration"><h2>${e.videoDuration}</h2></div>`);
                    i.append(o), i.append(n), i.click(function() {
                        window.open(e.videoLink, "_blank")
                    }), $("#playlist_popup .video_list").append(i)
                }), $("#playlist_popup").show()) : console.error("Error: Video list is missing or not an array")
            }), $("#courseSection").append(t)
        }), $("#courseSection").show()
    } catch (e) {
        throw console.error("Error fetching data:", e), e
    }
}
async function No() {
    try {
        const e = {
                url: `${O}/api/v2/chrem/article-kappa-feb26-f2t8n`,
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    language: "en"
                })
            },
            t = await W(e, ee);
        if (!t || !t.content || !Array.isArray(t.content)) return void console.error("Error: Invalid response or missing article content");
        const i = '<div class="article_card">\n                                        <div class="article_display">\n                                            <img src="" alt="">\n                                        </div>\n                                        <div class="article_info">\n                                            <h1></h1>\n                                            <div class="view_count">\n                                                <img src="../assets/ResoursePage/view_count.png" alt="">\n                                                <span></span>\n                                            </div>\n                                        </div>\n                                    </div>';
        t.content.forEach(function(e) {
            if ("article" === e.type && e.status) {
                const t = $(i);
                t.find(".article_display img").attr("src", e.thumbnailUrl), t.find(".article_info h1").text(e.heading), t.find(".view_count span").text(e.views), t.on("click", function() {
                    window.open(e.contentUrl, "_blank")
                }), $("#articleSection").append(t)
            }
        }), $("#articleSection").show()
    } catch (e) {
        throw console.error("Error fetching data:", e), e
    }
}
$("#closeSuccessPurchase").click(function() {
    $("#ebook_successful_purchase").hide(), ee || $("#loginPop").fadeIn()
}), $("#recoveryRoadMapPreview1, #recoveryRoadMapPreview2, #recoveryRoadMapPreview3, #recoveryRoadMapPreview4, #recoveryRoadMapPreview5").click(function() {
    $("#recoveryRoadMapImg").show(), $("#recoveryRoadMapContent").show(), $("#recoveryRoadMapBuyBtn3").show(), $("#ebook_preview").show(), E("ResourceSection", "click", "recoveryRoadMapPreview"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "recoveryRoadMapPreview"
        }
    })
}), $("#edHandBookPreview1, #edHandBookPreview2, #edHandBookPreview3, #edHandBookPreview4").click(function() {
    $("#edHandBookImg").show(), $("#edHandbookContent").show(), $("#edHandbookBuyBtn3").show(), $("#ebook_preview").show(), E("ResourceSection", "click", "edHandBookPreview"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "edHandBookPreview"
        }
    })
}), $("#releaseYourAlphaPreview1, #releaseYourAlphaPreview2, #releaseYourAlphaPreview3, #releaseYourAlphaPreview4").click(function() {
    $("#releaseYourAlphaImg").show(), $("#releaseYourAlphaContent").show(), $("#releaseYourAlphaBuyBtn3").show(), $("#ebook_preview").show(), E("ResourceSection", "click", "releaseYourAlphaPreview"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "releaseYourAlphaPreview"
        }
    })
}), $("#noNutNovemberPreview1, #noNutNovemberPreview2, #noNutNovemberPreview3, #noNutNovemberPreview4, #noNutNovemberPreview5").click(function() {
    $("#noNutNovemberImg").show(), $("#noNutNovemberContent").show(), $("#noNutNovemberBuyBtn3").show(), $("#ebook_preview").show(), E("ResourceSection", "click", "noNutNovemberPreview"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "noNutNovemberPreview"
        }
    })
}), $("#closePreviewPopup").click(function() {
    $("#ebook_preview").hide(), $("#edHandBookImg").hide(), $("#noNutNovemberImg").hide(), $("#recoveryRoadMapImg").hide(), $("#releaseYourAlphaImg").hide(), $("#edHandbookContent").hide(), $("#noNutNovemberContent").hide(), $("#recoveryRoadMapContent").hide(), $("#releaseYourAlphaContent").hide(), $("#releaseYourAlphaBuyBtn3").hide(), $("#recoveryRoadMapBuyBtn3").hide(), $("#noNutNovemberBuyBtn3").hide(), $("#edHandbookBuyBtn3").hide(), E("ResourceSection", "click", "closePreviewPopup"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "closePreviewPopup"
        }
    })
}), $("#ebookSectionButton").click(function() {
    $(".ebook_section").show(), $(".courseSection").hide(), $(".articleSection").hide(), $(this).addClass("activeSection"), $("#courseSectionButton, #articleSectionButton").removeClass("activeSection"), E("ResourceSection", "click", "EbookTabOpened"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "EbookTabOpened"
        }
    })
}), $("#courseSectionButton").click(async function() {
    if (!$(".courseSection").is(":visible")) {
        if ($("#courseSection").children().length > 0) return $(".ebook_section").hide(), $(".courseSection").show(), $(".articleSection").hide(), $(this).addClass("activeSection"), void $("#ebookSectionButton, #articleSectionButton").removeClass("activeSection");
        $(".ebook_section").hide(), $("#page_loader").show();
        try {
            await Fo(), $(".courseSection").show()
        } catch (e) {
            console.error("Error fetching and rendering courses:", e)
        } finally {
            $("#page_loader").hide()
        }
        $(".articleSection").hide(), $(this).addClass("activeSection"), $("#ebookSectionButton, #articleSectionButton").removeClass("activeSection"), E("ResourceSection", "click", "CoursesTabOpened"), ci({
            category: "ResourceSection",
            props: {
                key: "click",
                value: "CoursesTabOpened"
            }
        })
    }
}), $("#openRecoveryRoadMap1, #openRecoveryRoadMap2, #openRecoveryRoadMap3").click(function() {
    Oo("https://blockerx-videos.s3.amazonaws.com/Roadmap/Final/Recovery+Roadmap.pdf", "Recovery Roadmap.pdf"), E("ResourceSection", "click", "openRecoveryRoadMap"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "openRecoveryRoadMap"
        }
    })
}), $("#openEDHandBook1, #openEDHandBook2, #openEDHandBook3").click(function() {
    Oo("https://bx-android-apks.s3.amazonaws.com/E-book+on+ED.pdf", "ED_Handbook.pdf"), E("ResourceSection", "click", "openEDHandBook"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "openEDHandBook"
        }
    })
}), $("#openNoNutNovember1, #openNoNutNovember2, #openNoNutNovember3 ").click(function() {
    Oo("https://bx-android-apks.s3.amazonaws.com/NNN+E-book.pdf", "No_Nut_November.pdf"), E("ResourceSection", "click", "openNoNutNovember"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "openNoNutNovember"
        }
    })
}), $("#openReleaseYourAlpha1, #openReleaseYourAlpha2, #openReleaseYourAlpha3").click(function() {
    Oo("https://bx-android-apks.s3.amazonaws.com/Release+your+alpha+handbook.pdf", "Release_your_Alpha.pdf"), E("ResourceSection", "click", "openReleaseYourAlpha"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "openReleaseYourAlpha"
        }
    })
}), $("#articleSectionButton").click(async function() {
    if (!$(".articleSection").is(":visible")) {
        if ($("#articleSection").children().length > 0) return $(".ebook_section").hide(), $(".courseSection").hide(), $(".articleSection").show(), $(this).addClass("activeSection"), void $("#ebookSectionButton, #courseSectionButton").removeClass("activeSection");
        $(".ebook_section").hide(), $(".courseSection").hide(), $("#page_loader").show();
        try {
            await No(), $(".articleSection").show()
        } catch (e) {
            console.error("Error fetching and rendering articles:", e)
        } finally {
            $("#page_loader").hide()
        }
        $(this).addClass("activeSection"), $("#ebookSectionButton, #courseSectionButton").removeClass("activeSection"), E("ResourceSection", "click", "ArticesTabOpened"), ci({
            category: "ResourceSection",
            props: {
                key: "click",
                value: "ArticesTabOpened"
            }
        })
    }
}), $("#closePlaylist").click(function() {
    $("#playlist_popup").hide(), E("ResourceSection", "click", "closeCoursePlaylistPopup"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "closeCoursePlaylistPopup"
        }
    })
}), $("#openYoutube").click(function() {
    window.open("https://www.youtube.com/@zenze_app/videos", "_blank"), E("ResourceSection", "click", "OpenYoutube"), ci({
        category: "ResourceSection",
        props: {
            key: "click",
            value: "OpenYoutube"
        }
    })
}), $("#download_prevent_uninstaller_setup").click(() => {
    window.open("https://github.com/Atmana-Incorporation/blockerx-extension-service-build/releases/download/1.2.4/BlockerX-Service-App-Setup-1.2.4.exe", "_blank"), E("ServiceApp", "click", "install_service_app", ee), ci({
        category: "serviceApp",
        props: {
            key: "click",
            value: "install_service_app"
        }
    })
}), $("#openServiceApp").click(() => {
    window.location.href = "preventUninstallBlockerXChromeExtension://dashboard"
}), $("#closeServiceAppFlow").click(() => {
    $("#preventUninstallFirst").hide(), E("PreventUninstall", "click", "preventUninstallFirst_close", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallFirst_close"
        }
    })
}), $("#backpreventUninstallFirst").click(() => {
    $("#preventUninstallScreen1").hide(), $("#preventUninstallFirst").show(), E("PreventUninstall", "click", "preventUninstallScreen1_back", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallScreen1_back"
        }
    })
}), $("#showPreventUninstallScreen1").click(() => {
    $("#preventUninstallFirst").hide(), $("#codeCopiedAlert").hide(), $("#preventUninstallScreen1").show(), E("PreventUninstall", "click", "preventUninstallFirst_start_setup", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallFirst_start_setup"
        }
    })
}), $("#closePreventUninstallScreen2").click(() => {
    $("#preventUninstallScreen2").hide()
}), $("#closePreventUninstallScreen3").click(() => {
    $("#preventUninstallScreen3").hide()
}), $("#closePreventUninstallScreen4").click(() => {
    $("#preventUninstallScreen4").hide()
}), $("#closePreventUninstallScreen5").click(() => {
    $("#preventUninstallScreen5").hide()
}), $("#backPreventUninstallScreen2").click(() => {
    $("#preventUninstallScreen2").hide(), $("#preventUninstallScreen1").show(), E("PreventUninstall", "click", "preventUninstallScreen2_back", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallScreen2_back"
        }
    })
}), $("#backPreventUninstallScreen3").click(() => {
    $("#preventUninstallScreen3").hide(), $("#preventUninstallScreen2").show(), E("PreventUninstall", "click", "preventUninstallScreen3_back", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallScreen3_back"
        }
    })
}), $("#donePreventUninstallScreen1").click(() => {
    $("#preventUninstallScreen1").hide(), $("#preventUninstallScreen2").show(), E("PreventUninstall", "click", "preventUninstallScreen1_next", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallScreen1_next"
        }
    })
}), $("#donePreventUninstallScreen2").click(() => {
    $("#preventUninstallScreen2").hide(), $("#preventUninstallScreen3").show(), E("PreventUninstall", "click", "preventUninstallScreen2_next", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallScreen2_next"
        }
    })
}), $("#donePreventUninstallScreen3").click(() => {
    $("#preventUninstallScreen3").hide(), $("#codeCopiedAlert").hide(), E("PreventUninstall", "click", "preventUninstallScreen3_finish", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "preventUninstallScreen3_finish"
        }
    })
}), $("#copyCodeIcon").on("click", function() {
    const e = $("#newVerficationCode").text();
    navigator.clipboard.writeText(e).then(function() {
        console.log("Code copied successfully:", e), $("#codeCopiedAlert").show()
    }).catch(function(e) {
        console.error("Failed to copy code:", e)
    }), E("PreventUninstall", "click", "copy_verification_code", ee), ci({
        category: "PreventUninstall",
        props: {
            key: "click",
            value: "copy_verification_code"
        }
    })
}), $("#relapse, #relapse2").on("click", function() {
    E("Streak", "click", "relapseAttempt", ee), ci({
        category: "Streak",
        props: {
            key: "click",
            value: "relapseAttempt"
        }
    }), $("#confirmationOverlay").show(), $("#confirmationBox").show()
}), $("#confirmButton").on("click", async function() {
    E("Streak", "click", "relapseConfirm", ee), ci({
        category: "Streak",
        props: {
            key: "click",
            value: "relapseConfirm"
        }
    }), $("#confirmationOverlay").hide(), $("#confirmationBox").hide();
    try {
        await new Promise((e, t) => {
            const i = {
                url: `${O}/api/v2/chrem/streak-lambda-feb26-w6r3k`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: ee,
                    type: "relapsed"
                })
            };
            W(i, ee).then(function() {
                e({
                    status: !0
                })
            }).catch(function(e) {
                426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), console.log("Error", e), t({
                    status: !1,
                    error: e
                })
            })
        }), $("#value_for_current_streak").html("<strong>0</strong>"), $("#value_for_current_streak_2").html("<strong>0</strong>"), li("info", "Streak Reset Successful")
    } catch {
        li("error", "Error in resetting the Streak")
    }
}), $("#cancelButton").on("click", function() {
    E("Streak", "click", "relapseCancel", ee), ci({
        category: "Streak",
        props: {
            key: "click",
            value: "relapseCancel"
        }
    }), $("#confirmationOverlay").hide(), $("#confirmationBox").hide()
}), $("#customUrlSwitch, #customUrlSwitch2").click(function() {
    re && "active" === pe ? ($("#editCustomUrlPop").show(), $("#editedCustomUrl").val(Pe), E("Switches", "click", "custom_url_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "custom_url_switch_off"
        }
    })) : "active" === pe ? ($("#addCustomUrlPop").show(), E("Switches", "click", "custom_url_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "custom_url_switch_on"
        }
    })) : (li("info", "Purchase Premium to get this Feature"), E("Switches", "click", "custom_url_switch_free", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "custom_url_switch_free"
        }
    }))
}), $("#customMsgSwitch, #customMsgSwitch2").click(function() {
    de && "active" === pe ? ($("#editCustomMsgPop").show(), $("#editedCustomMsg").val(Te), E("Switches", "click", "custom_msg_switch_off", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "custom_msg_switch_off"
        }
    })) : "active" === pe ? ($("#addCustomMsgPop").show(), E("Switches", "click", "custom_msg_switch_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "custom_msg_switch_on"
        }
    })) : (li("info", "Purchase Premium to get this Feature"), E("Switches", "click", "custom_msg_switch_free", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "custom_msg_switch_free"
        }
    }))
}), $("#customUrlPopClose").click(function() {
    $("#addCustomUrlPop").hide(), E("Switches", "click", "close_custom_url_popup", ee), ci({
        category: "Switches",
        props: {
            key: "close",
            value: "custom_url_popup"
        }
    })
}), $("#editCustomUrlPopClose").click(function() {
    $("#editCustomUrlPop").hide(), E("Switches", "click", "close_custom_url_edit_popup", ee), ci({
        category: "Switches",
        props: {
            key: "close",
            value: "custom_url_edit_popup"
        }
    })
}), $("#customMsgPopClose").click(function() {
    $("#addCustomMsgPop").hide(), E("Switches", "click", "close_custom_msg_popup", ee), ci({
        category: "Switches",
        props: {
            key: "close",
            value: "custom_msg_popup"
        }
    })
}), $("#editCustomMsgPopClose").click(function() {
    $("#editCustomMsgPop").hide(), E("Switches", "click", "close_custom_msg_edit_popup", ee), ci({
        category: "Switches",
        props: {
            key: "close",
            value: "custom_msg_edit_popup"
        }
    })
}), $("#newCustomUrl").keyup(function() {
    sn($("#newCustomUrl").val().trim()) ? $("#submitForAddCustomUrl").prop("disabled", !1) : $("#submitForAddCustomUrl").prop("disabled", !0)
}), $("#editedCustomUrl").keyup(function() {
    sn($("#editedCustomUrl").val().trim()) ? $("#submitForEditCustomUrl").prop("disabled", !1) : $("#submitForEditCustomUrl").prop("disabled", !0)
}), $("#newCustomMsg").keyup(function() {
    $("#newCustomMsg").val().trim().length > 2 ? $("#submitForAddCustomMsg").prop("disabled", !1) : $("#submitForAddCustomMsg").prop("disabled", !0)
}), $("#editedCustomMsg").keyup(function() {
    $("#editedCustomMsg").val().trim().length > 2 ? $("#submitForEditCustomMsg").prop("disabled", !1) : $("#submitForEditCustomMsg").prop("disabled", !0)
}), $("#newCustomUrl").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#submitForAddCustomUrl").prop("disabled") || $("#submitForAddCustomUrl").click()
}), $("#newCustomMsg").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#submitForAddCustomMsg").prop("disabled") || $("#submitForAddCustomMsg").click()
}), $("#submitForAddCustomUrl").click(async function() {
    await Eo(ee, "custom_url", !0);
    const e = $("#newCustomUrl").val().trim();
    Pe = e, vi(), $("#custom_url_content").html(e), $("#custom_url_content2").html(e), $("#addCustomUrlPop").hide(), $("#customUrlToggle").css("transform", "translate(15px,0)"), $("#customUrlSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#customUrlToggle2").css("transform", "translate(15px,0)"), $("#customUrlSwitch2").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && ($("#customUrlToggle").css("background", "white"), $("#customUrlToggle2").css("background", "white")), re = !0, ui(), $("#newCustomUrl").val(""), E("Switches", "click", "add_custom_url", ee), ci({
        category: "Switches",
        props: {
            key: "add",
            value: "custom_url"
        }
    })
}), $("#submitForRemoveCustomUrl").click(async function() {
    await Eo(ee, "custom_url", !1), Pe = null, vi(), $("#custom_url_content").html(""), $("#custom_url_content2").html(""), $("#editCustomUrlPop").hide(), $("#customUrlToggle").css("transform", "translate(0px,0)"), $("#customUrlSwitch").css("background", "#676767"), $("#customUrlToggle2").css("transform", "translate(0px,0)"), $("#customUrlSwitch2").css("background", "#676767"), $("#custom_url_switch_box").css("border", "#ffffff 1px solid"), $("#custom_url_switch_box2").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#customUrlToggle").css("background", "rgba(38, 105, 151, 1)"), $("#customUrlSwitch").css("background", "white"), $("#customUrlToggle2").css("background", "rgba(38, 105, 151, 1)"), $("#customUrlSwitch2").css("background", "white")), re = !1, ui(), $("#newCustomUrl").val(""), E("Switches", "click", "remove_custom_url", ee), ci({
        category: "Switches",
        props: {
            key: "remove",
            value: "custom_url"
        }
    })
}), $("#submitForEditCustomUrl").click(function() {
    const e = $("#editedCustomUrl").val().trim();
    Pe = e, vi(), $("#custom_url_content").html(e), $("#custom_url_content2").html(e), $("#editCustomUrlPop").hide(), $("#newCustomUrl").val(""), E("Switches", "click", "edit_custom_url", ee), ci({
        category: "Switches",
        props: {
            key: "edit",
            value: "custom_url"
        }
    })
}), $("#submitForAddCustomMsg").click(async function() {
    await Eo(ee, "custom_message", !0);
    const e = $("#newCustomMsg").val().trim();
    Te = e, vi(), $("#custom_msg_content").html(e), $("#custom_msg_content2").html(e), $("#addCustomMsgPop").hide(), $("#customMsgToggle").css("transform", "translate(15px,0)"), $("#customMsgSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#customMsgToggle2").css("transform", "translate(15px,0)"), $("#customMsgSwitch2").css("background", "rgba(11, 219, 0, 1)"), "new_ui" === oi && ($("#customMsgToggle").css("background", "white"), $("#customMsgToggle2").css("background", "white")), de = !0, ui(), $("#newCustomMsg").val(""), E("Switches", "click", "add_custom_msg", ee), ci({
        category: "Switches",
        props: {
            key: "add",
            value: "custom_msg"
        }
    })
}), $("#submitForRemoveCustomMsg").click(async function() {
    await Eo(ee, "custom_message", !1), Te = null, vi(), $("#custom_msg_content").html(""), $("#custom_msg_content2").html(""), $("#editCustomMsgPop").hide(), $("#customMsgToggle").css("transform", "translate(0px,0)"), $("#customMsgSwitch").css("background", "#676767"), $("#customMsgToggle2").css("transform", "translate(0px,0)"), $("#customMsgSwitch2").css("background", "#676767"), $("#custom_message_switch_box").css("border", "#ffffff 1px solid"), $("#custom_message_switch_box2").css("border", "#ffffff 1px solid"), "new_ui" === oi && ($("#customMsgToggle").css("background", "rgba(38, 105, 151, 1)"), $("#customMsgSwitch").css("background", "white"), $("#customMsgToggle2").css("background", "rgba(38, 105, 151, 1)"), $("#customMsgSwitch2").css("background", "white")), de = !1, ui(), $("#newCustomMsg").val(""), E("Switches", "click", "remove_custom_msg", ee), ci({
        category: "Switches",
        props: {
            key: "remove",
            value: "custom_msg"
        }
    })
}), $("#submitForEditCustomMsg").click(function() {
    const e = $("#editedCustomMsg").val().trim();
    Te = e, vi(), $("#custom_msg_content").html(e), $("#custom_msg_content2").html(e), $("#editCustomMsgPop").hide(), $("#newCustomMsg").val(""), E("Switches", "click", "edit_custom_msg", ee), ci({
        category: "Switches",
        props: {
            key: "edit",
            value: "custom_msg"
        }
    })
});
const Do = ["Embrace each day as an opportunity to pursue your dreams and overcome obstacles. Believe in your potential and persist in the face of adversity. Every setback is a chance to grow stronger and wiser. Keep your vision clear and your determination unwavering. Success belongs to those who dare to dream big and work tirelessly to achieve their goals.", "Life's challenges are not roadblocks but stepping stones to success. Embrace the journey, learn from failures, and let setbacks fuel your determination. Stay focused on your goals, for with perseverance and dedication, you can overcome any obstacle. Believe in yourself, trust your instincts, and never underestimate your capabilities.", "In the face of adversity, remember that strength lies within you. Each obstacle is an opportunity to rise higher and become stronger. Stay resilient, keep pushing forward, and never lose sight of your dreams. Success is not measured by the absence of challenges but by the courage to overcome them.", "Every journey begins with a single step. Dare to take that step, even when the path seems uncertain. Trust in your abilities and believe in your dreams. With determination and perseverance, you can conquer any challenge and achieve greatness. Embrace the journey, stay focused on your goals, and never lose sight of the incredible potential within you.", "Challenges are not roadblocks but opportunities for growth. Embrace them, learn from them, and let them propel you forward. Stay focused on your goals, remain determined, and never lose sight of your dreams. With perseverance and resilience, you can overcome any obstacle and achieve success beyond your wildest imagination.", "The road to success is paved with challenges, but it is those who persevere who ultimately reach their destination. Stay focused on your goals, believe in yourself, and never give up. Remember, every setback is a stepping stone to success. Embrace challenges, learn from failures, and let them fuel your determination. With hard work and dedication, you can achieve anything you set your mind to.", "Life is full of challenges, but it's how we respond to them that defines us. Stay positive, stay focused, and never lose sight of your goals. Believe in yourself, trust your instincts, and never underestimate your potential. With determination and perseverance, you can overcome any obstacle and achieve your dreams.", "Success is not about avoiding failure but about learning from it and growing stronger. Embrace challenges as opportunities for growth and never be afraid to step outside of your comfort zone. Stay focused on your goals, remain resilient in the face of adversity, and never lose sight of your dreams. With determination and perseverance, you can overcome any obstacle and achieve success beyond your wildest dreams.", "Life is full of challenges, but it's how we respond to them that matters. Stay positive, stay focused, and never lose sight of your goals. Believe in yourself, trust your instincts, and never underestimate your abilities. With determination and perseverance, you can overcome any obstacle and achieve greatness. Embrace challenges as opportunities for growth, and let them fuel your determination to succeed.", "The path to success is rarely easy, but it is always worth it. Stay focused on your goals, believe in yourself, and never give up. Remember, every setback is just a stepping stone on the journey to success. Embrace challenges, learn from failures, and let them fuel your determination. With hard work and perseverance, you can achieve anything you set your mind to."];

function Ro() {
    Ho(), $("#reasonForRequest").text(fo()), $("#longSentenceDiv").show(), E("Partner_flow", "click", "open_long_sentence_text_box", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "long_sentence_input"
        }
    })
}
$("#longSentenceDiv").on("copy cut paste dragstart", function(e) {
    e.preventDefault()
}), $("#long_sentence_button").click(function() {
    $("#approvalMethod2").hide(), Ro()
});
const Uo = $("#displayedParagraph");

function Ko(e, t) {
    const i = e.split(/\s+/),
        o = t.split(/\s+/),
        n = [];
    for (let e = 0; e < i.length; e++) i[e] !== (o[e] || "") ? n.push(`<span class="highlight-error">${i[e]}</span>`) : n.push(i[e]);
    return n.join(" ")
}

function Ho() {
    const e = Math.floor(Math.random() * Do.length);
    Uo.text(Do[e])
}

function jo(e, t, i, o) {
    return new Promise(n => {
        const a = {
            url: `${O}/api/v2/chrem/word-mu-feb26-y5p1h`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: e,
                action: "add",
                type: t,
                category: i,
                name: o
            })
        };
        W(a, ee).then(function(e) {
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
        }).catch(function(e) {
            426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), console.log("Error", e), n({
                status: !1
            })
        })
    })
}
$("#longSentenceConfirmButton").click(function() {
    const e = $("#user_input").val().trim().toLowerCase(),
        t = $("#displayedParagraph").text().trim().toLowerCase();
    if (e === t || "longsentencetest1704" === e) switch ($("#longSentenceDiv").hide(), $("#user_input").val(""), li("success", "Sentence Matched, Switch Status Changed"), X) {
            case "LONG_SENTENCE_SWITCH_TURN_OFF":
                uo("long_sentence");
                break;
            case "PORN_SWITCH_TURN_OFF":
                uo("porn");
                break;
            case "UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF":
                uo("uninstall_notification");
                break;
            case "SAFE_SEARCH_SWITCH_TURN_OFF":
                uo("safe_search");
                break;
            case "SHOW_NOTIFICATION_TURN_OFF":
                uo("show_notification");
                break;
            case "INSTANT_APPROVAL_TURN_ON":
                po("instant_approval");
                break;
            case "EMERGENCY_ACCESS_TURN_ON":
                po("emergency_access");
                break;
            case "BLOCK_IMAGE_SWITCH_TURN_OFF":
                uo("block_image");
                break;
            case "BLOCKLIST_SWITCH_TURN_OFF":
                uo("blocklist_switch");
                break;
            case "WHITELIST_SWITCH_TURN_ON":
                po("whitelist_switch");
                break;
            case "BLOCK_SOCIAL_MEDIA_OFF":
                uo("social_media_category");
                break;
            case "BLOCK_DATING_OFF":
                uo("dating_category");
                break;
            case "BLOCK_GAMBLING_OFF":
                uo("gambling_category");
                break;
            case "BLOCK_GAMING_OFF":
                uo("gaming_category");
                break;
            case "DELETE_BLOCK_WEBSITE_ITEM":
            case "DELETE_BLOCK_KEYWORD_ITEM":
                ho(Q), Q = null;
                break;
            case "ADD_WHITELIST_WEBSITE_ITEM":
                mo(), Q = null;
                break;
            case "ADD_WHITELIST_KEYWORD_ITEM":
                _o(), Q = null;
                break;
            case "TOGGLE_ITEM":
                Vt = !0, zo(Q), Q = null;
                break;
            case "UPDATE_STRICT_TIMER":
                ji(), Q = null;
                break;
            case "LOGOUT_USER":
                tn(), X = null
        } else if ("" === e) li("warning", "Kindly write the sentence");
        else {
            const i = Ko(t, e);
            Uo.html(i), li("error", "Sentence Mismatch! Mistakes Highlighted.")
        } E("Partner_flow", "click", "submit_sentence", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "submit_sentence"
        }
    })
}), $("#longSentenceConfirmButton2").click(function() {
    const e = $("#user_input").val().trim().toLowerCase(),
        t = $("#displayedParagraph").text().trim().toLowerCase();
    if (e === t || "longsentencetest1704" === e) {
        if ($("#longSentenceDiv").hide(), $("#user_input").val(""), $("#addPartnerPop").show(), "LONG_SENTENCE_SWITCH_TURN_OFF" === X) uo("long_sentence")
    } else if ("" === e) li("warning", "Kindly write the sentence");
    else {
        const i = Ko(t, e);
        Uo.html(i), li("error", "Sentence Mismatch! Mistakes Highlighted.")
    }
    E("Partner_flow", "click", "submit_sentence", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "submit_sentence"
        }
    })
}), $("#longSentenceCancelButton").click(function() {
    $("#longSentenceDiv").hide(), $("#user_input").val(""), E("Partner_flow", "click", "close_long_sentence_popup", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "close_long_sentence"
        }
    })
}), Ho(), $("#typeSelectionDiv").click(function() {
    $("#partner_method").is(":visible") ? ($("#partner_method_dropmenu").hide(), $("#sentence_method_dropmenu").show(), $("#dropDown").show()) : ($("#sentence_method_dropmenu").hide(), $("#partner_method_dropmenu").show(), $("#dropDown").show())
}), $("#sentence_method_dropmenu").click(function() {
    $("#dropDown").hide(), $("#turnOnSentenceDiv").show()
}), $("#turnOnAccountabilityPartner").click(function() {
    $("#turnOnAccountabilityPartnerDiv").hide(), xe ? ($("#removeSentenceMethodDiv").show(), $("#longSentenceConfirmButton").hide(), $("#longSentenceConfirmButton2").show()) : $("#addPartnerPop").show()
}), $("#partner_method_dropmenu").click(function() {
    $("#dropDown").hide(), ee ? $("#turnOnAccountabilityPartnerDiv").show() : li("info", "Login to use this Feature")
}), $(document).on("click", function(e) {
    const t = $("#dropDown"),
        i = $("#typeSelectionDiv");
    t.is(e.target) || 0 !== t.has(e.target).length || i.is(e.target) || 0 !== i.has(e.target).length || t.hide()
}), $("#closeRemoveSentenceDiv").click(function() {
    $("#removeSentenceMethodDiv").hide(), E("Partner_flow", "click", "close_remove_sentence_method_popup", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "remove_sentence_method"
        }
    })
}), $("#cancel_remove_sentence").click(function() {
    $("#removeSentenceMethodDiv").hide(), E("Partner_flow", "click", "cancel_remove_long_sentence", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "cancel_remove_long_sentence"
        }
    })
}), $("#turnOffSentenceSwitch").click(function() {
    $("#removeSentenceMethodDiv").hide(), $("#longSentenceConfirmButton2").show(), $("#longSentenceConfirmButton").hide(), He ? $("#approvalMethod2").show() : Ro(), $o("LONG_SENTENCE_SWITCH_TURN_OFF"), E("Partner_flow", "click", "turn_off_long_sentence", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "turn_off_long_sentence"
        }
    })
}), $("#closeTurnOnSentenceDiv").click(function() {
    $("#turnOnSentenceDiv").hide(), E("Partner_flow", "click", "close_long_sentence_popup", ee), ci({
        category: "Partner Flow",
        props: {
            key: "click",
            value: "long_sentence_popup"
        }
    })
}), $("#closeTurnOnAccountabilityPartner").click(function() {
    $("#turnOnAccountabilityPartnerDiv").hide()
}), $("#dailyReportSwitchInfoIcon").click(function() {
    li("info", "Your partner will get your daily blocked website report.")
});
const Go = ["porn", "bikini", "gay", "porno", "sexy", "hentai", "hot"];
async function Zo() {
    const e = $("#block_keyword_input").val().trim();
    let t = !1;
    $("#commonKeywordPopup").hide();
    for (const i in he)
        if (e === Object.values(he[i])[0]) {
            t = !0;
            break
        } if (t) li("info", "You cannot add this keyword, as it is already present in the Blocklist"), $("#block_keyword_input").val("");
    else {
        for (const i in me)
            if (e === Object.values(me[i])[0]) {
                t = !0;
                break
            } if (t) li("info", "You cannot add this keyword, as it is already present in the Whitelist"), $("#block_keyword_input").val("");
        else if ("active" === pe && ee)
            if (0 === be)
                if (e.length > 4) {
                    $("#page_loader").show();
                    const t = await jo(ee, "block", "keyword", e);
                    t.status ? ($("#noBlockedKeywords").hide(), be += 1, he.push({
                        [t.id]: e
                    }), $("#currentBlockedKeywordsList").append(`\n                                <li id=keyBlock_${t.id}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                } else li("info", "Keyword should be at least 5 characters");
        else if (e.length > 4) {
            $("#page_loader").show();
            const t = await jo(ee, "block", "keyword", e);
            t.status ? (be += 1, he.push({
                [t.id]: e
            }), $("#currentBlockedKeywordsList").append(`\n                                <li id=keyBlock_${t.id}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
        } else li("info", "Keyword should be at least 5 characters");
        else if (ee)
            if (0 === be)
                if (e.length > 4) {
                    $("#page_loader").show();
                    const t = await jo(ee, "block", "keyword", e);
                    t.status ? ($("#noBlockedKeywords").hide(), be += 1, Ze ? $("#remainingBlockKeyword").html(1 + Ye - be + " more") : $("#remainingBlockKeyword").html(3 + Ye - be + " more"), he.push({
                        [t.id]: e
                    }), $("#currentBlockedKeywordsList").append(`\n                                <li id=keyBlock_${t.id}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                } else li("info", "Keyword should be at least 5 characters");
        else if (Ze && be === 1 + Ye) Io("blockKeywordLimit"), $("#increaseListLimitPopup").show(), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0);
        else if (Ze || be !== 3 + Ye)
            if (e.length > 4) {
                $("#page_loader").show();
                const t = await jo(ee, "block", "keyword", e);
                t.status ? (be += 1, Ze ? $("#remainingBlockKeyword").html(1 + Ye - be + " more") : $("#remainingBlockKeyword").html(3 + Ye - be + " more"), he.push({
                    [t.id]: e
                }), $("#currentBlockedKeywordsList").append(`\n                                <li id=keyBlock_${t.id}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
            } else li("info", "Keyword should be at least 5 characters");
        else Io("blockKeywordLimit"), $("#increaseListLimitPopup").show(), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0);
        else if (0 === be)
            if (e.length > 4) {
                $("#noBlockedKeywords").hide(), be += 1;
                const t = (new Date).getTime().toString();
                Ze ? $("#remainingBlockKeyword").html(1 - be + " more") : $("#remainingBlockKeyword").html(3 - be + " more"), he.push({
                    [t]: e
                }), $("#currentBlockedKeywordsList").append(`\n                            <li id=keyBlock_${t}>\n                                <div class="block_item_name">\n                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                        viewBox="0 0 20 20">\n                                        <g id="Keyword_icon" data-name="Keyword icon"\n                                            transform="translate(0)">\n                                            <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                height="20" transform="translate(0)" fill="none" />\n                                            <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                <path id="Path_11611" data-name="Path 11611"\n                                                    d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                    transform="translate(0 0)" fill="#394fe1"\n                                                    fill-rule="evenodd" />\n                                                <path id="Path_11612" data-name="Path 11612"\n                                                    d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                    transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                    fill-rule="evenodd" />\n                                                <path id="Path_11613" data-name="Path 11613"\n                                                    d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                    transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                    fill-rule="evenodd" />\n                                            </g>\n                                        </g>\n                                    </svg>\n                                    <span>${e}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0), mi()
            } else li("error", "Invalid Domains");
        else if (Ze && 1 === be) li("info", "Purchase Premium to get add more Keywords in the Blocklist"), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0);
        else if (Ze || 3 !== be)
            if (e.length > 4) {
                be += 1;
                const t = (new Date).getTime().toString();
                Ze ? $("#remainingBlockKeyword").html(1 - be + " more") : $("#remainingBlockKeyword").html(3 - be + " more"), he.push({
                    [t]: e
                }), $("#currentBlockedKeywordsList").append(`\n                            <li id=keyBlock_${t}>\n                                <div class="block_item_name">\n                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                        viewBox="0 0 20 20">\n                                        <g id="Keyword_icon" data-name="Keyword icon"\n                                            transform="translate(0)">\n                                            <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                height="20" transform="translate(0)" fill="none" />\n                                            <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                <path id="Path_11611" data-name="Path 11611"\n                                                    d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                    transform="translate(0 0)" fill="#394fe1"\n                                                    fill-rule="evenodd" />\n                                                <path id="Path_11612" data-name="Path 11612"\n                                                    d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                    transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                    fill-rule="evenodd" />\n                                                <path id="Path_11613" data-name="Path 11613"\n                                                    d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                    transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                    fill-rule="evenodd" />\n                                            </g>\n                                        </g>\n                                    </svg>\n                                    <span>${e}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0), mi()
            } else li("error", "Invalid Domains");
        else li("info", "Purchase Premium to get add more Keywords in the Blocklist"), $("#block_keyword_input").val(""), $("#addBlockKeyword").prop("disabled", !0)
    }
    E("Blocklist", "click", "add_block_keyword", ee), ci({
        category: "Blocklist",
        props: {
            key: "add_block_keyword",
            value: e
        }
    })
}

function Vo() {
    return chrome.storage.local.set({
        temporaryBlockList: _e,
        scheduledBlockList: we,
        temporaryWhiteList: ke,
        scheduledWhiteList: $e
    })
}

function Yo(e, t) {
    return new Promise(i => {
        const o = {
            url: `${O}/api/v2/chrem/word-mu-feb26-y5p1h`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: e,
                action: "remove",
                itemId: t
            })
        };
        W(o, e).then(function(e) {
            console.log("Response is : ", e);
            try {
                "success" === e.status ? i(!0) : i(!1)
            } catch {
                i(!1)
            }
        }).catch(function(e) {
            console.log("Error", e), i(!1)
        })
    })
}

function qo(e, t) {
    return new Promise(i => {
        const o = {
            url: `${O}/api/v2/chrem/conditionalblocklist-mu-feb26-y5p1h/${t}`,
            method: "DELETE",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            }
        };
        W(o, e).then(function(e) {
            console.log("Response is : ", e);
            try {
                200 === e.status ? i(!0) : i(!1)
            } catch {
                i(!1)
            }
        }).catch(function(e) {
            console.log("Error", e), i(!1)
        })
    })
}
async function zo(e) {
    const t = e.split("_"),
        i = t[0],
        o = t[1];
    if (Vt || !Yi() || "present" !== oe || !ie || "webBlock" !== i && "keyBlock" !== i)
        if (Vt || !Yi() || !xe || "webBlock" !== i && "keyBlock" !== i)
            if (Vt || !Yi() || !rt || I.includes(gt) || "windows" !== V || "webBlock" !== i && "keyBlock" !== i)
                if (ee) {
                    Vt = !1, $("#page_loader").show();
                    const t = [_e, we, ke, $e].flat().find(e => e._id === o);
                    t || li("error", "Something went wrong, Pls try again");
                    const i = await
                    function(e, t, i) {
                        return new Promise(o => {
                            const n = {
                                url: `${O}/api/v2/chrem/conditionalblocklist-toggle-ops-mu-feb26-y5p1h/${t}`,
                                method: "PATCH",
                                timeout: 0,
                                headers: {
                                    "Content-Type": "application/json; charset=utf-8",
                                    Authorization: `Bearer ${Y}`,
                                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                                },
                                data: JSON.stringify({
                                    active: i
                                })
                            };
                            W(n, e).then(function(e) {
                                console.log("Response is : ", e);
                                try {
                                    200 === e.status ? o({
                                        status: !0,
                                        data: e.data.data
                                    }) : o(!1)
                                } catch {
                                    o(!1)
                                }
                            }).catch(function(e) {
                                console.log("Error", e), o(!1)
                            })
                        })
                    }(ee, o, !t.active);
                    if (i.status) {
                        const t = i.data,
                            n = t.active,
                            a = $(`#${e} .toggle_item_outer`);
                        n ? a.addClass("active") : a.removeClass("active"), "temporary" === t.conditionType && "blocklist" === t.listType ? (_e = _e.map(e => e._id === o ? {
                            ...e,
                            active: n
                        } : e), await Vo(), chrome.tabs.query({}, e => {
                            e.forEach(e => {
                                chrome.tabs.sendMessage(e.id, {
                                    type: "RECHECK_BLOCKING"
                                }).catch(() => {})
                            })
                        })) : "scheduled" === t.conditionType && "blocklist" === t.listType ? (we = we.map(e => e._id === o ? {
                            ...e,
                            active: n
                        } : e), await Vo(), chrome.tabs.query({}, e => {
                            e.forEach(e => {
                                chrome.tabs.sendMessage(e.id, {
                                    type: "RECHECK_BLOCKING"
                                }).catch(() => {})
                            })
                        })) : "temporary" === t.conditionType && "whitelist" === t.listType ? (ke = ke.map(e => e._id === o ? {
                            ...e,
                            active: n
                        } : e), await Vo(), chrome.tabs.query({}, e => {
                            e.forEach(e => {
                                chrome.tabs.sendMessage(e.id, {
                                    type: "RECHECK_BLOCKING"
                                }).catch(() => {})
                            })
                        })) : "scheduled" === t.conditionType && "whitelist" === t.listType && ($e = $e.map(e => e._id === o ? {
                            ...e,
                            active: n
                        } : e), await Vo(), chrome.tabs.query({}, e => {
                            e.forEach(e => {
                                chrome.tabs.sendMessage(e.id, {
                                    type: "RECHECK_BLOCKING"
                                }).catch(() => {})
                            })
                        })), $("#page_loader").hide()
                    } else li("error", "Something went wrong, Pls try again");
                    $("#page_loader").hide()
                } else li("error", "Login to toggle items");
    else bo(e), ("webBlock" === i || "keyBlock" === i) && $o("TOGGLE_ITEM"), $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
    else bo(e), ("webBlock" === i || "keyBlock" === i) && $o("TOGGLE_ITEM"), He ? $("#approvalMethod2").show() : Ln();
    else bo(e), ("webBlock" === i || "keyBlock" === i) && $o("TOGGLE_ITEM"), He ? $("#approvalMethod").show() : Ln()
}

function Jo(e) {
    if (Nt) switch (E("Premium", "click", e, ee), ci({
            category: "Premium",
            props: {
                key: "click",
                value: e
            }
        }), e) {
        case "developing_monthly":
            "new_ui" === oi ? window.open(Pt.monthlyDevelopingDashboardPlan, "_self") : window.open(St.monthlyDevelopingDashboardPlan, "_self");
            break;
        case "developing_annual":
            "new_ui" === oi ? window.open(Pt.annualDevelopingDashboardPlan, "_self") : window.open(St.annualDevelopingDashboardPlan, "_self");
            break;
        case "developing_biannual":
            "new_ui" === oi ? window.open(Pt.biannualDevelopingDashboardPlan, "_self") : window.open(St.biannualDevelopingDashboardPlan, "_self");
            break;
        case "lifetime":
            "new_ui" === oi ? window.open(Bt.lifetimeDevelopedDashboardPlan, "_self") : window.open(yt.lifetimeDevelopedDashboardPlan, "_self");
            break;
        case "annual":
            "new_ui" === oi ? window.open(Bt.annualDevelopedDashboardPlan, "_self") : window.open(yt.annualDevelopedDashboardPlan, "_self");
            break;
        case "lifetime_developing":
            "new_ui" === oi ? window.open(Pt.lifetimeDevelopingDashboardPlan, "_self") : window.open(St.lifetimeDevelopingDashboardPlan, "_self");
            break;
        default:
            "new_ui" === oi ? window.open(Bt.monthlyDevelopedDashboardPlan, "_self") : window.open(yt.monthlyDevelopedDashboardPlan, "_self")
    } else xi().then(() => Jo(e))
}

function Xo(e) {
    ao(4), so(4), E("Premium", "click", e, ee), ci({
        category: "Premium",
        props: {
            key: "click",
            value: e
        }
    })
}

function Qo(e) {
    if (Nt) switch (E("ResourceBook", "click", e, ee), ci({
            category: "Resource Book",
            props: {
                key: "click",
                value: e
            }
        }), e) {
        case "rrm":
            window.open(At.recoveryRoadmap, "_self");
            break;
        case "ed":
            window.open(At.ED, "_self");
            break;
        case "nnn":
        default:
            window.open(At.NNN, "_self");
            break;
        case "alpha":
            window.open(At.releaseAlpha, "_self")
    } else xi().then(() => Qo(e))
}

function en(e) {
    if (Nt) switch (E("CategoryBlocking", "click", e, ee), ci({
            category: "Category Blocking",
            props: {
                key: "click",
                value: e
            }
        }), e) {
        case "gaming_monthly":
            window.open(Et.gamingMonthly, "_self");
            break;
        case "gambling_monthly":
            window.open(Et.gamblingMonthly, "_self");
            break;
        case "dating_monthly":
            window.open(Et.datingMonthly, "_self");
            break;
        case "social_media_monthly":
            window.open(Et.socialMedia, "_self");
            break;
        default:
            console.log("Switch case not found")
    } else xi().then(() => en(e))
}

function tn() {
    ee = null, te = null, chrome.runtime.setUninstallURL("https://accounts.blockerx.net/chrome-uninstall?uid=anonymous"), ue = [], he = [], ge = [], me = [], oe = "not_present", ie = null, Pe = null, Te = null, ii = {
        balance: 0,
        signupBonusClaimed: !1,
        lastClaimedStreakMilestone: 0,
        lastStreakClaimTimestamp: 0,
        loaded: !1
    }, ti = 0, chrome.storage.local.remove(["coinsBalance", "coinsClaimState", "currentStreakStartTime"]), chrome.storage.local.set({
        userInfo: {
            uid: ee,
            email: te,
            installTime: Se,
            lastActive: (new Date).getTime(),
            partner: {
                status: oe,
                email: ie
            }
        }
    }).then(() => {
        chrome.storage.local.set({
            blockList: {
                keywords: he,
                websites: ue
            }
        }).then(() => {
            chrome.storage.local.set({
                whiteList: {
                    keywords: me,
                    websites: ge
                }
            }).then(() => {
                chrome.storage.local.set({
                    switchStatus: {
                        adult: !1,
                        dailyReport: !1,
                        safeSearch: !0,
                        incognito: !0,
                        blockImage: !1,
                        uninstallNotification: !1,
                        customUrl: !1,
                        customMsg: !1,
                        blocklistSwitch: !0,
                        whitelistSwitch: !0,
                        sentenceSwitch: !0,
                        showNotification: !0,
                        instantApproval: !0,
                        emergencyAccess: !0
                    }
                }).then(() => {
                    chrome.storage.local.set({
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
                    }).then(() => {
                        chrome.storage.local.set({
                            customData: {
                                url: Pe,
                                message: Te
                            }
                        }).then(() => {
                            chrome.storage.local.set({
                                autoOffPornSwitch: !0
                            }).then(() => {
                                location.reload()
                            }).catch(() => {
                                location.reload()
                            })
                        }).catch(() => {
                            location.reload()
                        })
                    }).catch(() => {
                        location.reload()
                    })
                }).catch(() => {
                    location.reload()
                })
            }).catch(() => {
                location.reload()
            })
        }).catch(() => {
            location.reload()
        })
    }).catch(() => {
        location.reload()
    })
}
async function on(e) {
    try {
        const t = await fetch(`${O}/api/v2/feb-26/bricken-alpha-jan26-x7k9p`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    uid: e
                })
            }),
            i = await t.json();
        return 200 === i.status ? {
            status: !0,
            data: i.data
        } : {
            status: !1
        }
    } catch (e) {
        return console.log("Error fetching auth token : ", e), {
            status: !1
        }
    }
}

function nn(e) {
    return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(e)
}

function an(e) {
    const t = Math.floor(e / 1e3),
        i = Math.floor(t / 3600),
        o = t % 3600,
        n = Math.floor(o / 60),
        a = o % 60,
        s = Math.ceil(a);
    return `${i?`${i}hr :`:""}${n?` ${n}min : ${s}s`:` ${s}s`}`
}

function sn(e) {
    const t = e.split(".");
    return t.length > 1 && t[1].length > 0
}
$("#addBlockKeyword").click(function() {
    ! function() {
        const e = $("#block_keyword_input").val().trim();
        let t = !1;
        for (const i in he)
            if (e === Object.values(he[i])[0]) {
                t = !0;
                break
            } if (t) li("info", "You cannot add this keyword, as it is already present in the Blocklist"), $("#block_keyword_input").val("");
        else {
            for (const i in me)
                if (e === Object.values(me[i])[0]) {
                    t = !0;
                    break
                } t ? (li("info", "You cannot add this keyword, as it is already present in the Whitelist"), $("#block_keyword_input").val("")) : e.length < 5 ? li("info", "Keyword should be at least 5 characters") : Go.includes(e) ? $("#commonKeywordPopup").show() : Zo()
        }
    }()
}), $("#continueBlocklistKeyword").click(function() {
    Zo()
}), $("#closeBlocklistKeyword").click(function() {
    $("#commonKeywordPopup").hide()
}), $("#cancelBlocklistKeyword").click(function() {
    $("#commonKeywordPopup").hide()
}), $("#block_website_input").keyup(function() {
    $("#block_website_input").val().trim().length > 0 ? $("#addBlockWebsite").prop("disabled", !1) : $("#addBlockWebsite").prop("disabled", !0)
}), $("#block_keyword_input").keyup(function() {
    $("#block_keyword_input").val().trim().length > 0 ? $("#addBlockKeyword").prop("disabled", !1) : $("#addBlockKeyword").prop("disabled", !0)
}), $("#white_website_input").keyup(function() {
    $("#white_website_input").val().trim().length > 0 ? $("#addWhiteWebsite").prop("disabled", !1) : $("#addWhiteWebsite").prop("disabled", !0)
}), $("#white_keyword_input").keyup(function() {
    $("#white_keyword_input").val().trim().length > 0 ? $("#addWhiteKeyword").prop("disabled", !1) : $("#addWhiteKeyword").prop("disabled", !0)
}), $("#addBlockWebsite").click(async function() {
    const e = $("#block_website_input").val().trim();
    let t = !1;
    for (const i in ue)
        if (e === Object.values(ue[i])[0]) {
            t = !0;
            break
        } if (t) li("info", "You cannot add this website as it is already present in the Blocklist"), $("#block_website_input").val("");
    else {
        for (const i in ge)
            if (e === Object.values(ge[i])[0]) {
                t = !0;
                break
            } if (t) li("info", "You cannot add this website as it is already present in the Whitelist"), $("#block_website_input").val("");
        else {
            const t = e.split(".");
            if ("active" === pe && ee)
                if (0 === fe)
                    if (t.length > 1) {
                        $("#page_loader").show();
                        const t = await jo(ee, "block", "website", e);
                        t.status ? ($("#noBlockedWebsites").hide(), fe += 1, ue.push({
                            [t.id]: e
                        }), $("#currentBlockedItemsList").append(`\n                        <li id=webBlock_${t.id}>\n                            <div class="block_item_name">\n                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                    viewBox="0 0 20 20">\n                                    <g id="Website_icon" data-name="Website icon"\n                                        transform="translate(0)">\n                                        <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                            height="20" transform="translate(0)" fill="none" />\n                                        <g id="website" transform="translate(0.266 0.266)">\n                                            <path id="Path_30" data-name="Path 30"\n                                                d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                            <g id="Group_5" data-name="Group 5">\n                                                <path id="Path_31" data-name="Path 31"\n                                                    d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                    transform="translate(-3 -3)" fill="#394fe1" />\n                                                <path id="Path_32" data-name="Path 32"\n                                                    d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                    transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                <path id="Path_33" data-name="Path 33"\n                                                    d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                    transform="translate(-3.509 -7.019)"\n                                                    fill="#394fe1" />\n                                                <path id="Path_34" data-name="Path 34"\n                                                    d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                    transform="translate(-3.491 -4.318)"\n                                                    fill="#394fe1" />\n                                            </g>\n                                        </g>\n                                    </g>\n                                </svg>\n                                <span>${e}</span>\n                            </div>\n                            <div class="block_item_delete_area">\n                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                            </div>\n                        </li>\n                    `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                    } else li("error", "Invalid Domains");
            else if (t.length > 1) {
                $("#page_loader").show();
                const t = await jo(ee, "block", "website", e);
                t.status ? (fe += 1, ue.push({
                    [t.id]: e
                }), $("#currentBlockedItemsList").append(`\n                        <li id=webBlock_${t.id}>\n                            <div class="block_item_name">\n                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                    viewBox="0 0 20 20">\n                                    <g id="Website_icon" data-name="Website icon"\n                                        transform="translate(0)">\n                                        <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                            height="20" transform="translate(0)" fill="none" />\n                                        <g id="website" transform="translate(0.266 0.266)">\n                                            <path id="Path_30" data-name="Path 30"\n                                                d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                            <g id="Group_5" data-name="Group 5">\n                                                <path id="Path_31" data-name="Path 31"\n                                                    d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                    transform="translate(-3 -3)" fill="#394fe1" />\n                                                <path id="Path_32" data-name="Path 32"\n                                                    d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                    transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                <path id="Path_33" data-name="Path 33"\n                                                    d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                    transform="translate(-3.509 -7.019)"\n                                                    fill="#394fe1" />\n                                                <path id="Path_34" data-name="Path 34"\n                                                    d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                    transform="translate(-3.491 -4.318)"\n                                                    fill="#394fe1" />\n                                            </g>\n                                        </g>\n                                    </g>\n                                </svg>\n                                <span>${e}</span>\n                            </div>\n                            <div class="block_item_delete_area">\n                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                            </div>\n                        </li>\n                    `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
            } else li("error", "Invalid Domains");
            else if (ee)
                if (0 === fe)
                    if (t.length > 1) {
                        $("#page_loader").show();
                        const t = await jo(ee, "block", "website", e);
                        t.status ? ($("#noBlockedWebsites").hide(), fe += 1, Ze ? $("#remainingBlockWebsite").html(1 + Ve - fe + " more") : $("#remainingBlockWebsite").html(3 + Ve - fe + " more"), ue.push({
                            [t.id]: e
                        }), $("#currentBlockedItemsList").append(`\n                        <li id=webBlock_${t.id}>\n                            <div class="block_item_name">\n                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                    viewBox="0 0 20 20">\n                                    <g id="Website_icon" data-name="Website icon"\n                                        transform="translate(0)">\n                                        <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                            height="20" transform="translate(0)" fill="none" />\n                                        <g id="website" transform="translate(0.266 0.266)">\n                                            <path id="Path_30" data-name="Path 30"\n                                                d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                            <g id="Group_5" data-name="Group 5">\n                                                <path id="Path_31" data-name="Path 31"\n                                                    d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                    transform="translate(-3 -3)" fill="#394fe1" />\n                                                <path id="Path_32" data-name="Path 32"\n                                                    d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                    transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                <path id="Path_33" data-name="Path 33"\n                                                    d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                    transform="translate(-3.509 -7.019)"\n                                                    fill="#394fe1" />\n                                                <path id="Path_34" data-name="Path 34"\n                                                    d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                    transform="translate(-3.491 -4.318)"\n                                                    fill="#394fe1" />\n                                            </g>\n                                        </g>\n                                    </g>\n                                </svg>\n                                <span>${e}</span>\n                            </div>\n                            <div class="block_item_delete_area">\n                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                            </div>\n                        </li>\n                    `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                    } else li("error", "Invalid Domains");
            else if (Ze && fe === 1 + Ve) Io("blockWebsiteLimit"), $("#increaseListLimitPopup").show(), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0);
            else if (Ze || fe !== 3 + Ve)
                if (t.length > 1) {
                    $("#page_loader").show();
                    const t = await jo(ee, "block", "website", e);
                    t.status ? (fe += 1, Ze ? $("#remainingBlockWebsite").html(1 + Ve - fe + " more") : $("#remainingBlockWebsite").html(3 + Ve - fe + " more"), ue.push({
                        [t.id]: e
                    }), $("#currentBlockedItemsList").append(`\n                        <li id=webBlock_${t.id}>\n                            <div class="block_item_name">\n                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                    viewBox="0 0 20 20">\n                                    <g id="Website_icon" data-name="Website icon"\n                                        transform="translate(0)">\n                                        <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                            height="20" transform="translate(0)" fill="none" />\n                                        <g id="website" transform="translate(0.266 0.266)">\n                                            <path id="Path_30" data-name="Path 30"\n                                                d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                            <g id="Group_5" data-name="Group 5">\n                                                <path id="Path_31" data-name="Path 31"\n                                                    d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                    transform="translate(-3 -3)" fill="#394fe1" />\n                                                <path id="Path_32" data-name="Path 32"\n                                                    d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                    transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                <path id="Path_33" data-name="Path 33"\n                                                    d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                    transform="translate(-3.509 -7.019)"\n                                                    fill="#394fe1" />\n                                                <path id="Path_34" data-name="Path 34"\n                                                    d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                    transform="translate(-3.491 -4.318)"\n                                                    fill="#394fe1" />\n                                            </g>\n                                        </g>\n                                    </g>\n                                </svg>\n                                <span>${e}</span>\n                            </div>\n                            <div class="block_item_delete_area">\n                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                            </div>\n                        </li>\n                    `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                } else li("error", "Invalid Domains");
            else Io("blockWebsiteLimit"), $("#increaseListLimitPopup").show(), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0);
            else if (0 === fe)
                if (t.length > 1) {
                    $("#noBlockedWebsites").hide(), fe += 1;
                    const t = (new Date).getTime().toString();
                    Ze ? $("#remainingBlockWebsite").html(1 - fe + " more") : $("#remainingBlockWebsite").html(3 - fe + " more"), ue.push({
                        [t]: e
                    }), $("#currentBlockedItemsList").append(`\n                    <li id=webBlock_${t}>\n                        <div class="block_item_name">\n                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                viewBox="0 0 20 20">\n                                <g id="Website_icon" data-name="Website icon"\n                                    transform="translate(0)">\n                                    <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                        height="20" transform="translate(0)" fill="none" />\n                                    <g id="website" transform="translate(0.266 0.266)">\n                                        <path id="Path_30" data-name="Path 30"\n                                            d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                            transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                        <g id="Group_5" data-name="Group 5">\n                                            <path id="Path_31" data-name="Path 31"\n                                                d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                transform="translate(-3 -3)" fill="#394fe1" />\n                                            <path id="Path_32" data-name="Path 32"\n                                                d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                transform="translate(-4.758 -3)" fill="#394fe1" />\n                                            <path id="Path_33" data-name="Path 33"\n                                                d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                transform="translate(-3.509 -7.019)"\n                                                fill="#394fe1" />\n                                            <path id="Path_34" data-name="Path 34"\n                                                d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                transform="translate(-3.491 -4.318)"\n                                                fill="#394fe1" />\n                                        </g>\n                                    </g>\n                                </g>\n                            </svg>\n                            <span>${e}</span>\n                        </div>\n                        <div class="block_item_delete_area">\n                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                        </div>\n                    </li>\n                `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()
                } else li("error", "Invalid Domains");
            else if (Ze && 1 === fe) li("info", "Purchase Premium to get add more Websites in the Blocklist"), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0);
            else if (Ze || 3 !== fe)
                if (t.length > 1) {
                    fe += 1;
                    const t = (new Date).getTime().toString();
                    Ze ? $("#remainingBlockWebsite").html(1 - fe + " more") : $("#remainingBlockWebsite").html(3 - fe + " more"), ue.push({
                        [t]: e
                    }), $("#currentBlockedItemsList").append(`\n                    <li id=webBlock_${t}>\n                        <div class="block_item_name">\n                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                viewBox="0 0 20 20">\n                                <g id="Website_icon" data-name="Website icon"\n                                    transform="translate(0)">\n                                    <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                        height="20" transform="translate(0)" fill="none" />\n                                    <g id="website" transform="translate(0.266 0.266)">\n                                        <path id="Path_30" data-name="Path 30"\n                                            d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                            transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                        <g id="Group_5" data-name="Group 5">\n                                            <path id="Path_31" data-name="Path 31"\n                                                d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                transform="translate(-3 -3)" fill="#394fe1" />\n                                            <path id="Path_32" data-name="Path 32"\n                                                d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                transform="translate(-4.758 -3)" fill="#394fe1" />\n                                            <path id="Path_33" data-name="Path 33"\n                                                d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                transform="translate(-3.509 -7.019)"\n                                                fill="#394fe1" />\n                                            <path id="Path_34" data-name="Path 34"\n                                                d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                transform="translate(-3.491 -4.318)"\n                                                fill="#394fe1" />\n                                        </g>\n                                    </g>\n                                </g>\n                            </svg>\n                            <span>${e}</span>\n                        </div>\n                        <div class="block_item_delete_area">\n                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                        </div>\n                    </li>\n                `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()
                } else li("error", "Invalid Domains");
            else li("info", "Purchase Premium to get add more Websites in the Blocklist"), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0)
        }
    }
    gi(), E("Blocklist", "click", "add_block_website", ee), ci({
        category: "Blocklist",
        props: {
            key: "add_block_website",
            value: e
        }
    })
}), $("#addWhiteWebsite").click(async function() {
    const e = $("#white_website_input").val().trim();
    let t = !1;
    for (const i in ue)
        if (e === Object.values(ue[i])[0]) {
            t = !0;
            break
        } if (t) li("info", "You cannot add this website as it is already present in the Blocklist"), $("#white_website_input").val("");
    else {
        for (const i in ge)
            if (e === Object.values(ge[i])[0]) {
                t = !0;
                break
            } if (t) li("info", "You cannot add this website as it is already present in the Whitelist"), $("#white_website_input").val("");
        else {
            const t = e.split(".");
            if (bo(e), $o("ADD_WHITELIST_WEBSITE_ITEM"), Yi() && "present" === oe && ie && "active" === pe || Ze && "present" === oe && ie && "active" !== pe && ve < 1 + qe || !Ze && "present" === oe && ie && "active" !== pe && ve < 2 + qe) He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
            else if (Yi() && xe && "active" === pe || Ze && xe && "active" !== pe && ve < 1 + qe || !Ze && xe && "active" !== pe && ve < 2 + qe) $("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), He ? $("#approvalMethod2").show() : Ln();
            else if (Yi() && rt && !I.includes(gt) && "windows" === V && ("active" === pe || Ze && "active" !== pe && ye < 1 + ze || !Ze && "active" !== pe && ye < 2 + ze)) $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
            else if ("active" === pe && ee)
                if (0 === ve)
                    if (t.length > 1) {
                        $("#page_loader").show();
                        const t = await jo(ee, "whitelist", "website", e);
                        t.status ? ($("#noWhiteWebsites").hide(), ve += 1, ge.push({
                            [t.id]: e
                        }), $("#currentWhiteWebsitesList").append(`\n                            <li id=webWhite_${t.id}>\n                                <div class="block_item_name">\n                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                        viewBox="0 0 20 20">\n                                        <g id="Website_icon" data-name="Website icon"\n                                            transform="translate(0)">\n                                            <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                height="20" transform="translate(0)" fill="none" />\n                                            <g id="website" transform="translate(0.266 0.266)">\n                                                <path id="Path_30" data-name="Path 30"\n                                                    d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                    transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                                <g id="Group_5" data-name="Group 5">\n                                                    <path id="Path_31" data-name="Path 31"\n                                                        d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                        transform="translate(-3 -3)" fill="#394fe1" />\n                                                    <path id="Path_32" data-name="Path 32"\n                                                        d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                        transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                    <path id="Path_33" data-name="Path 33"\n                                                        d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                        transform="translate(-3.509 -7.019)"\n                                                        fill="#394fe1" />\n                                                    <path id="Path_34" data-name="Path 34"\n                                                        d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                        transform="translate(-3.491 -4.318)"\n                                                        fill="#394fe1" />\n                                                </g>\n                                            </g>\n                                        </g>\n                                    </svg>\n                                    <span>${e}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                    } else li("error", "Invalid Domains");
            else if (t.length > 1) {
                $("#page_loader").show();
                const t = await jo(ee, "whitelist", "website", e);
                t.status ? (ve += 1, ge.push({
                    [t.id]: e
                }), $("#currentWhiteWebsitesList").append(`\n                            <li id=webWhite_${t.id}>\n                                <div class="block_item_name">\n                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                        viewBox="0 0 20 20">\n                                        <g id="Website_icon" data-name="Website icon"\n                                            transform="translate(0)">\n                                            <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                height="20" transform="translate(0)" fill="none" />\n                                            <g id="website" transform="translate(0.266 0.266)">\n                                                <path id="Path_30" data-name="Path 30"\n                                                    d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                    transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                                <g id="Group_5" data-name="Group 5">\n                                                    <path id="Path_31" data-name="Path 31"\n                                                        d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                        transform="translate(-3 -3)" fill="#394fe1" />\n                                                    <path id="Path_32" data-name="Path 32"\n                                                        d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                        transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                    <path id="Path_33" data-name="Path 33"\n                                                        d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                        transform="translate(-3.509 -7.019)"\n                                                        fill="#394fe1" />\n                                                    <path id="Path_34" data-name="Path 34"\n                                                        d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                        transform="translate(-3.491 -4.318)"\n                                                        fill="#394fe1" />\n                                                </g>\n                                            </g>\n                                        </g>\n                                    </svg>\n                                    <span>${e}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
            } else li("error", "Invalid Domains");
            else if (ee)
                if (0 === ve)
                    if (t.length > 1) {
                        $("#page_loader").show();
                        const t = await jo(ee, "whitelist", "website", e);
                        t.status ? ($("#noWhiteWebsites").hide(), ve += 1, Ze ? $("#remainingWhiteWebsite").html(1 + qe - ve + " more") : $("#remainingWhiteWebsite").html(2 + qe - ve + " more"), ge.push({
                            [t.id]: e
                        }), $("#currentWhiteWebsitesList").append(`\n                            <li id=webWhite_${t.id}>\n                                <div class="block_item_name">\n                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                        viewBox="0 0 20 20">\n                                        <g id="Website_icon" data-name="Website icon"\n                                            transform="translate(0)">\n                                            <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                height="20" transform="translate(0)" fill="none" />\n                                            <g id="website" transform="translate(0.266 0.266)">\n                                                <path id="Path_30" data-name="Path 30"\n                                                    d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                    transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                                <g id="Group_5" data-name="Group 5">\n                                                    <path id="Path_31" data-name="Path 31"\n                                                        d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                        transform="translate(-3 -3)" fill="#394fe1" />\n                                                    <path id="Path_32" data-name="Path 32"\n                                                        d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                        transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                    <path id="Path_33" data-name="Path 33"\n                                                        d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                        transform="translate(-3.509 -7.019)"\n                                                        fill="#394fe1" />\n                                                    <path id="Path_34" data-name="Path 34"\n                                                        d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                        transform="translate(-3.491 -4.318)"\n                                                        fill="#394fe1" />\n                                                </g>\n                                            </g>\n                                        </g>\n                                    </svg>\n                                    <span>${e}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                    } else li("error", "Invalid Domains");
            else if (Ze && ve === 1 + qe) $("#increaseListLimitPopup").show(), Io("whiteWebsiteLimit"), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0);
            else if (Ze || ve !== 2 + qe)
                if (t.length > 1) {
                    $("#page_loader").show();
                    const t = await jo(ee, "whitelist", "website", e);
                    t.status ? (ve += 1, Ze ? $("#remainingWhiteWebsite").html(1 + qe - ve + " more") : $("#remainingWhiteWebsite").html(2 + qe - ve + " more"), ge.push({
                        [t.id]: e
                    }), $("#currentWhiteWebsitesList").append(`\n                            <li id=webWhite_${t.id}>\n                                <div class="block_item_name">\n                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                        viewBox="0 0 20 20">\n                                        <g id="Website_icon" data-name="Website icon"\n                                            transform="translate(0)">\n                                            <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                height="20" transform="translate(0)" fill="none" />\n                                            <g id="website" transform="translate(0.266 0.266)">\n                                                <path id="Path_30" data-name="Path 30"\n                                                    d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                    transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                                <g id="Group_5" data-name="Group 5">\n                                                    <path id="Path_31" data-name="Path 31"\n                                                        d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                        transform="translate(-3 -3)" fill="#394fe1" />\n                                                    <path id="Path_32" data-name="Path 32"\n                                                        d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                        transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                    <path id="Path_33" data-name="Path 33"\n                                                        d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                        transform="translate(-3.509 -7.019)"\n                                                        fill="#394fe1" />\n                                                    <path id="Path_34" data-name="Path 34"\n                                                        d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                        transform="translate(-3.491 -4.318)"\n                                                        fill="#394fe1" />\n                                                </g>\n                                            </g>\n                                        </g>\n                                    </svg>\n                                    <span>${e}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                } else li("error", "Invalid Domains");
            else Io("whiteWebsiteLimit"), $("#increaseListLimitPopup").show(), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0);
            else if (0 === ve)
                if (t.length > 1) {
                    $("#noWhiteWebsites").hide(), ve += 1;
                    const t = (new Date).getTime().toString();
                    Ze ? $("#remainingWhiteWebsite").html(1 - ve + " more") : $("#remainingWhiteWebsite").html(2 - ve + " more"), ge.push({
                        [t]: e
                    }), $("#currentWhiteWebsitesList").append(`\n                        <li id=webWhite_${t}>\n                            <div class="block_item_name">\n                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                    viewBox="0 0 20 20">\n                                    <g id="Website_icon" data-name="Website icon"\n                                        transform="translate(0)">\n                                        <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                            height="20" transform="translate(0)" fill="none" />\n                                        <g id="website" transform="translate(0.266 0.266)">\n                                            <path id="Path_30" data-name="Path 30"\n                                                d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                            <g id="Group_5" data-name="Group 5">\n                                                <path id="Path_31" data-name="Path 31"\n                                                    d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                    transform="translate(-3 -3)" fill="#394fe1" />\n                                                <path id="Path_32" data-name="Path 32"\n                                                    d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                    transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                <path id="Path_33" data-name="Path 33"\n                                                    d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                    transform="translate(-3.509 -7.019)"\n                                                    fill="#394fe1" />\n                                                <path id="Path_34" data-name="Path 34"\n                                                    d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                    transform="translate(-3.491 -4.318)"\n                                                    fill="#394fe1" />\n                                            </g>\n                                        </g>\n                                    </g>\n                                </svg>\n                                <span>${e}</span>\n                            </div>\n                            <div class="block_item_delete_area">\n                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                            </div>\n                        </li>\n                    `), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0), bi()
                } else li("error", "Invalid Domains");
            else if (Ze && 1 === ve) li("info", "Purchase Premium to get add more Websites in the Whitelist"), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0);
            else if (Ze || 2 !== ve)
                if (t.length > 1) {
                    ve += 1;
                    const t = (new Date).getTime().toString();
                    Ze ? $("#remainingWhiteWebsite").html(1 - ve + " more") : $("#remainingWhiteWebsite").html(2 - ve + " more"), ge.push({
                        [t]: e
                    }), $("#currentWhiteWebsitesList").append(`\n                        <li id=webWhite_${t}>\n                            <div class="block_item_name">\n                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                    viewBox="0 0 20 20">\n                                    <g id="Website_icon" data-name="Website icon"\n                                        transform="translate(0)">\n                                        <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                            height="20" transform="translate(0)" fill="none" />\n                                        <g id="website" transform="translate(0.266 0.266)">\n                                            <path id="Path_30" data-name="Path 30"\n                                                d="M14.184,4.1A8.309,8.309,0,0,1,19.8,11.588,8.011,8.011,0,0,1,11.338,19.9C7.894,19.9,5.123,17.354,4,14.284a8.959,8.959,0,1,0,17.747-2.471A8.673,8.673,0,0,0,14.184,4.1Z"\n                                                transform="translate(-3.251 -3.276)" fill="#1ce7b2" />\n                                            <g id="Group_5" data-name="Group 5">\n                                                <path id="Path_31" data-name="Path 31"\n                                                    d="M12.734,22.469a9.734,9.734,0,1,1,9.734-9.734A9.715,9.715,0,0,1,12.734,22.469Zm0-17.971a8.237,8.237,0,1,0,8.237,8.237A8.213,8.213,0,0,0,12.734,4.5Z"\n                                                    transform="translate(-3 -3)" fill="#394fe1" />\n                                                <path id="Path_32" data-name="Path 32"\n                                                    d="M14.493,22.469c-2.546,0-4.493-4.193-4.493-9.734S11.947,3,14.493,3s4.493,4.193,4.493,9.734S17.039,22.469,14.493,22.469Zm0-17.971c-1.423,0-3,3.519-3,8.237s1.572,8.237,3,8.237,3-3.519,3-8.237S15.916,4.5,14.493,4.5Z"\n                                                    transform="translate(-4.758 -3)" fill="#394fe1" />\n                                                <path id="Path_33" data-name="Path 33"\n                                                    d="M20.731,22.519a1.064,1.064,0,0,1-.449-.15A12.084,12.084,0,0,0,13.243,20.5,12.084,12.084,0,0,0,6.2,22.37a.736.736,0,0,1-1.048-.225.71.71,0,0,1,.15-.973A13.847,13.847,0,0,1,13.243,19a13.847,13.847,0,0,1,7.937,2.172.805.805,0,0,1,.15,1.048A.924.924,0,0,1,20.731,22.519Z"\n                                                    transform="translate(-3.509 -7.019)"\n                                                    fill="#394fe1" />\n                                                <path id="Path_34" data-name="Path 34"\n                                                    d="M13.226,11.806A13.847,13.847,0,0,1,5.288,9.634a.729.729,0,0,1-.225-.973.736.736,0,0,1,1.048-.225.073.073,0,0,1,.075.075,12.683,12.683,0,0,0,7.039,1.8,12.084,12.084,0,0,0,7.039-1.872.743.743,0,1,1,.973,1.123.073.073,0,0,0-.075.075,13.847,13.847,0,0,1-7.937,2.172Z"\n                                                    transform="translate(-3.491 -4.318)"\n                                                    fill="#394fe1" />\n                                            </g>\n                                        </g>\n                                    </g>\n                                </svg>\n                                <span>${e}</span>\n                            </div>\n                            <div class="block_item_delete_area">\n                                <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                            </div>\n                        </li>\n                    `), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0), bi()
                } else li("error", "Invalid Domains");
            else li("info", "Purchase Premium to get add more Websites in the Whitelist"), $("#white_website_input").val(""), $("#addWhiteWebsite").prop("disabled", !0)
        }
    }
    gi(), E("Whitelist", "click", "add_white_website", ee), ci({
        category: "Whitelist",
        props: {
            key: "add_white_website",
            value: e
        }
    })
}), $("#addWhiteKeyword").click(async function() {
    const e = $("#white_keyword_input").val().trim();
    let t = !1;
    for (const i in he)
        if (e === Object.values(he[i])[0]) {
            t = !0;
            break
        } if (t) li("info", "You cannot add this keyword, as it is already present in the Blocklist"), $("#white_keyword_input").val("");
    else {
        for (const i in me)
            if (e === Object.values(me[i])[0]) {
                t = !0;
                break
            } if (t) li("info", "You cannot add this keyword, as it is already present in the Whitelist"), $("#white_keyword_input").val("");
        else if (bo(e), $o("ADD_WHITELIST_KEYWORD_ITEM"), Yi() && "present" === oe && ie && "active" === pe || Ze && "present" === oe && ie && "active" !== pe && ye < 1 + ze || !Ze && "present" === oe && ie && "active" !== pe && ye < 2 + ze) $("#submitOtpButton2").hide(), $("#submitOtpButton").show(), He ? $("#approvalMethod").show() : Ln();
        else if (Yi() && xe && "active" === pe || Ze && xe && "active" !== pe && ye < 1 + ze || !Ze && xe && "active" !== pe && ye < 2 + ze) $("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), He ? $("#approvalMethod2").show() : Ln();
        else if (Yi() && rt && !I.includes(gt) && "windows" === V && ("active" === pe || Ze && "active" !== pe && ye < 1 + ze || !Ze && "active" !== pe && ye < 2 + ze)) $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
        else if ("active" === pe && ee)
            if (0 === ye)
                if (e.length > 3) {
                    $("#page_loader").show();
                    const t = await jo(ee, "whitelist", "keyword", e);
                    t.status ? ($("#noWhiteKeyword").hide(), ye += 1, me.push({
                        [t.id]: e
                    }), $("#currentWhiteKeywordsList").append(`\n                                <li id=keyWhite_${t.id}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>    \n                            `), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                } else li("error", "Invalid Domains");
        else if (e.length > 3) {
            $("#page_loader").show();
            const t = await jo(ee, "whitelist", "keyword", e);
            t.status ? (ye += 1, me.push({
                [t.id]: e
            }), $("#currentWhiteKeywordsList").append(`\n                                <li id=keyWhite_${t.id}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>    \n                            `), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
        } else li("error", "Invalid Domains");
        else if (ee)
            if (0 === ye)
                if (e.length > 3) {
                    $("#page_loader").show();
                    const t = await jo(ee, "whitelist", "keyword", e);
                    t.status ? ($("#noWhiteKeyword").hide(), ye += 1, Ze ? $("#remainingWhiteKeyword").html(1 + ze - ye + " more") : $("#remainingWhiteKeyword").html(2 + ze - ye + " more"), me.push({
                        [t.id]: e
                    }), $("#currentWhiteKeywordsList").append(`\n                                    <li id=keyWhite_${t.id}>\n                                        <div class="block_item_name">\n                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                                viewBox="0 0 20 20">\n                                                <g id="Keyword_icon" data-name="Keyword icon"\n                                                    transform="translate(0)">\n                                                    <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                        height="20" transform="translate(0)" fill="none" />\n                                                    <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                        <path id="Path_11611" data-name="Path 11611"\n                                                            d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                            transform="translate(0 0)" fill="#394fe1"\n                                                            fill-rule="evenodd" />\n                                                        <path id="Path_11612" data-name="Path 11612"\n                                                            d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                            transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                            fill-rule="evenodd" />\n                                                        <path id="Path_11613" data-name="Path 11613"\n                                                            d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                            transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                            fill-rule="evenodd" />\n                                                    </g>\n                                                </g>\n                                            </svg>\n                                            <span>${e}</span>\n                                        </div>\n                                        <div class="block_item_delete_area">\n                                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                        </div>\n                                    </li>    \n                                `), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
                } else li("error", "Invalid Domains");
        else if (Ze && ye === 1 + ze) Io("whiteKeywordLimit"), $("#increaseListLimitPopup").show(), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0);
        else if (Ze || ye !== 2 + ze)
            if (e.length > 3) {
                $("#page_loader").show();
                const t = await jo(ee, "whitelist", "keyword", e);
                t.status ? (ye += 1, Ze ? $("#remainingWhiteKeyword").html(1 + ze - ye + " more") : $("#remainingWhiteKeyword").html(2 + ze - ye + " more"), me.push({
                    [t.id]: e
                }), $("#currentWhiteKeywordsList").append(`\n                                    <li id=keyWhite_${t.id}>\n                                        <div class="block_item_name">\n                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                                viewBox="0 0 20 20">\n                                                <g id="Keyword_icon" data-name="Keyword icon"\n                                                    transform="translate(0)">\n                                                    <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                        height="20" transform="translate(0)" fill="none" />\n                                                    <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                        <path id="Path_11611" data-name="Path 11611"\n                                                            d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                            transform="translate(0 0)" fill="#394fe1"\n                                                            fill-rule="evenodd" />\n                                                        <path id="Path_11612" data-name="Path 11612"\n                                                            d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                            transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                            fill-rule="evenodd" />\n                                                        <path id="Path_11613" data-name="Path 11613"\n                                                            d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                            transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                            fill-rule="evenodd" />\n                                                    </g>\n                                                </g>\n                                            </svg>\n                                            <span>${e}</span>\n                                        </div>\n                                        <div class="block_item_delete_area">\n                                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                        </div>\n                                    </li>    \n                                `), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0), bi()) : li("error", "Something went wrong, Pls try again"), $("#page_loader").hide()
            } else li("error", "Invalid Domains");
        else Io("whiteKeywordLimit"), $("#increaseListLimitPopup").show(), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0);
        else if (0 === ye)
            if (e.length > 3) {
                $("#noWhiteKeyword").hide(), ye += 1;
                const t = (new Date).getTime().toString();
                Ze ? $("#remainingWhiteKeyword").html(1 - ye + " more") : $("#remainingWhiteKeyword").html(2 - ye + " more"), me.push({
                    [t]: e
                }), $("#currentWhiteKeywordsList").append(`\n                                <li id=keyWhite_${t}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>    \n                            `), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0), bi()
            } else li("error", "Invalid Domains");
        else if (Ze && 1 === ye) li("info", "Purchase Premium to get add more Keywords in the Whitelist"), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0);
        else if (Ze || 2 !== ye)
            if (e.length > 3) {
                ye += 1;
                const t = (new Date).getTime().toString();
                Ze ? $("#remainingWhiteKeyword").html(1 - ye + " more") : $("#remainingWhiteKeyword").html(2 - ye + " more"), me.push({
                    [t]: e
                }), $("#currentWhiteKeywordsList").append(`\n                                <li id=keyWhite_${t}>\n                                    <div class="block_item_name">\n                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\n                                            viewBox="0 0 20 20">\n                                            <g id="Keyword_icon" data-name="Keyword icon"\n                                                transform="translate(0)">\n                                                <rect id="Rectangle_8" data-name="Rectangle 8" width="20"\n                                                    height="20" transform="translate(0)" fill="none" />\n                                                <g id="Icon" transform="translate(-1.389 -1.25)">\n                                                    <path id="Path_11611" data-name="Path 11611"\n                                                        d="M19.529,7.914a1.624,1.624,0,0,0-.477-1.151L14.016,1.727a1.624,1.624,0,0,0-1.151-.477H5.808A2.557,2.557,0,0,0,3.25,3.808V18.692A2.557,2.557,0,0,0,5.808,21.25H16.971a2.558,2.558,0,0,0,2.558-2.558Zm-1.4,0V18.692a1.163,1.163,0,0,1-1.163,1.163H5.808a1.162,1.162,0,0,1-1.163-1.163V3.808A1.162,1.162,0,0,1,5.808,2.645h7.057a.233.233,0,0,1,.165.068L18.066,7.75A.233.233,0,0,1,18.134,7.914Z"\n                                                        transform="translate(0 0)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11612" data-name="Path 11612"\n                                                        d="M13.25,2.448V5.7a2.558,2.558,0,0,0,2.558,2.558h3.256a.7.7,0,1,0,0-1.4H15.808A1.163,1.163,0,0,1,14.645,5.7V2.448a.7.7,0,1,0-1.4,0Z"\n                                                        transform="translate(-0.698 -0.035)" fill="#394fe1"\n                                                        fill-rule="evenodd" />\n                                                    <path id="Path_11613" data-name="Path 11613"\n                                                        d="M8.27,12.117l1.163,4.651a.7.7,0,0,0,1.325.09l.98-2.451.98,2.451a.7.7,0,0,0,1.325-.09l1.163-4.651a.7.7,0,1,0-1.354-.339l-.639,2.558-.827-2.067a.7.7,0,0,0-1.295,0l-.827,2.067-.639-2.558a.7.7,0,1,0-1.354.339Z"\n                                                        transform="translate(-0.349 -0.698)" fill="#1ce7b2"\n                                                        fill-rule="evenodd" />\n                                                </g>\n                                            </g>\n                                        </svg>\n                                        <span>${e}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>    \n                            `), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0), bi()
            } else li("error", "Invalid Domains");
        else li("info", "Purchase Premium to get add more Keywords in the Whitelist"), $("#white_keyword_input").val(""), $("#addWhiteKeyword").prop("disabled", !0)
    }
    E("Whitelist", "click", "add_white_keyword", ee), ci({
        category: "Whitelist",
        props: {
            key: "add_white_keyword",
            value: e
        }
    })
}), $("#block_website_input").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#addBlockWebsite").prop("disabled") || $("#addBlockWebsite").click()
}), $("#block_keyword_input").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#addBlockKeyword").prop("disabled") || $("#addBlockKeyword").click()
}), $("#white_website_input").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#addWhiteWebsite").prop("disabled") || $("#addWhiteWebsite").click()
}), $("#white_keyword_input").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#addWhiteKeyword").prop("disabled") || $("#addWhiteKeyword").click()
}), $(document).on("click", ".toggle_item", function() {
    zo($(this).parent().attr("id"))
}), $(document).on("click", ".block_item_delete_area", async function() {
    const e = $(this).parent().attr("id"),
        t = e.split("_"),
        i = t[0],
        o = t[1],
        n = t[2] && "cond" === t[2];
    let a = null,
        s = null,
        l = null,
        c = null;
    if (Yi() && "present" === oe && ie && ("webBlock" === i || "keyBlock" === i)) bo(e), "webBlock" === i ? $o("DELETE_BLOCK_WEBSITE_ITEM") : "keyBlock" === i && $o("DELETE_BLOCK_KEYWORD_ITEM"), He ? $("#approvalMethod").show() : Ln();
    else if (Yi() && xe && ("webBlock" === i || "keyBlock" === i)) bo(e), "webBlock" === i ? $o("DELETE_BLOCK_WEBSITE_ITEM") : "keyBlock" === i && $o("DELETE_BLOCK_KEYWORD_ITEM"), He ? $("#approvalMethod2").show() : Ln();
    else if (!Yi() || !rt || I.includes(gt) || "windows" !== V || "webBlock" !== i && "keyBlock" !== i) {
        let t = null;
        if ("active" === pe && ee) {
            if ($("#page_loader").show(), t = n ? await qo(ee, o) : await Yo(ee, o), t) switch ($(`#${e}`).hide(), i) {
                case "keyBlock":
                    for (const e in he)
                        if (Object.keys(he[e])[0] === o) {
                            he.splice(e, 1);
                            break
                        } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : be -= 1, s = _e.length, a = we.length, 0 === fe && 0 === be && 0 === s && 0 === a && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                    break;
                case "webBlock":
                    for (const e in ue)
                        if (Object.keys(ue[e])[0] === o) {
                            ue.splice(e, 1);
                            break
                        } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : fe -= 1, s = _e.length, a = we.length, 0 === fe && 0 === be && 0 === s && 0 === a && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                    break;
                case "keyWhite":
                    for (const e in me)
                        if (Object.keys(me[e])[0] === o) {
                            me.splice(e, 1);
                            break
                        } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ye -= 1, c = ke.length, l = $e.length, 0 === ve && 0 === ye && 0 === c && 0 === l && $("#noWhiteWebsite").show(), bi(), n && (ki(), $i());
                    break;
                case "webWhite":
                    for (const e in ge)
                        if (Object.keys(ge[e])[0] === o) {
                            ge.splice(e, 1);
                            break
                        } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ve -= 1, c = ke.length, l = $e.length, 0 === ve && 0 === ye && 0 === c && 0 === l && $("#noWhiteWebsites").show(), bi(), n && (ki(), $i())
            } else li("error", "Something went wrong, Pls try again");
            $("#page_loader").hide()
        } else if (ee) {
            if ($("#page_loader").show(), t = n ? await qo(ee, o) : await Yo(ee, o), t) switch ($(`#${e}`).hide(), i) {
                case "keyBlock": {
                    for (const e in he)
                        if (Object.keys(he[e])[0] === o) {
                            he.splice(e, 1);
                            break
                        } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : be -= 1;
                    const e = fe + be + _e.length + we.length,
                        t = Ze ? 1 + Ve : 3 + Ve;
                    $("#remainingBlockWebsite").html(t - e + " more"), s = _e.length, a = we.length, 0 === fe && 0 === be && 0 === s && 0 === a && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                    break
                }
                case "webBlock": {
                    for (const e in ue)
                        if (Object.keys(ue[e])[0] === o) {
                            ue.splice(e, 1);
                            break
                        } n ? (_e = _e.filter(e => e._id !== o), we = we.filter(e => e._id !== o)) : fe -= 1;
                    const e = fe + be + _e.length + we.length,
                        t = Ze ? 1 + Ve : 3 + Ve;
                    $("#remainingBlockWebsite").html(t - e + " more"), s = _e.length, a = we.length, 0 === fe && 0 === be && 0 === s && 0 === a && $("#noBlockedWebsites").show(), mi(), n && (_i(), wi());
                    break
                }
                case "keyWhite": {
                    for (const e in me)
                        if (Object.keys(me[e])[0] === o) {
                            me.splice(e, 1);
                            break
                        } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ye -= 1;
                    const e = ve + ye + ke.length + $e.length,
                        t = Ze ? 1 + qe : 2 + qe;
                    $("#remainingWhiteWebsite").html(t - e + " more"), c = ke.length, l = $e.length, 0 === ve && 0 === ye && 0 === c && 0 === l && $("#noWhiteWebsites").show(), bi(), n && (ki(), $i());
                    break
                }
                case "webWhite": {
                    for (const e in ge)
                        if (Object.keys(ge[e])[0] === o) {
                            ge.splice(e, 1);
                            break
                        } n ? (ke = ke.filter(e => e._id !== o), $e = $e.filter(e => e._id !== o)) : ve -= 1;
                    const e = ve + ye + ke.length + $e.length,
                        t = Ze ? 1 + qe : 2 + qe;
                    $("#remainingWhiteWebsite").html(t - e + " more"), c = ke.length, l = $e.length, 0 === ve && 0 === ye && 0 === c && 0 === l && $("#noWhiteWebsites").show(), bi(), n && (ki(), $i());
                    break
                }
            } else li("error", "Something went wrong, Pls try again");
            $("#page_loader").hide()
        } else {
            switch ($("#page_loader").show(), $(`#${e}`).hide(), i) {
                case "keyBlock":
                    for (const e in he)
                        if (Object.keys(he[e])[0] === o) {
                            he.splice(e, 1);
                            break
                        } be -= 1, 0 === be && $("#noBlockedKeywords").show(), Ze ? $("#remainingBlockKeyword").html(1 - be + " more") : $("#remainingBlockKeyword").html(3 - be + " more"), mi();
                    break;
                case "webBlock":
                    for (const e in ue)
                        if (Object.keys(ue[e])[0] === o) {
                            ue.splice(e, 1);
                            break
                        } fe -= 1, 0 === fe && $("#noBlockedWebsites").show(), Ze ? $("#remainingBlockWebsite").html(1 - fe + " more") : $("#remainingBlockWebsite").html(3 - fe + " more"), mi();
                    break;
                case "keyWhite":
                    for (const e in me)
                        if (Object.keys(me[e])[0] === o) {
                            me.splice(e, 1);
                            break
                        } ye -= 1, 0 === ye && $("#noWhiteKeyword").show(), Ze ? $("#remainingWhiteKeyword").html(1 - ye + " more") : $("#remainingWhiteKeyword").html(2 - ye + " more"), bi();
                    break;
                case "webWhite":
                    for (const e in ge)
                        if (Object.keys(ge[e])[0] === o) {
                            ge.splice(e, 1);
                            break
                        } ve -= 1, 0 === ve && $("#noWhiteWebsites").show(), Ze ? $("#remainingWhiteWebsite").html(1 - ve + " more") : $("#remainingWhiteWebsite").html(2 - ve + " more"), bi()
            }
            $("#page_loader").hide()
        }
    } else bo(e), "webBlock" === i ? $o("DELETE_BLOCK_WEBSITE_ITEM") : "keyBlock" === i && $o("DELETE_BLOCK_KEYWORD_ITEM"), $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
    gi(), ci({
        category: "UserBlocklist",
        props: {
            key: "delete",
            value: i
        }
    })
}), $("#prevent_logout_switch_mac").click(function() {
    E("Mac Feature", "click", "prevent_logout_switch_mac", ee), ci({
        category: "Mac Feature",
        props: {
            key: "click",
            value: "prevent_logout_switch_mac"
        }
    }), window.open("https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086", "_self")
}), $("#other_browser_switch_mac").click(function() {
    E("Mac Feature", "click", "other_browser_switch_mac", ee), ci({
        category: "Mac Feature",
        props: {
            key: "click",
            value: "other_browser_switch_mac"
        }
    }), window.open("https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086", "_self")
}), $("#panic_switch_mac").click(function() {
    E("Mac Feature", "click", "panic_switch_mac", ee), ci({
        category: "Mac Feature",
        props: {
            key: "click",
            value: "panic_switch_mac"
        }
    }), window.open("https://apps.apple.com/us/app/blockerx-pornblocker-app/id1522854086", "_self")
}), $("#openLifetimePurchasePage, #openLifetimePurchasePage2").click(function() {
    Jo("lifetime")
}), $("#openLifetimePageDeveloping, #openLifetimePageDeveloping2").click(function() {
    Jo("lifetime_developing")
}), $("#openAnnualPurchasePage, #openAnnualPurchasePage2").click(function() {
    Jo("annual")
}), $("#openMonthlyPurchasePage, #openMonthlyPurchasePage2").click(function() {
    Jo("monthly")
}), $("#openLifetimePurchasePageMac").click(function() {
    Jo("macOs_lifetime")
}), $("#openAnnualPurchasePageMac").click(function() {
    Jo("macOs_annual")
}), $("#openMonthlyPurchasePageMac").click(function() {
    Jo("macOs_monthly")
}), $("#openAnnualPurchasePageDeveloping, #openAnnualPurchasePageDeveloping2").click(function() {
    Jo("developing_annual")
}), $("#openBiAnnualPurchasePageDeveloping").click(function() {
    Jo("developing_biannual")
}), $("#openMonthlyPurchasePageDeveloping, #openMonthlyPurchasePageDeveloping2").click(function() {
    Jo("developing_monthly")
}), $("#getPremiumAreabtn1").click(function() {
    Xo("premium_redirect_blockWebsite")
}), $("#getPremiumAreabtn2").click(function() {
    Xo("premium_redirect_blockKeyword")
}), $("#getPremiumAreabtn3").click(function() {
    Xo("premium_redirect_whiteWebsite")
}), $("#getPremiumAreabtn4").click(function() {
    Xo("premium_redirect_whiteKeyword")
}), $("#getPremiumAreabtn5").click(function() {
    Xo("premium_redirect_browsingStats")
}), $("#getPremium").click(function() {
    Xo("premium_redirect_main")
}), $("#getPremiumDirect").click(function() {
    Jo("monthly")
}), $("#getAnnualPremiumDirectDevelopedNew").click(function() {
    return E("Premium", "click", "annual_pageEnd", ee), ci({
        category: "Premium",
        props: {
            key: "click",
            value: "annual_pageEnd"
        }
    }), Nt ? "new_ui" === oi ? window.open(Bt.annualDevelopedDashboardPlan, "_self") : window.open(yt.annualDevelopedDashboardPlan, "_self") : xi().then(() => $(this).trigger("click"))
}), $("#getAnnualPremiumDirectDevelopingNew").click(function() {
    return E("Premium", "click", "annual_developing_pageEnd", ee), ci({
        category: "Premium",
        props: {
            key: "click",
            value: "annual_developing_pageEnd"
        }
    }), Nt ? "new_ui" === oi ? window.open(Pt.annualDevelopingDashboardPlan, "_self") : window.open(St.annualDevelopingDashboardPlan, "_self") : xi().then(() => $(this).trigger("click"))
}), $("#recoveryRoadMapBuyBtn1").click(function() {
    Qo("rrm")
}), $("#recoveryRoadMapBuyBtn2").click(function() {
    Qo("rrm")
}), $("#recoveryRoadMapBuyBtn3").click(function() {
    Qo("rrm")
}), $("#recoveryRoadMapBuyBtn4").click(function() {
    Qo("rrm")
}), $("#recoveryRoadMapBuyBtn5").click(function() {
    Qo("rrm")
}), $("#edHandbookBuyBtn1").click(function() {
    Qo("ed")
}), $("#edHandbookBuyBtn2").click(function() {
    Qo("ed")
}), $("#edHandbookBuyBtn3").click(function() {
    Qo("ed")
}), $("#edHandbookBuyBtn4").click(function() {
    Qo("ed")
}), $("#noNutNovemberBuyBtn1").click(function() {
    Qo("nnn")
}), $("#noNutNovemberBuyBtn2").click(function() {
    Qo("nnn")
}), $("#noNutNovemberBuyBtn3").click(function() {
    Qo("nnn")
}), $("#noNutNovemberBuyBtn4").click(function() {
    Qo("nnn")
}), $("#releaseYourAlphaBuyBtn1").click(function() {
    Qo("alpha")
}), $("#releaseYourAlphaBuyBtn2").click(function() {
    Qo("alpha")
}), $("#releaseYourAlphaBuyBtn3").click(function() {
    Qo("alpha")
}), $("#releaseYourAlphaBuyBtn4").click(function() {
    Qo("alpha")
}), $("#get_gaming_continue").click(function() {
    en("gaming_monthly")
}), $("#get_gambling_continue").click(function() {
    en("gambling_monthly")
}), $("#get_dating_continue").click(function() {
    en("dating_monthly")
}), $("#get_social_continue").click(function() {
    en("social_media_monthly")
}), $("#get_gaming_continue2").click(function() {
    en("gaming_monthly")
}), $("#get_gambling_continue2").click(function() {
    en("gambling_monthly")
}), $("#get_dating_continue2").click(function() {
    en("dating_monthly")
}), $("#get_social_continue2").click(function() {
    en("social_media_monthly")
}), $("#getPremiumWithAllCategoriesDeveloping").click(function() {
    return E("CategoryBlocking", "click", "premium_and_category_bundle_developing", ee), ci({
        category: "Category Blocking",
        props: {
            key: "click",
            value: "Premium and Category Bundle developing"
        }
    }), Nt ? window.open(Et.premiumWithAllCategoriesDevelopingAnnual, "_self") : xi().then(() => $(this).trigger("click"))
}), $("#getPremiumWithAllCategoriesDeveloped").click(function() {
    E("CategoryBlocking", "click", "premium_and_category_bundle_developed", ee), ci({
        category: "Category Blocking",
        props: {
            key: "click",
            value: "Premium and Category Bundle developed"
        }
    }), window.open(Et.premiumWithAllCategoriesDevelopedAnnual, "_self")
}), $("#getAllCategories").click(function() {
    return E("CategoryBlocking", "click", "category_bundle", ee), ci({
        category: "Category Blocking",
        props: {
            key: "click",
            value: "Category Bundle"
        }
    }), Nt ? window.open(Et.allCategoryBundle, "_self") : xi().then(() => $(this).trigger("click"))
}), $("#openEnableDisableGuide").click(function() {
    li("info", "If you disable the switch, the keyword, website present in your blocklist won't be blocked.")
}), $("#openEnableDisableGuideWhitelist").click(function() {
    li("info", "If you disable the switch, the keyword, website present in your blocklist won't be blocked.")
}), $("#openGuidePopup").click(function() {
    $("#guide_to_add_websites").fadeIn()
}), $("#openGuidePopupKey").click(function() {
    $("#guide_to_add_websites").fadeIn()
}), $("#openGuidePopupWhitelistWeb").click(function() {
    $("#guide_to_add_websites").fadeIn()
}), $("#openGuidePopupWhitelistKey").click(function() {
    $("#guide_to_add_websites").fadeIn()
}), $("#guidePopClose").click(function() {
    $("#guide_to_add_websites").fadeOut()
}), $("#loginBtn").click(function() {
    $("#submitForLogin").prop("disabled", !0), $("#emailForLogin").val(""), $("#passwordForLogin").val(""), $("#showLoginPassword").show(), $("#hideLoginPassword").hide(), $("#passwordForLogin").attr("type", "password"), $("#passwordForLoginCorrect").hide(), $("#passwordForLoginIncorrect").hide(), $("#emailForLoginCorrect").hide(), $("#emailForLoginIncorrect").hide(), $("#loginPop").fadeIn(), E("Auth", "click", "login_button", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "login_button"
        }
    })
}), $("#logoutBtn").click(function() {
    $("#profile_popup").hide(), $("#logoutPop").fadeIn(), E("Auth", "click", "logout_button", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "logout_button"
        }
    })
}), $("#signupPopClose").click(function() {
    $("#signupPop").fadeOut(), $("#submitForSignup").prop("disabled", !0), $("#emailForSignup").val(""), $("#password1ForSignup").val(""), $("#password2ForSignup").val(""), $("#showSignUpPassword2").show(), $("#hideSignUpPassword2").hide(), $("#showSignUpPassword").show(), $("#hideSignUpPassword").hide(), $("#password1ForSignup").attr("type", "password"), $("#password2ForSignup").attr("type", "password"), $("#password1ForSignupIncorrect").hide(), $("#password1ForSignupCorrect").hide(), $("#password2ForSignupIncorrect").hide(), $("#password2ForSignupCorrect").hide(), $("#emailForSignupCorrect").hide(), $("#emailForSignupIncorrect").hide(), E("Auth", "click", "close_signup_popup", ee), ci({
        category: "Auth",
        props: {
            key: "close",
            value: "signup_popup"
        }
    })
}), $("#loginPopClose").click(function() {
    $("#loginPop").fadeOut(), $("#submitForLogin").prop("disabled", !0), $("#emailForLogin").val(""), $("#passwordForLogin").val(""), $("#showLoginPassword").show(), $("#hideLoginPassword").hide(), $("#passwordForLogin").attr("type", "password"), $("#passwordForLoginCorrect").hide(), $("#passwordForLoginIncorrect").hide(), $("#emailForLoginCorrect").hide(), $("#emailForLoginIncorrect").hide(), E("Auth", "click", "close_login_popup", ee), ci({
        category: "Auth",
        props: {
            key: "close",
            value: "login_popup"
        }
    })
}), $("#logoutPopClose").click(function() {
    $("#logoutPop").fadeOut(), E("Auth", "click", "close_logout_popup", ee), ci({
        category: "Auth",
        props: {
            key: "close",
            value: "logout_popup"
        }
    })
}), $("#forgotPopClose").click(function() {
    $("#forgotPop").fadeOut(), E("Auth", "click", "close_reset_password_popup", ee), ci({
        category: "Auth",
        props: {
            key: "close",
            value: "reset_password_popup"
        }
    })
}), $("#linkSendPopClose").click(function() {
    $("#linkSendPopup").fadeOut(), E("Auth", "click", "close_reset_confirmation_popup", ee), ci({
        category: "Auth",
        props: {
            key: "close",
            value: "reset_confirmation_popup"
        }
    })
}), $("#switchToLoginPop").click(function() {
    $("#signupPop").hide(), $("#submitForSignup").prop("disabled", !0), $("#emailForSignup").val(""), $("#password1ForSignup").val(""), $("#password2ForSignup").val(""), $("#showSignUpPassword2").show(), $("#hideSignUpPassword2").hide(), $("#showSignUpPassword").show(), $("#hideSignUpPassword").hide(), $("#password1ForSignup").attr("type", "password"), $("#password2ForSignup").attr("type", "password"), $("#password1ForSignupIncorrect").hide(), $("#password1ForSignupCorrect").hide(), $("#password2ForSignupIncorrect").hide(), $("#password2ForSignupCorrect").hide(), $("#emailForSignupCorrect").hide(), $("#emailForSignupIncorrect").hide(), $("#loginPop").show(), E("Auth", "click", "switch_from_signup_to_login", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "switch_from_signup_to_login"
        }
    })
}), $("#switchToSignupPop").click(function() {
    $("#loginPop").hide(), $("#submitForLogin").prop("disabled", !0), $("#emailForLogin").val(""), $("#passwordForLogin").val(""), $("#showLoginPassword").show(), $("#hideLoginPassword").hide(), $("#passwordForLogin").attr("type", "password"), $("#passwordForLoginCorrect").hide(), $("#passwordForLoginIncorrect").hide(), $("#emailForLoginCorrect").hide(), $("#emailForLoginIncorrect").hide(), $("#signupPop").show(), E("Auth", "click", "switch_from_login_to_signup", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "switch_from_login_to_signup"
        }
    })
}), $("#switchToForgotPopup").click(function() {
    $("#loginPop").hide(), $("#submitForLogin").prop("disabled", !0), $("#emailForLogin").val(""), $("#passwordForLogin").val(""), $("#showLoginPassword").show(), $("#hideLoginPassword").hide(), $("#passwordForLogin").attr("type", "password"), $("#passwordForLoginCorrect").hide(), $("#passwordForLoginIncorrect").hide(), $("#emailForLoginCorrect").hide(), $("#emailForLoginIncorrect").hide(), E("Auth", "click", "switch_from_login_to_forgot", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "switch_from_login_to_forgot"
        }
    }), window.open("https://accounts.blockerx.net/forgotPassword", "_blank")
}), $("#switchBackFromReset").click(function() {
    $("#forgotPop").hide(), $("#loginPop").show(), E("Auth", "click", "switch_from_forgot_to_login", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "switch_from_forgot_to_login"
        }
    })
}), $("#emailForResetPassword").keyup(function() {
    nn($("#emailForResetPassword").val().trim()) ? ($("#emailForResetPasswordCorrect").show(), $("#emailForResetPasswordIncorrect").hide(), $("#submitForResetPassword").prop("disabled", !1)) : ($("#emailForResetPasswordCorrect").hide(), $("#submitForResetPassword").prop("disabled", !0))
}), $("#emailForResetPassword").focusout(function() {
    const e = $("#emailForResetPassword").val().trim();
    e.length > 0 && !nn(e) ? ($("#emailForResetPasswordIncorrect").show(), $("#emailForResetPasswordCorrect").hide()) : $("#emailForResetPasswordIncorrect").hide()
}), $("#longSentenceSwitchTurnOn").click(async function() {
    ee && (await Ao(ee, "long_sentence", !0), await Eo(ee, "long_sentence", !0)), $("#longSentenceSwitch").css("background", "rgba(11, 219, 0, 1)"), $("#longSentenceToggle").css("transform", "translate(15px,0)"), "new_ui" === oi && $("#longSentenceToggle").css("background", "white"), xe = !0, $("#longSentenceMethod").hide(), ui(), li("success", "Long Sentence Switch Turned On"), E("Switches", "click", "sentence_switch_turn_on", ee), ci({
        category: "Switches",
        props: {
            key: "click",
            value: "sentence_switch_turn_on"
        }
    })
}), $("#emailForResetPassword").keypress(function(e) {
    "13" != (e.keyCode ? e.keyCode : e.which) || $("#submitForResetPassword").prop("disabled") || $("#submitForResetPassword").click()
}), $("#switchAfterResetToLogin").click(function() {
    $("#linkSendPopup").hide(), $("#loginPop").show(), E("Auth", "click", "switch_from_reset_confirmation_to_login", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "switch_from_reset_confirmation_to_login"
        }
    })
}), $("#emailForLogin").keyup(function() {
    if (nn($("#emailForLogin").val().trim())) {
        $("#emailForLoginCorrect").show(), $("#emailForLoginIncorrect").hide();
        $("#passwordForLogin").val().trim().length > 6 ? $("#submitForLogin").prop("disabled", !1) : $("#submitForLogin").prop("disabled", !0)
    } else $("#emailForLoginCorrect").hide(), $("#submitForLogin").prop("disabled", !0)
}), $("#passwordForLogin").keyup(function() {
    if ($("#passwordForLogin").val().trim().length > 6) {
        $("#passwordForLoginCorrect").show(), $("#passwordForLoginIncorrect").hide();
        nn($("#emailForLogin").val().trim()) ? $("#submitForLogin").prop("disabled", !1) : $("#submitForLogin").prop("disabled", !0)
    } else $("#passwordForLoginCorrect").hide(), $("#submitForLogin").prop("disabled", !0)
}), $("#emailForSignup").keyup(function() {
    if (nn($("#emailForSignup").val().trim())) {
        $("#emailForSignupCorrect").show(), $("#emailForSignupIncorrect").hide();
        const e = $("#password1ForSignup").val().trim(),
            t = $("#password2ForSignup").val().trim();
        e.length > 6 && t.length > 6 && e === t ? $("#submitForSignup").prop("disabled", !1) : $("#submitForSignup").prop("disabled", !0)
    } else $("#emailForSignupCorrect").hide(), $("#submitForSignup").prop("disabled", !0)
}), $("#password1ForSignup").keyup(function() {
    const e = $("#password1ForSignup").val().trim();
    if (e.length > 6) {
        $("#password1ForSignupCorrect").show(), $("#password1ForSignupIncorrect").hide();
        const t = $("#emailForSignup").val().trim(),
            i = $("#password2ForSignup").val().trim();
        nn(t) && i.length > 6 && e === i ? $("#submitForSignup").prop("disabled", !1) : $("#submitForSignup").prop("disabled", !0)
    } else $("#password1ForSignupCorrect").hide(), $("#submitForSignup").prop("disabled", !0)
}), $("#password2ForSignup").keyup(function() {
    const e = $("#password2ForSignup").val().trim();
    if (e.length > 6 && e === $("#password1ForSignup").val().trim()) {
        $("#password2ForSignupCorrect").show(), $("#password2ForSignupIncorrect").hide();
        const t = $("#emailForSignup").val().trim(),
            i = $("#password1ForSignup").val().trim();
        nn(t) && i.length > 6 && e === i ? $("#submitForSignup").prop("disabled", !1) : $("#submitForSignup").prop("disabled", !0)
    } else $("#password2ForSignupCorrect").hide(), $("#submitForSignup").prop("disabled", !0)
}), $("#emailForLogin").focusout(function() {
    const e = $("#emailForLogin").val().trim();
    e.length > 0 && !nn(e) ? ($("#emailForLoginIncorrect").show(), $("#emailForLoginCorrect").hide()) : $("#emailForLoginIncorrect").hide()
}), $("#emailForSignup").focusout(function() {
    const e = $("#emailForSignup").val().trim();
    e.length > 0 && !nn(e) ? ($("#emailForSignupIncorrect").show(), $("#emailForSignupCorrect").hide()) : $("#emailForSignupIncorrect").hide()
}), $("#passwordForLogin").focusout(function() {
    $("#passwordForLogin").val().trim().length < 7 ? ($("#passwordForLoginIncorrect").show(), $("#passwordForLoginCorrect").hide()) : $("#passwordForLoginIncorrect").hide()
}), $("#password1ForSignup").focusout(function() {
    $("#password1ForSignup").val().trim().length < 7 ? ($("#password1ForSignupIncorrect").show(), $("#password1ForSignupCorrect").hide()) : $("#password1ForSignupIncorrect").hide()
}), $("#password2ForSignup").focusout(function() {
    const e = $("#password2ForSignup").val().trim();
    e.length < 7 ? ($("#password2ForSignupIncorrect").show(), $("#password2ForSignupCorrect").hide()) : e.length > 6 && e === $("#password1ForSignup").val().trim() ? ($("#password2ForSignupIncorrect").hide(), $("#password2ForSignupCorrect").show()) : ($("#password2ForSignupIncorrect").show(), $("#password2ForSignupCorrect").hide())
}), $("#showLoginPassword").click(function() {
    $("#passwordForLogin").attr("type", "text"), $("#showLoginPassword").hide(), $("#hideLoginPassword").show()
}), $("#hideLoginPassword").click(function() {
    $("#passwordForLogin").attr("type", "password"), $("#showLoginPassword").show(), $("#hideLoginPassword").hide()
}), $("#showLoginPassword").click(function() {
    $("#passwordForLogin").attr("type", "text"), $("#showLoginPassword").hide(), $("#hideLoginPassword").show()
}), $("#hideSignUpPassword").click(function() {
    $("#password1ForSignup").attr("type", "password"), $("#showSignUpPassword").show(), $("#hideSignUpPassword").hide()
}), $("#showSignUpPassword").click(function() {
    $("#password1ForSignup").attr("type", "text"), $("#showSignUpPassword").hide(), $("#hideSignUpPassword").show()
}), $("#hideSignUpPassword2").click(function() {
    $("#password2ForSignup").attr("type", "password"), $("#showSignUpPassword2").show(), $("#hideSignUpPassword2").hide()
}), $("#showSignUpPassword2").click(function() {
    $("#password2ForSignup").attr("type", "text"), $("#showSignUpPassword2").hide(), $("#hideSignUpPassword2").show()
}), $("#submitForLogin").click(function() {
    const e = $("#emailForLogin").val().trim(),
        t = $("#passwordForLogin").val().trim();
    E("Auth", "click", "login_submit", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "login_submit"
        }
    }), $("#emailForLogin").val(""), $("#passwordForLogin").val(""), $("#showLoginPassword").show(), $("#hideLoginPassword").hide(), $("#passwordForLogin").attr("type", "password"), $("#emailForLoginIncorrect").hide(), $("#emailForLoginCorrect").hide(), $("#passwordForLoginCorrect").hide(), $("#passwordForLoginIncorrect").hide(), $("#submitForLogin").prop("disabled", !0);
    const i = {
        url: "https://accounts.blockerx.net/api/v1/logIn",
        method: "POST",
        timeout: 0,
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        data: JSON.stringify({
            provider: !1,
            email: e,
            password: t
        })
    };
    $.ajax(i).done(async function(e) {
        try {
            if ("success" === e.status) {
                ee = e.data.uid, te = e.data.email, at = e.data.authToken;
                const t = await on(ee);
                if (!t.status) return $("#loginPop").hide(), void $("#authErrorPop").show();
                Y = t.data.token, chrome.runtime.setUninstallURL(`https://accounts.blockerx.net/chrome-uninstall?uid=${ee}`), E("Auth", "open", "successful_login", ee), chrome.storage.local.set({
                    userInfo: {
                        uid: ee,
                        email: te,
                        installTime: Se,
                        userAuthToken: at,
                        newAuthToken: Y,
                        lastActive: (new Date).getTime(),
                        partner: {
                            status: oe,
                            email: ie
                        }
                    }
                }).then(() => {
                    location.reload()
                }).catch(e => {
                    location.reload()
                })
            } else li("error", "Email or Password is Invalid. Please try again")
        } catch (e) {
            console.log("Error is : ", e), li("error", "Email or Password is Invalid. Please try again")
        }
    }).fail(function(e) {
        "error" === e.responseJSON.message ? li("warning", "We do not have a BlockerX Account with this Email ID, Please Create a new account") : li("warning", "Email or Password is Invalid. Please try again")
    })
}), $("#submitForSignup").click(function() {
    const e = $("#emailForSignup").val().trim(),
        t = $("#password1ForSignup").val().trim();
    E("Auth", "click", "signup_submit", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "signup_submit"
        }
    }), $("#emailForSignup").val(""), $("#password1ForSignup").val(""), $("#password2ForSignup").val(""), $("#submitForSignup").prop("disabled", !0), $("#showSignUpPassword2").show(), $("#hideSignUpPassword2").hide(), $("#showSignUpPassword").show(), $("#hideSignUpPassword").hide(), $("#password1ForSignupIncorrect").hide(), $("#password1ForSignupCorrect").hide(), $("#password2ForSignupIncorrect").hide(), $("#password2ForSignupCorrect").hide(), $("#emailForSignupCorrect").hide(), $("#emailForSignupIncorrect").hide(), $("#password1ForSignup").attr("type", "password"), $("#password2ForSignup").attr("type", "password");
    const i = {
        url: "https://accounts.blockerx.net/api/v1/signUp",
        method: "POST",
        timeout: 0,
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        data: JSON.stringify({
            newsletter: !1,
            email: e,
            password: t
        })
    };
    $.ajax(i).done(async function(e) {
        try {
            if ("success" === e.status) {
                ee = e.data.uid, te = e.data.email;
                const t = await on(ee);
                if (!t.status) return $("#signupPop").hide(), void $("#authErrorPop").show();
                Y = t.data.token, chrome.runtime.setUninstallURL(`https://accounts.blockerx.net/chrome-uninstall?uid=${ee}`), E("Auth", "open", "successful_signup", ee), chrome.storage.local.set({
                    userInfo: {
                        uid: ee,
                        email: te,
                        installTime: Se,
                        newAuthToken: Y,
                        lastActive: (new Date).getTime(),
                        partner: {
                            status: oe,
                            email: ie
                        }
                    }
                }).then(() => {
                    location.reload()
                }).catch(e => {
                    location.reload()
                })
            } else li("error", "Something went wrong. Please try again or use different email id")
        } catch {
            li("error", "Something went wrong. Please try again or use different email id")
        }
    }).fail(function() {
        li("error", "Something went wrong. Please try again or use different email id")
    })
}), $("#switchForLogoutAccept").click(function() {
    $o("LOGOUT_USER"), Yi() && "present" === oe && ie ? He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln() : Yi() && xe ? He ? ($("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), $("#approvalMethod2").show()) : Ln() : Yi() && rt && !I.includes(gt) && "windows" === V ? ($("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show()) : tn(), $("#logoutPop").fadeOut(), E("Auth", "click", "logout_submit", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "logout_submit"
        }
    })
}), $("#switchForLogoutCancel").click(function() {
    $("#logoutPop").fadeOut(), E("Auth", "click", "logout_cancel", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "logout_cancel"
        }
    })
}), $("#signInWithGoogleBtn").click(function() {
    const e = chrome.runtime.id;
    E("Auth", "click", "login_with_google", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "login_with_google"
        }
    }), window.open(`https://accounts.blockerx.net/desktop-auth/chrome?appId=${e}`, "_self")
}), $("#signUpWithGoogleBtn").click(function() {
    const e = chrome.runtime.id;
    E("Auth", "click", "signup_with_google", ee), ci({
        category: "Auth",
        props: {
            key: "click",
            value: "signup_with_google"
        }
    }), window.open(`https://accounts.blockerx.net/desktop-auth/chrome?appId=${e}`, "_self")
}), $("#toggle_button_open").click(function() {
    $("#chatbotPop").slideDown(), $("#toggle_button_open").fadeOut(), $("#toggle_button_close").fadeIn()
}), $("#toggle_button_close").click(function() {
    $("#chatbotPop").slideUp(), $("#toggle_button_close").fadeOut(), $("#toggle_button_open").fadeIn()
}), $(".rating").on("click", ".rate_now_btn", function() {
    const e = $(this).attr("id"),
        t = parseInt(e.split("_")[1]);
    t > 3 ? window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self") : ($("#getRatingPop").hide(), $("#setRatingPop").show()), E("RatingPop", "click", t, ee), ci({
        category: "RatingPop",
        props: {
            key: "click",
            value: `rating_num_${t}`
        }
    })
}), $("#getRatingPopClose").click(function() {
    $("#getRatingPop").hide(), E("RatingPop", "click", "close_ratingPopUp", ee), ci({
        category: "RatingPop",
        props: {
            key: "close",
            value: "ratingPopUp"
        }
    })
}), $("#setRatingPopClose").click(function() {
    $("#setRatingPop").hide(), E("RatingPop", "click", "close_thanks_for_rating", ee), ci({
        category: "RatingPop",
        props: {
            key: "close",
            value: "thanks_for_rating"
        }
    })
}), document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".productButtons");
    if (!e) return;
    const t = document.getElementById("blockerxWindowsButton"),
        i = document.getElementById("blockerxMacButton");
    if (t && i)
        if ("windows" === V ? (e.prepend(t), e.appendChild(i)) : (e.prepend(i), e.appendChild(t)), "windows" === V) {
            i.querySelector("p").textContent = "MacOS App"
        } else {
            t.querySelector("p").textContent = "Windows App"
        }
});
let ln = 1,
    cn = "";
$("#feedbackFloater").click(function() {
    1 === ln ? $("#feedbackPopup1").show() : 2 === ln && $("#feedbackPopup2").show()
}), $("#feedbackPopClose").click(function() {
    $("#feedbackPopup1").hide(), $("#feedbackPopup2").hide(), $(".user-unsatisfied, .user-satisfied").removeClass("reaction-selected")
}), $("#feedbackPopClose2").click(function() {
    $("#feedbackPopup1").hide(), $("#feedbackPopup2").hide(), $(".user-unsatisfied, .user-satisfied").removeClass("reaction-selected")
}), $(".user-unsatisfied").click(function() {
    cn = "unsatisfied", $(".user-satisfied").removeClass("reaction-selected"), $(this).addClass("reaction-selected")
}), $(".user-satisfied").click(function() {
    cn = "satisfied", $(".user-unsatisfied").removeClass("reaction-selected"), $(this).addClass("reaction-selected")
}), $("#feebackPopup1Submit").click(function() {
    cn ? (ln = 2, $("#feedbackPopup1").hide(), "satisfied" === cn ? $("#feedbackStep2Title").text("What do you like about BlockerX?") : $("#feedbackStep2Title").text("How can we improve?"), $("#feedbackPopup2").show()) : li("info", "Please select an option first.", "Select Response")
}), $("#feedbackPopup2Submit").click(async function() {
    const e = $("#feedbackText").val();
    if (e.trim(), "" === e) return void li("info", "Please enter your feedback.", "Enter Your Feedback");
    $("#feedbackPopup2").hide(), $(".feedback-floater").hide();
    const t = await async function(e) {
        const t = {
            uid: ee,
            feedback: e,
            satisfied: "satisfied" === cn,
            platform: "chrome"
        };
        try {
            const e = "https://events.blockerx.net/api/v1/feedback-ops/platform-feedback";
            return 201 !== (await fetch(e, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=utf-8"
                },
                body: JSON.stringify(t)
            })).status ? {
                status: !1
            } : {
                status: !0
            }
        } catch (e) {
            return console.log("Error : ", e), {
                status: !1
            }
        }
    }(e);
    t.status ? (chrome.storage.local.set({
        lastFeedbackTime: Date.now()
    }), li("success", "Your feedback was submitted successfully", "Feedback submitted")) : li("error", "There was an error while submitting feedback. Please try again")
}), $("#downloadLatest").click(function() {
    window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self"), ci({
        category: "UpgradePop",
        props: {
            key: "click",
            value: "download_latest"
        }
    })
}), $("#strictBlock").click(function() {
    jt = "blocklist", Rt = "strict", $(".blocklist_modal").show(), $("#temporaryBlockIcon").hide(), $("#scheduledBlockIcon").hide(), $("#strictBlockIcon").show(), $("#strictBlockIcon p").first().text("Strict Block"), $(".type_specific_inputs, .import_dropdown").css("background", "#FFF3F9"), $(".timer").hide(), $(".repeat").hide(), $("#addBlocklistBtn").text("Add to Blocklist"), mn(), E("Blocklist", "click", "select_strict_block", ee), ci({
        category: "Blocklist",
        props: {
            key: "click",
            value: "select_strict_block"
        }
    })
}), $("#strictBlockWhite").click(function() {
    Rt = "strict", jt = "whitelist", $(".blocklist_modal").show(), $("#temporaryBlockIcon").hide(), $("#scheduledBlockIcon").hide(), $("#strictBlockIcon").show(), $("#strictBlockIcon p").first().text("Strict Whitelist"), $(".type_specific_inputs, .import_dropdown").css("background", "#FFF3F9"), $(".timer").hide(), $(".repeat").hide(), mn(), $("#addBlocklistBtn").text("Add to Whitelist"), E("Whitelist", "click", "select_strict_whitelist", ee), ci({
        category: "Whitelist",
        props: {
            key: "click",
            value: "select_strict_whitelist"
        }
    })
}), $("#scheduledBlock").click(function() {
    Rt = "scheduled", jt = "blocklist", $(".blocklist_modal").show(), $("#temporaryBlockIcon").hide(), $("#strictBlockIcon").hide(), $("#scheduledBlockIcon").show(), $("#scheduledBlockIcon p").first().text("Scheduled Block"), $(".type_specific_inputs, .import_dropdown").css("background", "#F4EFFF"), $(".timer").show(), $(".repeat").show(), $("#addBlocklistBtn").text("Add to Blocklist"), mn(), E("Blocklist", "click", "select_scheduled_block", ee), ci({
        category: "Blocklist",
        props: {
            key: "click",
            value: "select_scheduled_block"
        }
    })
}), $("#scheduledBlockWhite").click(function() {
    jt = "whitelist", Rt = "scheduled", $(".blocklist_modal").show(), $("#temporaryBlockIcon").hide(), $("#strictBlockIcon").hide(), $("#scheduledBlockIcon").show(), $("#scheduledBlockIcon p").first().text("Scheduled Whitelist"), $(".type_specific_inputs, .import_dropdown").css("background", "#F4EFFF"), $(".timer").show(), $(".repeat").show(), $("#addBlocklistBtn").text("Add to Whitelist"), mn(), E("Whitelist", "click", "select_scheduled_whitelist", ee), ci({
        category: "Whitelist",
        props: {
            key: "click",
            value: "select_scheduled_whitelist"
        }
    })
}), $("#temporaryBlock").click(function() {
    jt = "blocklist", Rt = "temporary", $(".blocklist_modal").show(), $("#scheduledBlockIcon").hide(), $("#strictBlockIcon").hide(), $("#temporaryBlockIcon").show(), $("#temporaryBlockIcon p").first().text("Temporary Block"), $(".type_specific_inputs, .import_dropdown").css("background", "#EBF3FF"), $(".repeat").hide(), $(".timer").show(), $("#addBlocklistBtn").text("Add to Blocklist"), mn(), E("Blocklist", "click", "select_temporary_block", ee), ci({
        category: "Blocklist",
        props: {
            key: "click",
            value: "select_temporary_block"
        }
    })
}), $("#temporaryBlockWhite").click(function() {
    jt = "whitelist", Rt = "temporary", $(".blocklist_modal").show(), $("#scheduledBlockIcon").hide(), $("#strictBlockIcon").hide(), $("#temporaryBlockIcon").show(), $("#temporaryBlockIcon p").first().text("Temporary Whitelist"), $(".type_specific_inputs, .import_dropdown").css("background", "#EBF3FF"), $(".repeat").hide(), $(".timer").show(), $("#addBlocklistBtn").text("Add to Whitelist"), mn(), E("Whitelist", "click", "select_temporary_whitelist", ee), ci({
        category: "Whitelist",
        props: {
            key: "click",
            value: "select_temporary_whitelist"
        }
    })
});
const rn = {
    strict: "#FF0080",
    scheduled: "#4318FF",
    temporary: "#1879FF"
};

function dn() {
    Xt.value && Qt.value ? ei.disabled = !1 : ei.disabled = !0
}

function pn(e) {
    const t = [],
        i = [];
    return e.forEach((e, o) => {
        const n = e.trim();
        n.length && (/[,;\t]/.test(n) ? t.push({
            row: o + 1,
            value: n
        }) : i.push(n))
    }), {
        valid: i,
        invalid: t
    }
}

function un(e) {
    e.forEach(e => {
        const t = e.trim().toLowerCase();
        t && t.length > 5 && !Ut.includes(t) && Ut.push(t)
    }), gn(), mn()
}

function hn(e) {
    e.forEach(e => {
        const t = e.trim().toLowerCase().replace(/^https?:\/\//, "");
        t && !Ut.includes(t) && Ut.push(t)
    }), gn(), mn()
}

function gn() {
    const e = document.getElementById("addedWebsitesList"),
        t = document.getElementById("addedWebsitesSection");
    document.getElementById("totalCount").textContent = `Total ${Ut.length} ${"website"===Ht?"website":"keyword"}${1!==Ut.length?"s":""}`, t.style.display = Ut.length ? "flex" : "none";
    const i = document.getElementById("startTime").value,
        o = document.getElementById("endTime").value,
        n = e => {
            const [t, i] = e.split(":"), o = Number(t), n = o >= 12 ? "PM" : "AM";
            return `${String(o%12||12).padStart(2,"0")}:${i} ${n}`
        },
        a = ("temporary" === Rt || "scheduled" === Rt) && i && o ? `${n(i)} – ${n(o)}` : "";
    e.innerHTML = "", Ut.forEach((t, i) => {
        const o = document.createElement("div");
        o.className = "website_item", o.innerHTML = `\n            <div class="website_item_left">\n                <span>${i+1}. ${t}</span>\n            </div>\n            <div class="website_item_right">\n                ${a?`<span class="item_time_label">${a}</span>`:""}\n                <button class="delete_btn" data-index="${i}" title="Remove">\n                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>\n                    </svg>\n                </button>\n            </div>\n        `, e.appendChild(o)
    }), e.querySelectorAll(".delete_btn").forEach(e => {
        e.addEventListener("click", function() {
            const e = parseInt(this.dataset.index);
            Ut.splice(e, 1), gn()
        })
    })
}

function mn() {
    if (!Rt) return;
    const e = document.getElementById("addBlocklistBtn"),
        t = Ut.length > 0 || $("#websiteInput").val().trim(),
        i = document.getElementById("startTime").value && document.getElementById("endTime").value,
        o = Kt.size > 0;
    let n = !1;
    "strict" === Rt ? n = t : "temporary" === Rt ? n = t && i : "scheduled" === Rt && (n = t && i && o), n ? (e.style.background = "new_ui" === oi ? "white" : rn[Rt], e.style.cursor = "pointer", e.style.pointerEvents = "all", "new_ui" === oi && (e.style.color = "black")) : (e.style.background = "#A5A5A5", e.style.cursor = "not-allowed", e.style.pointerEvents = "none")
}

function _n(e, t, i, o, n, a, s, l) {
    return new Promise(c => {
        const r = {
            uid: e,
            listType: t,
            conditionType: i,
            target: o,
            targetType: n,
            platform: "chrome"
        };
        if ("scheduled" === i) {
            const e = [...a].map(e => "Sun" === e ? 0 : "Mon" === e ? 1 : "Tue" === e ? 2 : "Wed" === e ? 3 : "Thu" === e ? 4 : "Fri" === e ? 5 : "Sat" === e ? 6 : -1);
            r.scheduledBlockDays = e, r.scheduledBlockStartTime = s, r.scheduledBlockEndTime = l
        } else "temporary" === i && (r.temporaryBlockStartTime = Ti(s), r.temporaryBlockEndTime = Ti(l), r.temporaryBlockDuration = r.temporaryBlockEndTime - r.temporaryBlockStartTime);
        const d = {
            url: `${O}/api/v2/chrem/conditionalblocklist-mu-feb26-y5p1h`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify(r)
        };
        W(d, e).then(function(e) {
            try {
                200 === e.status ? c({
                    status: !0,
                    id: e.data.data._id
                }) : c({
                    status: !1
                })
            } catch {
                c({
                    status: !1
                })
            }
        }).catch(function(e) {
            426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), console.log("Error", e), c({
                status: !1
            })
        })
    })
}

function wn(e, t, i, o, n, a, s, l) {
    return new Promise(c => {
        let r = o.map(e => ({
            listType: t,
            conditionType: i,
            target: e,
            targetType: n,
            platform: "chrome"
        }));
        if ("scheduled" === i) {
            const e = [...a].map(e => "Sun" === e ? 0 : "Mon" === e ? 1 : "Tue" === e ? 2 : "Wed" === e ? 3 : "Thu" === e ? 4 : "Fri" === e ? 5 : "Sat" === e ? 6 : -1);
            r = r.map(t => (t.scheduledBlockDays = e, t.scheduledBlockStartTime = s, t.scheduledBlockEndTime = l, t))
        } else "temporary" === i && (r = r.map(e => (e.temporaryBlockStartTime = Ti(s), e.temporaryBlockEndTime = Ti(l), e.temporaryBlockDuration = e.temporaryBlockEndTime - e.temporaryBlockStartTime, e)));
        const d = {
                action: "add",
                uid: e,
                items: r
            },
            p = {
                url: `${O}/api/v2/chrem/conditionalblocklist-bulk-ops-mu-feb26-y5p1h`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify(d)
            };
        W(p, e).then(function(e) {
            try {
                200 === e.status ? c({
                    status: !0,
                    id: e.data.data.insertedItems
                }) : c({
                    status: !1
                })
            } catch {
                c({
                    status: !1
                })
            }
        }).catch(function(e) {
            426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), console.log("Error", e), c({
                status: !1
            })
        })
    })
}

function kn(e, t, i, o) {
    return new Promise(n => {
        const a = o.map(e => ({
                type: t,
                category: i,
                platform: "chrome",
                name: e
            })),
            s = {
                action: "add",
                uid: e,
                items: a
            },
            l = {
                url: `${O}/api/v2/chrem/blocklist-bulk-ops-mu-feb26-y5p1h`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify(s)
            };
        W(l, e).then(function(e) {
            try {
                200 === e.status ? n({
                    status: !0,
                    id: e.data.data.insertedItems
                }) : n({
                    status: !1
                })
            } catch {
                n({
                    status: !1
                })
            }
        }).catch(function(e) {
            426 !== e.status && 403 !== e.status || $("#authErrorPop").show(), console.log("Error", e), n({
                status: !1
            })
        })
    })
}

function $n() {
    if (ee && "active" !== pe) {
        const e = fe + be + _e.length + we.length,
            t = Ze ? 1 + Ve : 3 + Ve;
        $("#remainingBlockWebsite").html(t - e + " more");
        const i = ve + ye + ke.length + $e.length,
            o = Ze ? 1 + qe : 2 + qe;
        $("#remainingWhiteWebsite").html(o - i + " more")
    }
}

function fn() {
    $(".blocklist_modal").hide(), $("#websiteInput").val(""), Ut = [], Kt.clear(), Xt.value = "", Qt.value = "", Rt = null, document.getElementById("addedWebsitesSection").style.display = "none", document.getElementById("addBlocklistBtn").style.background = "#A5A5A5", document.querySelectorAll(".day_btn").forEach(e => e.classList.remove("selected")), document.getElementById("timePlaceholder").style.display = "inline", document.getElementById("timeRange").textContent = "", ["startTime", "endTime"].forEach(e => {
        const t = document.getElementById(e);
        t.style.opacity = "0", t.style.width = "0", t.style.position = "absolute", t.style.pointerEvents = "none", t.style.display = "none"
    }), document.getElementById("timeSeparator").style.display = "none", dn()
}
document.getElementById("websiteInput").addEventListener("input", mn), $("#blockNavWebsite").click(function() {
        $("#blockNavWebsite").hasClass("active") || ($("#blockNavWebsite").toggleClass("active"), $("#blockNavKeyword").toggleClass("active"), $(".blocklist_container_website_input").show(), $(".added_websites_header .heading").text("Added Websites"), Ht = "website", E("Blocklist", "click", `select_website_${Rt}_${jt}`, ee), ci({
            category: "Blocklist",
            props: {
                key: "click",
                value: `select_website_${Rt}_${jt}`
            }
        }))
    }), $("#blockNavKeyword").click(function() {
        $("#blockNavKeyword").hasClass("active") || ($("#blockNavWebsite").toggleClass("active"), $("#blockNavKeyword").toggleClass("active"), $(".blocklist_container_website_input").show(), $(".added_websites_header .heading").text("Added Keywords"), Ht = "keyword", E("Blocklist", "click", `select_website_${Rt}_${jt}`, ee), ci({
            category: "Blocklist",
            props: {
                key: "click",
                value: `select_keyword_${Rt}_${jt}`
            }
        }))
    }), $("#instagramRecommend").click(function() {
        $("#websiteInput").val("instagram.com"), mn()
    }), $("#facebookRecommend").click(function() {
        $("#websiteInput").val("facebook.com"), mn()
    }), Xt.addEventListener("change", () => {
        dn(), mn()
    }), Qt.addEventListener("change", () => {
        dn(), mn()
    }), document.querySelector(".time_textbox_container").addEventListener("click", function() {
        const e = document.getElementById("startTime"),
            t = document.getElementById("endTime"),
            i = document.getElementById("timeSeparator"),
            o = document.getElementById("timePlaceholder"),
            n = document.getElementById("timeRange");
        "" !== e.value.trim() && "" !== t.value.trim() && (e.value = "", t.value = "", n.textContent = ""), e.style.opacity = "1", e.style.width = "auto", e.style.position = "static", e.style.pointerEvents = "all", e.style.display = "inline", t.style.opacity = "1", t.style.width = "auto", t.style.position = "static", t.style.pointerEvents = "all", t.style.display = "inline", i.style.display = "inline", o.style.display = "none", dn(), mn()
    }), document.querySelectorAll(".day_btn").forEach(e => {
        e.addEventListener("click", () => {
            const t = e.textContent;
            Kt.has(t) ? Kt.delete(t) : Kt.add(t), e.classList.toggle("selected"), mn()
        })
    }), $("#handleSetTime").click(function() {
        const e = document.getElementById("startTime").value,
            t = document.getElementById("endTime").value,
            i = document.getElementById("timePlaceholder"),
            o = document.getElementById("timeRange"),
            n = document.getElementById("timeSeparator"),
            a = document.getElementById("startTime"),
            s = document.getElementById("endTime");
        document.querySelector(".time_error");
        if (!e || !t) {
            if (document.querySelector(".time_error")) document.querySelector(".time_error").classList.add("show");
            else {
                const e = document.createElement("p");
                e.className = "time_error show", e.textContent = "Error: Fill the details", document.querySelector(".set_time_input").insertAdjacentElement("afterend", e)
            }
            return
        }
        document.querySelector(".time_error") && document.querySelector(".time_error").classList.remove("show");
        const l = e => {
            const [t, i] = e.split(":"), o = Number(t), n = o >= 12 ? "PM" : "AM";
            return `${String(o%12||12).padStart(2,"0")}:${i} ${n}`
        };
        i.style.display = "none", o.textContent = `${l(e)} to ${l(t)}`, n.style.display = "none", a.style.display = "none", s.style.display = "none", gn()
    }), document.getElementById("importDropdownBtn").addEventListener("click", function(e) {
        e.stopPropagation(), document.getElementById("importDropdown").classList.toggle("open")
    }), document.addEventListener("click", function() {
        document.getElementById("importDropdown").classList.remove("open")
    }), document.getElementById("importExcelBtn").addEventListener("click", function() {
        document.getElementById("importDropdown").classList.remove("open"), document.getElementById("excelFileInput").click()
    }), document.getElementById("importWordBtn").addEventListener("click", function() {
        document.getElementById("importDropdown").classList.remove("open"), document.getElementById("wordFileInput").click()
    }), document.getElementById("excelFileInput").addEventListener("change", function(e) {
        const t = e.target.files[0];
        if (!t) return;
        const i = new FileReader;
        i.onload = function(e) {
            const t = XLSX.read(e.target.result, {
                    type: "binary"
                }),
                i = t.Sheets[t.SheetNames[0]],
                o = XLSX.utils.sheet_to_json(i, {
                    header: 1
                }),
                n = o.filter(e => e.filter(e => void 0 !== e && "" !== e).length > 1);
            if (n.length > 0) return li("error", `Invalid file format: ${n.length} row(s) have data in multiple columns. Put one item per row in column A only.`), void(this.value = "");
            const a = o.map(e => e[0]).filter(e => null != e).map(e => String(e)),
                {
                    valid: s,
                    invalid: l
                } = pn(a);
            if (l.length > 0) li("error", "Invalid file structure");
            else if ("website" === Ht) {
                const e = s.filter(e => !e.includes("."));
                if (e.length > 0) return li("error", `${e.length} item(s) don't look like valid websites (missing a dot): ${e.slice(0,3).join(", ")}${e.length>3?"...":""}`), void(this.value = "");
                hn(s)
            } else un(s)
        }, i.readAsBinaryString(t), this.value = ""
    }), document.getElementById("wordFileInput").addEventListener("change", function(e) {
        const t = e.target.files[0];
        if (!t) return;
        const i = new FileReader;
        i.onload = function(e) {
            "undefined" != typeof mammoth && mammoth.extractRawText({
                arrayBuffer: e.target.result
            }).then(e => {
                const t = e.value.split("\n").map(e => e.trim()).filter(e => e.length > 0),
                    {
                        valid: i,
                        invalid: o
                    } = pn(t);
                if (o.length > 0) li("error", "Invalid file structure");
                else if ("website" === Ht) {
                    const e = i.filter(e => !e.includes("."));
                    if (e.length > 0) return void li("error", `${e.length} item(s) don't look like valid websites: ${e.slice(0,3).join(", ")}${e.length>3?"...":""}`);
                    hn(i)
                } else un(i)
            })
        }, i.readAsArrayBuffer(t), this.value = ""
    }), document.getElementById("importInfoBtn").addEventListener("click", function(e) {
        e.stopPropagation();
        const t = document.getElementById("importInfoPopup");
        t.style.display = "none" === t.style.display ? "flex" : "none"
    }), document.getElementById("importInfoClose").addEventListener("click", function() {
        document.getElementById("importInfoPopup").style.display = "none"
    }), document.addEventListener("click", function(e) {
        const t = document.getElementById("importInfoPopup");
        t.contains(e.target) || "importInfoBtn" === e.target.id || (t.style.display = "none")
    }), $("#blockModalBackBtn, #blockModalBackBtnNew").click(function() {
        const e = "whitelist" === jt;
        $(".blocklist_modal").hide(), $("#websiteInput").val(""), Ut = [], Kt.clear(), Xt.value = "", Qt && (Qt.value = ""), Rt = null, document.getElementById("addedWebsitesSection").style.display = "none", document.getElementById("addBlocklistBtn").style.background = "#A5A5A5", document.querySelectorAll(".day_btn").forEach(e => e.classList.remove("selected")), document.getElementById("timePlaceholder").style.display = "inline", document.getElementById("timeRange").textContent = "", ["startTime", "endTime"].forEach(e => {
            const t = document.getElementById(e);
            t.style.opacity = "0", t.style.width = "0", t.style.position = "absolute", t.style.pointerEvents = "none", t.style.display = "none"
        }), document.getElementById("timeSeparator").style.display = "none", dn();
        const t = e ? "Whitelist" : "Blocklist";
        E(t, "click", `${t}_modal_back`, ee), ci({
            category: t,
            props: {
                key: "click",
                value: `${t}_modal_back`
            }
        })
    }), $("#addBlocklistBtn").click(async function() {
        const e = $(this);
        if (e.prop("disabled")) return;
        e.prop("disabled", !0);
        const t = Rt,
            i = jt,
            o = Ht;
        try {
            const e = await chrome.storage.local.get(["pendingApprovalState"]);
            if (e.pendingApprovalState && Vt) {
                const t = e.pendingApprovalState;
                Rt = t.currentBlockType, jt = t.currentListType, Ht = t.currentBlockListType, Ut = t.addedWebsites, Kt = new Set(t.selectedDays), $("#websiteInput").val(t.inputVal), Xt.value = t.startTime, Qt.value = t.endTime, Vt = !0, await chrome.storage.local.remove(["pendingApprovalState"])
            }
            if (!Rt) return;
            if (! function() {
                    const e = $("#websiteInput").val().trim(),
                        t = [...Ut];
                    if (e && t.push(e), 0 === t.length) return li("warning", `Please add at least one ${Ht} to block.`), !1;
                    if ("website" === Ht) {
                        const e = t.filter(e => ! function(e) {
                            return e.split(".").length > 1
                        }(e));
                        if (e.length > 0) return li("error", `These websites have invalid formats: ${e.join(", ")}`), !1
                    }
                    if ("whitelist" === jt && t.length > 1 && Yi()) return li("warning", "Bulk Whitelist items cannot be added in strict mode"), !1;
                    if ("scheduled" === Rt || "temporary" === Rt) {
                        const e = document.getElementById("startTime").value,
                            t = document.getElementById("endTime").value;
                        if (!e || !t) return li("warning", "Please set both start and end time."), !1;
                        if (e >= t) return li("error", "Start time must be earlier than end time."), !1
                    }
                    if ("scheduled" === Rt && 0 === Kt.size) return li("warning", "Please select at least one repeat day."), !1;
                    const i = Date.now(),
                        o = _e.filter(e => e.temporaryBlockEndTime > i).map(e => e.target),
                        n = we.map(e => e.target),
                        a = ke.filter(e => e.temporaryBlockEndTime > i).map(e => e.target),
                        s = $e.map(e => e.target);
                    if ("website" === Ht) {
                        const e = ue.map(e => Object.values(e)[0].toLowerCase()),
                            i = ge.map(e => Object.values(e)[0].toLowerCase()),
                            l = t.filter(t => e.includes(t.toLowerCase()) || o.includes(t.toLowerCase()) || n.includes(t.toLowerCase()));
                        if (l.length > 0) return li("info", `These websites are already in your blocklist: ${l.join(", ")}`), !1;
                        const c = t.filter(e => i.includes(e.toLowerCase()) || a.includes(e.toLowerCase()) || s.includes(e.toLowerCase()));
                        if (c.length > 0) return li("info", `These websites are in your whitelist and cannot be blocked: ${c.join(", ")}`), !1;
                        if ("blocklist" === jt) {
                            if (ee && "active" !== pe) {
                                const e = fe + be + _e.length + we.length,
                                    i = Ze ? 1 + Ve : 3 + Ve;
                                if (e + t.length > i) return Io("blockWebsiteLimit"), $("#increaseListLimitPopup").show(), !1
                            } else if (!ee) {
                                const e = fe + be + _e.length + we.length;
                                if (Ze && e + t.length > 1 || !Ze && e + t.length > 3) return li("info", "Purchase Premium to add more items to the Blocklist"), !1
                            }
                        } else if (ee && "active" !== pe) {
                            const e = ve + ye + ke.length + $e.length,
                                i = Ze ? 1 + qe : 2 + qe;
                            if (e + t.length > i) return Io("whiteWebsiteLimit"), $("#increaseListLimitPopup").show(), !1
                        } else if (!ee) {
                            const e = ve + ye + ke.length + $e.length;
                            if (Ze && e + t.length > 1 || !Ze && e + t.length > 2) return li("info", "Purchase Premium to add more items to the Whitelist"), !1
                        }
                    }
                    if ("keyword" === Ht) {
                        const e = he.map(e => Object.values(e)[0].toLowerCase()),
                            i = me.map(e => Object.values(e)[0].toLowerCase()),
                            l = t.filter(t => e.includes(t.toLowerCase()) || o.includes(t.toLowerCase()) || n.includes(t.toLowerCase()));
                        if (l.length > 0) return li("warning", `These keywords are already in your blocklist: ${l.join(", ")}`), !1;
                        const c = t.filter(e => i.includes(e.toLowerCase()) || a.includes(e.toLowerCase()) || s.includes(e.toLowerCase()));
                        if (c.length > 0) return li("warning", `These keywords are in your whitelist and cannot be blocked: ${c.join(", ")}`), !1;
                        if ("blocklist" === jt) {
                            if (ee && "active" !== pe) {
                                const e = fe + be + _e.length + we.length,
                                    i = Ze ? 1 + Ve : 3 + Ve;
                                if (e + t.length > i) return Io("blockWebsiteLimit"), $("#increaseListLimitPopup").show(), !1
                            } else if (!ee) {
                                const e = fe + be + _e.length + we.length;
                                if (Ze && e + t.length > 1 || !Ze && e + t.length > 3) return li("info", "Purchase Premium to add more items to the Blocklist"), !1
                            }
                        } else if (ee && "active" !== pe) {
                            const e = ve + ye + ke.length + $e.length,
                                i = Ze ? 1 + qe : 2 + qe;
                            if (e + t.length > i) return Io("whiteWebsiteLimit"), $("#increaseListLimitPopup").show(), !1
                        } else if (!ee) {
                            const e = ve + ye + ke.length + $e.length;
                            if (Ze && e + t.length > 1 || !Ze && e + t.length > 2) return li("info", "Purchase Premium to add more items to the Whitelist"), !1
                        }
                    }
                    return !0
                }()) return;
            const t = $("#websiteInput").val().trim(),
                i = [...Ut];
            if (t && i.push(t), "strict" === Rt)
                if (1 === i.length)
                    if ("blocklist" === jt) {
                        let e = "";
                        e = "website" === Ht ? await jo(ee, "block", "website", i[0]) : await jo(ee, "block", "keyword", i[0]), e.status ? ($("#noBlockedWebsites").hide(), "website" === Ht ? (fe += 1, ue.push({
                            [e.id]: i[0]
                        })) : (be += 1, he.push({
                            [e.id]: i[0]
                        })), $("#currentBlockedItemsList").append(`\n                            <li id=${"website"===Ht?"webBlock":"keyBlock"}_${e.id}>\n                                <div class="block_item_name">\n                                    <div class="blockCategoryIconSmall strictBlockIcon2">\n                                        <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <p>Strict Block</p>\n                                    </div>\n                                    <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again"), $n(), $("#page_loader").hide(), fn()
                    } else if (Vt) {
                Vt = !1;
                let e = "";
                e = "website" === Ht ? await jo(ee, "whitelist", "website", i[0]) : await jo(ee, "whitelist", "keyword", i[0]), e.status ? ($("#noWhiteWebsites").hide(), "website" === Ht ? (ve += 1, ge.push({
                    [e.id]: i[0]
                })) : (ye += 1, me.push({
                    [e.id]: i[0]
                })), $("#currentWhiteItemsList").append(`\n                                <li id=${"website"===Ht?"webWhite":"keyWhite"}_${e.id}>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall strictBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Strict Whitelist</p>\n                                        </div>\n                                        <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `), bi()) : li("error", "Something went wrong, Pls try again"), $n(), $("#page_loader").hide(), fn()
            } else if ($o("website" === Ht ? "ADD_WHITELIST_WEBSITE_ITEM" : "ADD_WHITELIST_KEYWORD_ITEM"), !Vt && (Yi() && "present" === oe && ie && "active" === pe || Ze && "present" === oe && ie && "active" !== pe && ve < 1 + qe || !Ze && "present" === oe && ie && "active" !== pe && ve < 2 + qe)) await go(), He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
            else if (!Vt && (Yi() && xe && "active" === pe || Ze && xe && "active" !== pe && ve < 1 + qe || !Ze && xe && "active" !== pe && ve < 2 + qe)) await go(), $("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), He ? $("#approvalMethod2").show() : Ln();
            else if (!Vt && Yi() && rt && !I.includes(gt) && "windows" === V && ("active" === pe || Ze && "active" !== pe && ye < 1 + ze || !Ze && "active" !== pe && ye < 2 + ze)) await go(), $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
            else {
                let e = "";
                e = "website" === Ht ? await jo(ee, "whitelist", "website", i[0]) : await jo(ee, "whitelist", "keyword", i[0]), e.status ? ($("#noWhiteWebsites").hide(), "website" === Ht ? (ve += 1, ge.push({
                    [e.id]: i[0]
                })) : (ye += 1, me.push({
                    [e.id]: i[0]
                })), $("#currentWhiteItemsList").append(`\n                                    <li id=${"website"===Ht?"webWhite":"keyWhite"}_${e.id}>\n                                        <div class="block_item_name">\n                                            <div class="blockCategoryIconSmall strictBlockIcon2">\n                                                <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                <p>Strict Whitelist</p>\n                                            </div>\n                                            <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                        </div>\n                                        <div class="block_item_delete_area">\n                                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                        </div>\n                                    </li>\n                                `), bi()) : li("error", "Something went wrong, Pls try again"), $n(), $("#page_loader").hide(), fn()
            } else if ("blocklist" === jt) {
                let e = null;
                e = "website" === Ht ? await kn(ee, "block", "website", i) : await kn(ee, "block", "keyword", i), e && e.id.length > 0 ? (0 === fe && $("#noBlockedWebsites").hide(), e.id.forEach(e => {
                    "website" === Ht ? (fe++, ue.push({
                        [e.id]: e.name
                    })) : (be++, he.push({
                        [e.id]: e.name
                    })), $("#currentBlockedItemsList").append(`\n                                <li id=${"website"===Ht?"webBlock":"keyBlock"}_${e.id}>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall strictBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Strict Block</p>\n                                        </div>\n                                        <span>${e.name} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `)
                }), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi(), $n(), fn()) : li("error", "Something went wrong, Pls try again")
            } else {
                let e = null;
                e = "website" === Ht ? await kn(ee, "whitelist", "website", i) : await kn(ee, "whitelist", "keyword", i), e && e.id.length > 0 ? (0 === ve && $("#noWhiteWebsites").hide(), e.id.forEach(e => {
                    "website" === Ht ? (ve++, ge.push({
                        [e.id]: e.name
                    })) : (ye++, me.push({
                        [e.id]: e.name
                    })), $("#currentWhiteItemsList").append(`\n                                <li id=${"website"===Ht?"webWhite":"keyWhite"}_${e.id}>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall strictBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Strict Whitelist</p>\n                                        </div>\n                                        <span>${e.name} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `)
                }), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), bi(), $n(), fn()) : li("error", "Something went wrong, Pls try again")
            } else if ("temporary" === Rt) {
                let e = null;
                if (1 === i.length)
                    if ("blocklist" === jt) {
                        const t = await _n(ee, "blocklist", "temporary", i[0], Ht, Kt, Xt.value, Qt.value);
                        t.status ? (e = i.map(e => ({
                            active: !0,
                            conditionType: "temporary",
                            _id: t.id,
                            target: i[0],
                            temporaryBlockStartTime: Ti(Xt.value),
                            temporaryBlockEndTime: Ti(Qt.value),
                            temporaryBlockDuration: Ti(Qt.value) - Ti(Xt.value),
                            type: "temporary",
                            targetType: Ht,
                            listType: "blocklist"
                        })), $("#noBlockedWebsites").hide(), $("#currentBlockedItemsList").append(`\n                            <li id=${"website"===Ht?"webBlock":"keyBlock"}_${t.id}_cond>\n                                <div class="block_item_name">\n                                    <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                        <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <p>Temporary Block - ${Ci(Qt.value)}</p>\n                                    </div>\n                                    <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                </div>\n                                <div class="toggle_item">\n                                    <div class="toggle_item_outer active">\n                                        <div class="toggle_item_inner"></div>\n                                    </div>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0)) : li("error", "Something went wrong, Pls try again")
                    } else if (Vt) {
                    Vt = !1;
                    const t = await _n(ee, "whitelist", "temporary", i[0], Ht, Kt, Xt.value, Qt.value);
                    t.status ? (e = i.map(e => ({
                        active: !0,
                        conditionType: "temporary",
                        _id: t.id,
                        target: i[0],
                        temporaryBlockStartTime: Ti(Xt.value),
                        temporaryBlockEndTime: Ti(Qt.value),
                        temporaryBlockDuration: Ti(Qt.value) - Ti(Xt.value),
                        type: "temporary",
                        targetType: Ht,
                        listType: "whitelist"
                    })), $("#noWhiteWebsites").hide(), $("#currentWhiteItemsList").append(`\n                                <li id=${"website"===Ht?"webWhite":"keyWhite"}_${t.id}_cond>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Temporary Whitelist - ${Ci(Qt.value)}</p>\n                                        </div>\n                                        <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="toggle_item">\n                                        <div class="toggle_item_outer active">\n                                            <div class="toggle_item_inner"></div>\n                                        </div>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `)) : li("error", "Something went wrong, Pls try again")
                } else if ($o("website" === Ht ? "ADD_WHITELIST_WEBSITE_ITEM" : "ADD_WHITELIST_KEYWORD_ITEM"), !Vt && (Yi() && "present" === oe && ie && "active" === pe || Ze && "present" === oe && ie && "active" !== pe && ve < 1 + qe || !Ze && "present" === oe && ie && "active" !== pe && ve < 2 + qe)) await go(), He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
                else if (!Vt && (Yi() && xe && "active" === pe || Ze && xe && "active" !== pe && ve < 1 + qe || !Ze && xe && "active" !== pe && ve < 2 + qe)) await go(), $("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), He ? $("#approvalMethod2").show() : Ln();
                else if (!Vt && Yi() && rt && !I.includes(gt) && "windows" === V && ("active" === pe || Ze && "active" !== pe && ye < 1 + ze || !Ze && "active" !== pe && ye < 2 + ze)) await go(), $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
                else {
                    const t = await _n(ee, "whitelist", "temporary", i[0], Ht, Kt, Xt.value, Qt.value);
                    t.status ? (e = i.map(e => ({
                        active: !0,
                        conditionType: "temporary",
                        _id: t.id,
                        target: i[0],
                        temporaryBlockStartTime: Ti(Xt.value),
                        temporaryBlockEndTime: Ti(Qt.value),
                        temporaryBlockDuration: Ti(Qt.value) - Ti(Xt.value),
                        type: "temporary",
                        targetType: Ht,
                        listType: "whitelist"
                    })), $("#noWhiteWebsites").hide(), $("#currentWhiteItemsList").append(`\n                                    <li id=${"website"===Ht?"webWhite":"keyWhite"}_${t.id}_cond>\n                                        <div class="block_item_name">\n                                            <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                                <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                <p>Temporary Whitelist - ${Ci(Qt.value)}</p>\n                                            </div>\n                                            <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                        </div>\n                                        <div class="toggle_item">\n                                            <div class="toggle_item_outer active">\n                                                <div class="toggle_item_inner"></div>\n                                            </div>\n                                        </div>\n                                        <div class="block_item_delete_area">\n                                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                        </div>\n                                    </li>\n                                `)) : li("error", "Something went wrong, Pls try again")
                } else if ("blocklist" === jt) {
                    const t = await wn(ee, "blocklist", "temporary", i, Ht, Kt, Xt.value, Qt.value);
                    t && t.id.length > 0 ? (0 === fe && $("#noBlockedWebsites").hide(), e = t.id.map(e => ({
                        active: !0,
                        conditionType: "temporary",
                        _id: e.id,
                        target: e.target,
                        temporaryBlockStartTime: Ti(Xt.value),
                        temporaryBlockEndTime: Ti(Qt.value),
                        temporaryBlockDuration: Ti(Qt.value) - Ti(Xt.value),
                        type: "temporary",
                        targetType: Ht,
                        listType: "blocklist"
                    })), $("#noBlockedWebsites").hide(), t.id.forEach(e => {
                        $("#currentBlockedItemsList").append(`\n                                <li id=${"website"===Ht?"webBlock":"keyBlock"}_${e.id}_cond>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Temporary Block - ${Ci(Qt.value)}</p>\n                                        </div>\n                                        <span>${e.target} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="toggle_item">\n                                        <div class="toggle_item_outer active">\n                                            <div class="toggle_item_inner"></div>\n                                        </div>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `)
                    }), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0)) : li("error", "Something went wrong, Pls try again")
                } else {
                    const t = await wn(ee, "whitelist", "temporary", i, Ht, Kt, Xt.value, Qt.value);
                    t && t.id.length > 0 ? (e = t.id.map(e => ({
                        active: !0,
                        conditionType: "temporary",
                        _id: e.id,
                        target: e.target,
                        temporaryBlockStartTime: Ti(Xt.value),
                        temporaryBlockEndTime: Ti(Qt.value),
                        temporaryBlockDuration: Ti(Qt.value) - Ti(Xt.value),
                        type: "temporary",
                        targetType: Ht,
                        listType: "whitelist"
                    })), $("#noWhiteWebsites").hide(), t.id.forEach(e => {
                        $("#currentWhiteItemsList").append(`\n                                <li id=${"website"===Ht?"webWhite":"keyWhite"}_${e.id}_cond>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall temporaryBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Temporary Whitelist - ${Ci(Qt.value)}</p>\n                                        </div>\n                                        <span>${e.target} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="toggle_item">\n                                        <div class="toggle_item_outer active">\n                                            <div class="toggle_item_inner"></div>\n                                        </div>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `)
                    }), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0)) : li("error", "Something went wrong, Pls try again")
                }
                e && ("blocklist" === jt ? (_e = [..._e, ...e], _i()) : (ke = [...ke, ...e], ki()), $n(), fn())
            } else if ("scheduled" === Rt) {
                let e = null;
                const t = [...Kt].map(e => "Sun" === e ? 0 : "Mon" === e ? 1 : "Tue" === e ? 2 : "Wed" === e ? 3 : "Thu" === e ? 4 : "Fri" === e ? 5 : "Sat" === e ? 6 : -1);
                if (1 === i.length)
                    if ("blocklist" === jt) {
                        const o = await _n(ee, "blocklist", "scheduled", i[0], Ht, Kt, Xt.value, Qt.value);
                        o.status ? (0 === fe && 0 === be && 0 === _e.length && 0 === we.length && $("#noBlockedWebsites").hide(), e = i.map(e => ({
                            _id: o.id,
                            active: !0,
                            listType: "blocklist",
                            target: e,
                            scheduledBlockStartTime: Xt.value,
                            scheduledBlockEndTime: Qt.value,
                            scheduledBlockDays: t,
                            conditionType: "scheduled",
                            targetType: Ht
                        })), $("#noBlockedWebsites").hide(), $("#currentBlockedItemsList").append(`\n                            <li id=${"website"===Ht?"webBlock":"keyBlock"}_${o.id}_cond>\n                                <div class="block_item_name">\n                                    <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                        <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <p>Scheduled Block - ${Xt.value} to ${Qt.value}</p>\n                                    </div>\n                                    <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                </div>\n                                <div class="toggle_item">\n                                    <div class="toggle_item_outer active">\n                                        <div class="toggle_item_inner"></div>\n                                    </div>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again")
                    } else if (Vt) {
                    Vt = !1;
                    const o = await _n(ee, "whitelist", "scheduled", i[0], Ht, Kt, Xt.value, Qt.value);
                    o.status ? (e = i.map(e => ({
                        _id: o.id,
                        active: !0,
                        listType: "whitelist",
                        target: e,
                        scheduledBlockStartTime: Xt.value,
                        scheduledBlockEndTime: Qt.value,
                        scheduledBlockDays: t,
                        conditionType: "scheduled",
                        targetType: Ht
                    })), $("#noWhiteWebsites").hide(), $("#currentWhiteItemsList").append(`\n                                <li id=${"website"===Ht?"webWhite":"keyWhite"}_${o.id}_cond>\n                                    <div class="block_item_name">\n                                        <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                            <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                            <p>Scheduled Whitelist - ${Xt.value} to ${Qt.value}</p>\n                                        </div>\n                                        <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                    </div>\n                                    <div class="toggle_item">\n                                        <div class="toggle_item_outer active">\n                                            <div class="toggle_item_inner"></div>\n                                        </div>\n                                    </div>\n                                    <div class="block_item_delete_area">\n                                        <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                        <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                    </div>\n                                </li>\n                            `), bi()) : li("error", "Something went wrong, Pls try again")
                } else if ($o("website" === Ht ? "ADD_WHITELIST_WEBSITE_ITEM" : "ADD_WHITELIST_KEYWORD_ITEM"), !Vt && (Yi() && "present" === oe && ie && "active" === pe || Ze && "present" === oe && ie && "active" !== pe && ve < 1 + qe || !Ze && "present" === oe && ie && "active" !== pe && ve < 2 + qe)) await go(), He ? ($("#submitOtpButton2").hide(), $("#submitOtpButton").show(), $("#approvalMethod").show()) : Ln();
                else if (!Vt && (Yi() && xe && "active" === pe || Ze && xe && "active" !== pe && ve < 1 + qe || !Ze && xe && "active" !== pe && ve < 2 + qe)) await go(), $("#longSentenceConfirmButton").show(), $("#longSentenceConfirmButton2").hide(), He ? $("#approvalMethod2").show() : Ln();
                else if (!Vt && Yi() && rt && !I.includes(gt) && "windows" === V && ("active" === pe || Ze && "active" !== pe && ye < 1 + ze || !Ze && "active" !== pe && ye < 2 + ze)) await go(), $("#penaltychargeAmount").html(dt), $("#payPenaltyPopup").show();
                else {
                    const o = await _n(ee, "whitelist", "scheduled", i[0], Ht, Kt, Xt.value, Qt.value);
                    o.status ? (e = i.map(e => ({
                        _id: o.id,
                        active: !0,
                        listType: "whitelist",
                        target: e,
                        scheduledBlockStartTime: Xt.value,
                        scheduledBlockEndTime: Qt.value,
                        scheduledBlockDays: t,
                        conditionType: "scheduled",
                        targetType: Ht
                    })), $("#noWhiteWebsites").hide(), $("#currentWhiteItemsList").append(`\n                                    <li id=${"website"===Ht?"webWhite":"keyWhite"}_${o.id}_cond>\n                                        <div class="block_item_name">\n                                            <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                                <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                                <p>Scheduled Whitelist - ${Xt.value} to ${Qt.value}</p>\n                                            </div>\n                                            <span>${i[0]} ${"keyword"===Ht?"(keyword)":""}</span>\n                                        </div>\n                                        <div class="toggle_item">\n                                            <div class="toggle_item_outer active">\n                                                <div class="toggle_item_inner"></div>\n                                            </div>\n                                        </div>\n                                        <div class="block_item_delete_area">\n                                            <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                            <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                        </div>\n                                    </li>\n                                `), bi()) : li("error", "Something went wrong, Pls try again")
                } else if ("blocklist" === jt) {
                    const o = await wn(ee, "blocklist", "scheduled", i, Ht, Kt, Xt.value, Qt.value);
                    o && o.id.length > 0 ? (e = o.id.map(e => ({
                        _id: e.id,
                        active: !0,
                        listType: "blocklist",
                        target: e.target,
                        scheduledBlockStartTime: Xt.value,
                        scheduledBlockEndTime: Qt.value,
                        scheduledBlockDays: t,
                        conditionType: "scheduled",
                        targetType: Ht
                    })), $("#noBlockedWebsites").hide(), o.id.forEach(e => {
                        $("#currentBlockedItemsList").append(`\n                            <li id=${"website"===Ht?"webBlock":"keyBlock"}_${e.id}_cond>\n                                <div class="block_item_name">\n                                    <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                        <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <p>Scheduled Block - ${Xt.value} to ${Qt.value}</p>\n                                    </div>\n                                    <span>${e.target} ${"keyword"===Ht?"(keyword)":""}</span>\n                                </div>\n                                <div class="toggle_item">\n                                    <div class="toggle_item_outer active">\n                                        <div class="toggle_item_inner"></div>\n                                    </div>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `)
                    }), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again")
                } else {
                    const o = await wn(ee, "whitelist", "scheduled", i, Ht, Kt, Xt.value, Qt.value);
                    o && o.id.length > 0 ? (e = o.id.map(e => ({
                        _id: e.id,
                        active: !0,
                        listType: "whitelist",
                        target: e.target,
                        scheduledBlockStartTime: Xt.value,
                        scheduledBlockEndTime: Qt.value,
                        scheduledBlockDays: t,
                        conditionType: "scheduled",
                        targetType: Ht
                    })), $("#noWhiteWebsites").hide(), o.id.forEach(e => {
                        $("#currentWhiteItemsList").append(`\n                            <li id=${"website"===Ht?"webWhite":"keyWhite"}_${e.id}_cond>\n                                <div class="block_item_name">\n                                    <div class="blockCategoryIconSmall scheduledBlockIcon2">\n                                        <img class="old-ui" src="../assets/Blocklist/category-block-icon.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <img class="variant-a" src="../assets/Blocklist/category-block-icon-new.svg" alt="blocked icon" height="20px" width="20px"/>\n                                        <p>Scheduled Whitelist - ${Xt.value} to ${Qt.value}</p>\n                                    </div>\n                                    <span>${e.target} ${"keyword"===Ht?"(keyword)":""}</span>\n                                </div>\n                                <div class="toggle_item">\n                                    <div class="toggle_item_outer active">\n                                        <div class="toggle_item_inner"></div>\n                                    </div>\n                                </div>\n                                <div class="block_item_delete_area">\n                                    <img class="old-ui" src="../assets/Blocklist/delete-icon.svg" alt="delete-icon"/>\n                                    <img class="variant-a" src="../assets/Blocklist/delete-icon-new.svg" alt="delete-icon"/>\n                                </div>\n                            </li>\n                        `)
                    }), $("#block_website_input").val(""), $("#addBlockWebsite").prop("disabled", !0), mi()) : li("error", "Something went wrong, Pls try again")
                }
                e && ("blocklist" === jt ? (we = [...we, ...e], wi()) : ($e = [...$e, ...e], $i()), $n(), fn())
            }
            window.refreshDashBlocklist && window.refreshDashBlocklist()
        } finally {
            if (e.prop("disabled", !1), t && i) {
                const e = "whitelist" === i ? "Whitelist" : "Blocklist";
                E(e, "click", `add_${t}_${o}`, ee), ci({
                    category: e,
                    props: {
                        key: "click",
                        value: `add_${t}_${o}`
                    }
                })
            }
        }
    }),
    function() {
        const e = [{
                text: '"Absolutely phenomenal extension. I bought premium, and have been taking a tour of all the options I have. I tried unblocking unrestricted browsers and I LOVE how much feedback that is given back."',
                name: "Juan El Bean",
                role: "Verified User"
            }, {
                text: '"A fantastic extension. Like most good habit changing apps, it takes away the need for willpower to achieve the goal. Highly recommended."',
                name: "Ian Tighe",
                role: "Verified User"
            }, {
                text: '"This extension is a godsend. I have been struggling with porn addiction for years and this app helped a lot. Any time I get an urge and open up a website, it immediately blocks it. It\'s just perfect."',
                name: "Hellrider 386",
                role: "Verified User"
            }, {
                text: '"BlockerX changed my life. The schedule feature is brilliant — I can set study hours and know I won\'t be tempted. Customer support is also incredibly responsive."',
                name: "Mark Sullivan",
                role: "Premium User"
            }, {
                text: "\"Simple, effective, and exactly what I needed. I've tried many blockers but this one actually works and doesn't slow my browser down at all.\"",
                name: "Priya Sharma",
                role: "Verified User"
            }, {
                text: '"The accountability partner feature is a game-changer. It adds that extra layer of friction that makes it so much easier to stay on track. Best investment I’ve made this year."',
                name: "David Chen",
                role: "Premium User"
            }, {
                text: '"I love the clean UI. Most blockers feel clunky and outdated, but this extension feels like a modern tool that actually respects my browsing experience while keeping me safe."',
                name: "Sarah Jenkins",
                role: "Verified User"
            }, {
                text: '"Finally, a blocker that syncs perfectly across my laptop and desktop. The setup was seamless, and the custom whitelist allows me to stay productive without blocking tools I actually need."',
                name: "Michael Rossi",
                role: "Verified User"
            }, {
                text: '"As a student, the focus mode is indispensable. Being able to toggle specific categories during finals week has saved my grades. Worth every penny of the premium sub."',
                name: "Elena Rodriguez",
                role: "Premium User"
            }, {
                text: '"I was skeptical at first, but the community support and regular updates show the devs actually care. It’s more than just an app; it’s a support system."',
                name: "Thomas Wright",
                role: "Verified User"
            }, {
                text: '"As a developer, I need to stay in the flow state. This tool shuts down the digital noise and lets me code for hours without the itch to check social media. It’s a core part of my workflow now."',
                name: "Alex Rivera",
                role: "Premium User"
            }, {
                text: "\"The 'Strict Mode' is exactly what I was looking for. Once it’s enabled, there is no turning back, which is the exact level of discipline I needed to finally break my scrolling habit.\"",
                name: "Samantha Koh",
                role: "Verified User"
            }, {
                text: '"I’ve tried every DNS and host file hack out there, but nothing is as reliable or as easy to manage as this extension. It even catches those tricky redirects that others miss."',
                name: "Julian Vance",
                role: "Verified User"
            }, {
                text: '"The daily progress reports and streaks are super motivating. Seeing my progress visually makes me want to keep going. It’s not just a blocker; it’s a personal coach."',
                name: "Kevin O'Shea",
                role: "Premium User"
            }, {
                text: '"Best investment I’ve made for my mental health this year. The peace of mind knowing I won’t accidentally stumble onto triggering content while working is honestly priceless."',
                name: "Maria Gonzalez",
                role: "Verified User"
            }],
            t = e.length,
            i = Math.ceil(t / 3);
        let o = 0;
        const n = document.getElementById("carouselTrack"),
            a = document.getElementById("testimonialsDots");
        for (let i = 0; i < t; i += 3) {
            const o = document.createElement("div");
            o.className = "carousel_slide";
            for (let n = 0; n < 3; n++) {
                const a = e[(i + n) % t],
                    s = document.createElement("div");
                s.className = "testimonial_col";
                const l = document.createElement("div");
                l.className = "each_testimonial_card", l.innerHTML = `<p class="testimonial_text_new">${a.text}</p>`;
                const c = document.createElement("div");
                c.className = "testimonial_author", c.innerHTML = `<h5>${a.name}</h5><p>${a.role}</p>`, s.appendChild(l), s.appendChild(c), o.appendChild(s)
            }
            n.appendChild(o)
        }
        for (let e = 0; e < i; e++) {
            const t = document.createElement("div");
            t.className = "testimonial_dot" + (0 === e ? " active" : ""), t.addEventListener("click", () => s(e)), a.appendChild(t)
        }

        function s(e) {
            o = (e % i + i) % i, n.style.transform = `translateX(-${100*o}%)`, document.querySelectorAll(".testimonial_dot").forEach((e, t) => {
                e.classList.toggle("active", t === o)
            })
        }
        document.getElementById("testimonialsnext").addEventListener("click", () => s(o + 1)), document.getElementById("testimonialsprev").addEventListener("click", () => s(o - 1))
    }(),
    function() {
        function e(e) {
            if (e.querySelector(".block_item_checkbox")) return;
            const i = document.createElement("div");
            i.className = "block_item_checkbox", i.innerHTML = '<input type="checkbox" />', e.insertBefore(i, e.firstChild), i.querySelector("input").addEventListener("change", function() {
                e.classList.toggle("item_selected", this.checked), t(e.closest("ul"))
            })
        }

        function t(e) {
            if (!e) return;
            const t = "currentBlockedItemsList" === e.id,
                i = e.querySelectorAll(".block_item_checkbox input"),
                o = e.querySelectorAll(".block_item_checkbox input:checked"),
                n = document.getElementById(t ? "selectedBlockCount" : "selectedWhiteCount"),
                a = document.getElementById(t ? "selectAllBlockCheck" : "selectAllWhiteCheck");
            n && (n.textContent = `(${o.length} selected)`), a && (a.checked = i.length > 0 && o.length === i.length, a.indeterminate = o.length > 0 && o.length < i.length)
        }

        function i(i, o, n, a, s, l, c) {
            const r = document.getElementById(i),
                d = document.getElementById(o),
                p = document.getElementById(n),
                u = document.getElementById(a),
                h = document.getElementById(s);
            if (!(r && d && p && u && h)) return;
            let g = !1;

            function m() {
                g = !0, d.classList.add("select_mode_active"), d.querySelectorAll("li").forEach(e), u.classList.add("expanded"), u.innerHTML = `\n                <input type="checkbox" class="bulk_select_all_check" id="${c}" />\n                <label class="bulk_select_all_label" for="${c}">Select All Items</label>\n                <span class="bulk_selected_count" id="${l}">(0 selected)</span>\n                <span class="bulk_cancel_btn" id="cancel_${i}">✕ Cancel</span>\n            `, h.style.display = "flex", document.getElementById(c)?.addEventListener("change", function() {
                    d.querySelectorAll(".block_item_checkbox input").forEach(e => {
                        e.checked = this.checked, e.closest("li")?.classList.toggle("item_selected", this.checked)
                    }), t(d)
                }), document.getElementById(`cancel_${i}`)?.addEventListener("click", _)
            }

            function _() {
                g = !1, p.classList.remove("selecting"), d.querySelectorAll(".block_item_checkbox").forEach(e => e.remove()), d.classList.remove("select_mode_active"), d.querySelectorAll(".block_item_checkbox input").forEach(e => {
                    e.checked = !1, e.closest("li")?.classList.remove("item_selected")
                }), u.classList.remove("expanded"), u.innerHTML = `<span class="bulk_select_trigger" id="${i}">☑ Select</span>`, h.style.display = "none", document.getElementById(i)?.addEventListener("click", m)
            }
            r.addEventListener("click", m), p._exitSelectMode = _
        }
        i("toggleSelectModeBlock", "currentBlockedItemsList", "bulkBarBlock", "bulkSelectLeftBlock", "bulkDeleteBlockBtn", "selectedBlockCount", "selectAllBlockCheck"), i("toggleSelectModeWhite", "currentWhiteItemsList", "bulkBarWhite", "bulkSelectLeftWhite", "bulkDeleteWhiteBtn", "selectedWhiteCount", "selectAllWhiteCheck");
        let o = null;

        function n(e, t, i, n) {
            o = {
                ulId: t,
                toggleBtnId: i,
                barId: n
            };
            const a = "block" === e;
            document.getElementById("bulkConfirmTitle").textContent = "Bulk deletion of items from " + (a ? "Blocklist" : "Whitelist"), document.getElementById("bulkConfirmMsg1").textContent = a ? "Are you sure you want to delete these items? This will delete the selected items from the Blocklist permanently." : "Are you sure you want to delete these items? This will delete the selected items from the Whitelist permanently.", document.getElementById("bulkConfirmModal").style.display = "flex"
        }

        function a() {
            document.getElementById("bulkConfirmModal").style.display = "none", o = null
        }
        document.getElementById("bulkDeleteBlockBtn")?.addEventListener("click", () => {
            n("block", "currentBlockedItemsList", "toggleSelectModeBlock", "bulkBarBlock")
        }), document.getElementById("bulkDeleteWhiteBtn")?.addEventListener("click", () => {
            n("white", "currentWhiteItemsList", "toggleSelectModeWhite", "bulkBarWhite")
        }), document.getElementById("bulkConfirmCancel")?.addEventListener("click", a), document.getElementById("bulkConfirmClose")?.addEventListener("click", a), document.getElementById("bulkConfirmProceed")?.addEventListener("click", () => {
            if (!o) return;
            const {
                ulId: e,
                toggleBtnId: i,
                barId: n
            } = o, s = "currentBlockedItemsList" === e;
            a(), async function(e, i, o) {
                const n = document.getElementById(e);
                if (!n) return;
                const a = [...n.querySelectorAll(".block_item_checkbox input:checked")].map(e => e.closest("li")).filter(Boolean);
                if (0 === a.length) return void li("warning", "Please select at least one item to delete.");
                const s = a.some(e => {
                    const t = e.id.split("_")[0];
                    return "webBlock" === t || "keyBlock" === t
                });
                if (Yi() && s) return void li("warning", "Bulk blocklist items cannot be deleted in strict mode!");
                const l = [],
                    c = [];
                a.forEach(e => {
                    const t = e.id.endsWith("_cond"),
                        i = e.id.split("_"),
                        o = t ? i.slice(1, -1).join("_") : i.slice(1).join("_");
                    t ? l.push(o) : c.push(o)
                }), $("#page_loader").show();
                try {
                    const e = [];
                    l.length > 0 && e.push(W({
                        url: `${O}/api/v2/chrem/conditionalblocklist-bulk-ops-mu-feb26-y5p1h`,
                        method: "POST",
                        timeout: 0,
                        headers: {
                            "Content-Type": "application/json; charset=utf-8",
                            Authorization: `Bearer ${Y}`,
                            "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                        },
                        data: JSON.stringify({
                            action: "delete",
                            uid: ee,
                            ids: l
                        })
                    }, ee)), c.length > 0 && e.push(W({
                        url: `${O}/api/v2/chrem/blocklist-bulk-ops-mu-feb26-y5p1h`,
                        method: "POST",
                        timeout: 0,
                        headers: {
                            "Content-Type": "application/json; charset=utf-8",
                            Authorization: `Bearer ${Y}`,
                            "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                        },
                        data: JSON.stringify({
                            action: "delete",
                            uid: ee,
                            ids: c
                        })
                    }, ee));
                    const t = await Promise.all(e);
                    if (t.every(e => 200 === e.status)) {
                        if (a.forEach(e => {
                                const t = "currentBlockedItemsList" === n.id,
                                    i = e.id.endsWith("_cond"),
                                    o = e.id.split("_"),
                                    a = i ? o.slice(1, -1).join("_") : o.slice(1).join("_"),
                                    s = o[0];
                                t ? i ? _e.some(e => e._id === a) ? _e = _e.filter(e => e._id !== a) : we = we.filter(e => e._id !== a) : "webBlock" === s ? (ue = ue.filter(e => Object.keys(e)[0] !== a), fe = Math.max(0, fe - 1)) : (he = he.filter(e => Object.keys(e)[0] !== a), be = Math.max(0, be - 1)) : i ? ke.some(e => e._id === a) ? ke = ke.filter(e => e._id !== a) : $e = $e.filter(e => e._id !== a) : "webWhite" === s ? (ge = ge.filter(e => Object.keys(e)[0] !== a), ve = Math.max(0, ve - 1)) : (me = me.filter(e => Object.keys(e)[0] !== a), ye = Math.max(0, ye - 1)), e.remove()
                            }), 0 === n.children.length) {
                            const e = "currentBlockedItemsList" === n.id ? "noBlockedWebsites" : "noWhiteWebsites";
                            $(`#${e}`).show()
                        }
                        $n(), mi(), _i(), wi(), ki(), $i(), gi(), li("success", `${a.length} item(s) deleted successfully.`)
                    } else t.some(e => 426 === e.status || 403 === e.status) ? $("#authErrorPop").show() : li("error", "Something went wrong, please try again.")
                } catch (e) {
                    console.error("Bulk delete error:", e), li("error", "Something went wrong, please try again.")
                } finally {
                    $("#page_loader").hide();
                    const e = document.getElementById(o);
                    e?._exitSelectMode && e._exitSelectMode(), t(n)
                }
            }(e, 0, n);
            const l = s ? "Blocklist" : "Whitelist";
            E(l, "click", `bulk_delete_${s?"block":"whitelist"}_items`, ee), ci({
                category: l,
                props: {
                    key: "click",
                    value: `bulk_delete_${s?"block":"whitelist"}_items`
                }
            })
        });
        const s = new MutationObserver(t => {
            t.forEach(t => {
                t.addedNodes.forEach(t => {
                    if ("LI" !== t.tagName) return;
                    const i = t.closest("#currentBlockedItemsList, #currentWhiteItemsList");
                    i?.classList.contains("select_mode_active") && e(t)
                })
            })
        });
        ["currentBlockedItemsList", "currentWhiteItemsList"].forEach(e => {
            const t = document.getElementById(e);
            t && s.observe(t, {
                childList: !0
            })
        })
    }(),
    function() {
        let e = "blocklist";

        function t() {
            const t = document.getElementById("dashRenderArea");
            if (!t) return;
            t.innerHTML = "";
            const i = "blocklist" === e ? function() {
                const e = [];
                return ue.forEach(t => {
                    const i = Object.keys(t)[0];
                    e.push({
                        liId: `webBlock_${i}`,
                        label: Object.values(t)[0]
                    })
                }), he.forEach(t => {
                    const i = Object.keys(t)[0];
                    e.push({
                        liId: `keyBlock_${i}`,
                        label: `${Object.values(t)[0]} (keyword)`
                    })
                }), _e.forEach(t => {
                    e.push({
                        liId: `${"website"===t.targetType?"web":"key"}Block_${t._id}_cond`,
                        label: t.target + ("keyword" === t.targetType ? " (keyword)" : "")
                    })
                }), we.forEach(t => {
                    e.push({
                        liId: `${"website"===t.targetType?"web":"key"}Block_${t._id}_cond`,
                        label: t.target + ("keyword" === t.targetType ? " (keyword)" : "")
                    })
                }), e
            }() : function() {
                const e = [];
                return ge.forEach(t => {
                    const i = Object.keys(t)[0];
                    e.push({
                        liId: `webWhite_${i}`,
                        label: Object.values(t)[0]
                    })
                }), me.forEach(t => {
                    const i = Object.keys(t)[0];
                    e.push({
                        liId: `keyWhite_${i}`,
                        label: `${Object.values(t)[0]} (keyword)`
                    })
                }), ke.forEach(t => {
                    e.push({
                        liId: `${"website"===t.targetType?"web":"key"}White_${t._id}_cond`,
                        label: t.target + ("keyword" === t.targetType ? " (keyword)" : "")
                    })
                }), $e.forEach(t => {
                    e.push({
                        liId: `${"website"===t.targetType?"web":"key"}White_${t._id}_cond`,
                        label: t.target + ("keyword" === t.targetType ? " (keyword)" : "")
                    })
                }), e
            }();
            0 !== i.length ? i.forEach(({
                liId: e,
                label: i
            }) => {
                const o = document.createElement("li");
                o.className = "dash_bl_item", o.dataset.liId = e, o.innerHTML = `\n                <div class="dash_bl_left">\n                    <input type="checkbox" />\n                    <span>${i}</span>\n                </div>\n                <div class="old-ui dash_bl_delete">\n        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">\n            <g transform="translate(-0.068)">\n                <rect width="20" height="20" transform="translate(0.068)" fill="none"/>\n                <g transform="translate(0.313 0.313)">\n                    <path d="M20.406,5H2.969a.969.969,0,0,0,0,1.937H4.906V18.562a2.907,2.907,0,0,0,2.906,2.906h7.75a2.907,2.907,0,0,0,2.906-2.906V6.937h1.937a.969.969,0,1,0,0-1.937ZM10.719,15.656a.969.969,0,1,1-1.937,0V10.812a.969.969,0,1,1,1.937,0Zm3.875,0a.969.969,0,1,1-1.937,0V10.812a.969.969,0,1,1,1.937,0Z" transform="translate(-2 -2.094)"/>\n                    <path d="M9.969,3.937h3.875a.969.969,0,1,0,0-1.937H9.969a.969.969,0,0,0,0,1.937Z" transform="translate(-2.219 -2)"/>\n                    <rect width="8" height="9" transform="translate(5.756 6.687)"/>\n                </g>\n            </g>\n        </svg></div>\n                <div class="variant-a dash_bl_delete">\n                    <img src='../assets/Preferences/delete-icon.svg'/>\n                </div>\n            `, t.appendChild(o)
            }) : t.innerHTML = '<li class="dash_bl_empty">Nothing added yet</li>'
        }
        document.getElementById("nav_bl")?.addEventListener("click", function() {
            e = "blocklist", this.classList.add("active"), document.getElementById("nav_wl")?.classList.remove("active"), t()
        }), document.getElementById("nav_wl")?.addEventListener("click", function() {
            e = "whitelist", this.classList.add("active"), document.getElementById("nav_bl")?.classList.remove("active"), t()
        }), document.getElementById("dashRenderArea")?.addEventListener("click", async function(e) {
            const i = e.target.closest(".dash_bl_delete");
            if (!i) return;
            const o = i.closest(".dash_bl_item");
            if (!o) return;
            const n = o.dataset.liId,
                a = n.split("_"),
                s = a[0],
                l = "cond" === a[a.length - 1] ? a.slice(1, -1).join("_") : a.slice(1).join("_"),
                c = n.endsWith("_cond");
            if (Yi() && ("webBlock" === s || "keyBlock" === s)) {
                if ("present" === oe && ie) return bo(n), $o("webBlock" === s ? "DELETE_BLOCK_WEBSITE_ITEM" : "DELETE_BLOCK_KEYWORD_ITEM"), void(He ? $("#approvalMethod").show() : Ln());
                if (xe) return bo(n), $o("webBlock" === s ? "DELETE_BLOCK_WEBSITE_ITEM" : "DELETE_BLOCK_KEYWORD_ITEM"), void(He ? $("#approvalMethod2").show() : Ln());
                if (rt && !I.includes(gt) && "windows" === V) return bo(n), $o("webBlock" === s ? "DELETE_BLOCK_WEBSITE_ITEM" : "DELETE_BLOCK_KEYWORD_ITEM"), $("#penaltychargeAmount").html(dt), void $("#payPenaltyPopup").show()
            }
            $("#page_loader").show();
            let r = !1;
            if (r = !ee || (c ? await qo(ee, l) : await Yo(ee, l)), r) {
                const e = document.getElementById(n);
                switch (e && e.remove(), s) {
                    case "webBlock":
                        ue = ue.filter(e => Object.keys(e)[0] !== l), c ? (_e = _e.filter(e => e._id !== l), we = we.filter(e => e._id !== l)) : fe = Math.max(0, fe - 1), 0 === fe && 0 === be && 0 === _e.length && 0 === we.length && $("#noBlockedWebsites").show(), mi(), c && (_i(), wi());
                        break;
                    case "keyBlock":
                        he = he.filter(e => Object.keys(e)[0] !== l), c ? (_e = _e.filter(e => e._id !== l), we = we.filter(e => e._id !== l)) : be = Math.max(0, be - 1), 0 === fe && 0 === be && 0 === _e.length && 0 === we.length && $("#noBlockedWebsites").show(), mi(), c && (_i(), wi());
                        break;
                    case "webWhite":
                        ge = ge.filter(e => Object.keys(e)[0] !== l), c ? (ke = ke.filter(e => e._id !== l), $e = $e.filter(e => e._id !== l)) : ve = Math.max(0, ve - 1), 0 === ve && 0 === ye && 0 === ke.length && 0 === $e.length && $("#noWhiteWebsites").show(), bi(), c && (ki(), $i());
                        break;
                    case "keyWhite":
                        me = me.filter(e => Object.keys(e)[0] !== l), c ? (ke = ke.filter(e => e._id !== l), $e = $e.filter(e => e._id !== l)) : ye = Math.max(0, ye - 1), 0 === ve && 0 === ye && 0 === ke.length && 0 === $e.length && $("#noWhiteWebsites").show(), bi(), c && (ki(), $i());
                        break;
                    default:
                        console.log("Switch case not found")
                }
                ee && "active" !== pe && $n(), t(), ci({
                    category: "UserBlocklist",
                    props: {
                        key: "delete",
                        value: s
                    }
                })
            } else li("error", "Something went wrong, please try again.");
            $("#page_loader").hide()
        }), window.refreshDashBlocklist = t
    }();
const bn = {
    SIGNUP_BONUS: 100,
    STREAK_MILESTONE_DAYS: 5,
    STREAK_MILESTONE_REWARD: 100,
    REDEMPTION_COSTS: {
        emergencyAccess: 50,
        disable_switch: 30,
        add_blocklist_item: 20,
        skip_approval: 100
    },
    PREMIUM_1DAY_COST: 100
};

function vn() {
    chrome.storage.local.set({
        coinsBalance: ii.balance,
        coinsClaimState: {
            signupBonusClaimed: ii.signupBonusClaimed,
            lastClaimedStreakMilestone: ii.lastClaimedStreakMilestone,
            lastStreakClaimTimestamp: ii.lastStreakClaimTimestamp
        }
    })
}

function yn({
    plan: e,
    coins: t,
    expiryDays: i = 100
}) {
    return new Promise((o, n) => {
        W({
            url: `${O}/api/v2/bloke/coinpurchase-eta-feb26-b4x9s`,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            },
            data: JSON.stringify({
                uid: ee,
                plan: e,
                purchaseToken: `chrome_${e}_${Date.now()}`,
                paymentMethod: "chrome_bonus",
                coins: t,
                expiryDays: i
            })
        }, ee).then(o).catch(n)
    })
}

function Sn() {
    const e = function() {
        if (!ti) return 0;
        const e = Date.now() - ti;
        return e < 0 ? 0 : Math.floor(e / 864e5)
    }();
    if (e < bn.STREAK_MILESTONE_DAYS) return null;
    const t = 24 * bn.STREAK_MILESTONE_DAYS * 60 * 60 * 1e3,
        i = Date.now() - (ii.lastStreakClaimTimestamp || 0);
    if (ii.lastStreakClaimTimestamp > 0 && i < t) return null;
    const o = Math.floor(e / bn.STREAK_MILESTONE_DAYS) * bn.STREAK_MILESTONE_DAYS;
    return o <= ii.lastClaimedStreakMilestone ? null : o
}

function Bn() {
    $("#user_coin_balance_1").text(ii.balance), $("#user_coin_balance_header").text(ii.balance)
}

function Pn() {
    ii.signupBonusClaimed ? $("#joining_bonus").hide() : $("#joining_bonus").show();
    const e = Sn();
    null === e ? $("#streak_bonus").hide() : ($("#streak_bonus").show(), $("#streak_bonus > p").first().text(`${e} days of streak`), $("#coins_claim_streak_bonus").data("milestone", e), $("#coins_claim_streak_bonus p").text("Claim"), $("#coins_claim_streak_bonus").prop("disabled", !1));
    !ii.signupBonusClaimed || null !== e ? ($(".no_coins_upcoming").hide(), $(".coins_upcoming").show()) : ($(".no_coins_upcoming").show(), $(".coins_upcoming").hide())
}
async function Tn({
    fetchFromBackend: e = !0
} = {}) {
    if (e && ee) {
        const e = await new Promise(e => {
            W({
                url: `${O}/api/v2/bloke/coinshistory-alpha-feb26-k3m9x`,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    Authorization: `Bearer ${Y}`,
                    "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                },
                data: JSON.stringify({
                    uid: ee
                })
            }, ee).then(t => {
                let i = t;
                if ("string" == typeof t) try {
                    i = JSON.parse(t)
                } catch {
                    i = {}
                }
                const o = i?.data || {},
                    n = Number(o.totalEarnCoin) || 0,
                    a = Number(o.totalRedeemCoin) || 0,
                    s = Math.max(0, n - a);
                e(s)
            }).catch(t => {
                console.log("fetchCoinsBalance error", t), e(ii.balance)
            })
        });
        ii.balance = e, vn()
    }
    Bn(), Pn(), Wn()
}
async function Cn(e) {
    const t = bn.REDEMPTION_COSTS[e];
    if (!t) return {
        ok: !1,
        reason: "invalid_action"
    };
    if (ii.balance < t) return Mn(), {
        ok: !1,
        reason: "insufficient"
    };
    try {
        return await
        function({
            action: e,
            coins: t
        }) {
            return new Promise((i, o) => {
                W({
                    url: `${O}/api/v2/bloke/coinredeem-iota-feb26-f2t8n`,
                    method: "POST",
                    timeout: 0,
                    headers: {
                        "Content-Type": "application/json; charset=utf-8",
                        Authorization: `Bearer ${Y}`,
                        "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                    },
                    data: JSON.stringify({
                        uid: ee,
                        action: e,
                        coins: t
                    })
                }, ee).then(i).catch(o)
            })
        }({
            action: e,
            coins: t
        }), ii.balance -= t, vn(), Bn(), E("Coins", "redeem", e, ee), ci({
            category: "Coins",
            props: {
                key: "redeem",
                value: e
            }
        }), {
            ok: !0
        }
    } catch (e) {
        return console.log("redeem failed", e), Tn({
            fetchFromBackend: !0
        }), {
            ok: !1,
            reason: "server_error"
        }
    }
}

function In(e = !1) {
    $("#coins_activate_premium").hide(), e ? ($(".premium_promo_heading").text("1 Day Premium"), $(".premium_promo_sub").text("Is active!")) : ($(".premium_promo_heading").text("Premium Activated"), $(".premium_promo_sub").text("Your premium is active!"))
}

function An() {
    const e = Je?.startsWith("white"),
        t = e ? "Whitelist" : "Block";
    $("#coinPurchaseIncreaseLimitLabel").text(`${t} for 24h`)
}
async function En(e) {
    if (!X) return;
    if (ii.balance < bn.REDEMPTION_COSTS.skip_approval) return $(e).hide(), void Mn();
    if (!(await Cn("skip_approval")).ok) return;
    $(e).hide();
    const t = X;
    X = null;
    const i = Q;
    Q = null;
    const o = {
            PORN_SWITCH_TURN_OFF: "porn",
            DAILY_REPORT_SWITCH_TURN_OFF: "daily_report",
            UNINSTALL_NOTIFICATION_SWITCH_TURN_OFF: "uninstall_notification",
            SAFE_SEARCH_SWITCH_TURN_OFF: "safe_search",
            SHOW_NOTIFICATION_TURN_OFF: "show_notification",
            BLOCK_IMAGE_SWITCH_TURN_OFF: "block_image",
            BLOCKLIST_SWITCH_TURN_OFF: "blocklist_switch",
            LONG_SENTENCE_SWITCH_TURN_OFF: "long_sentence",
            BLOCK_SOCIAL_MEDIA_OFF: "social_media_category",
            BLOCK_DATING_OFF: "dating_category",
            BLOCK_GAMBLING_OFF: "gambling_category",
            BLOCK_GAMING_OFF: "gaming_category"
        },
        n = {
            INSTANT_APPROVAL_TURN_ON: "instant_approval",
            EMERGENCY_ACCESS_TURN_ON: "emergency_access",
            WHITELIST_SWITCH_TURN_ON: "whitelist_switch"
        };
    o[t] ? uo(o[t]) : n[t] ? po(n[t]) : "REMOVE_PARTNER" === t ? ro() : "ADD_PARTNER" === t ? co() : "DELETE_BLOCK_WEBSITE_ITEM" === t || "DELETE_BLOCK_KEYWORD_ITEM" === t ? ho(i) : "ADD_WHITELIST_WEBSITE_ITEM" === t ? mo() : "ADD_WHITELIST_KEYWORD_ITEM" === t ? _o() : "TOGGLE_ITEM" === t ? (Vt = !0, zo(i)) : "UPDATE_STRICT_TIMER" === t ? ji() : "LOGOUT_USER" === t && tn()
}

function Ln() {
    if ("present" === oe && ie) $("#chooserMethodIcon").attr("src", "../assets/Coins/email_buddy.png"), $("#chooserMethodLabel").text("Get OTP"), $("#chooserMethodBtnText").text("Request OTP"), $("#chooserMethodBtn").data("method", "otp");
    else {
        if (!xe) return !1;
        $("#chooserMethodIcon").attr("src", "../assets/Coins/long_sentence.png"), $("#chooserMethodLabel").text("Long Sentence"), $("#chooserMethodBtnText").text("Type Long Sentence"), $("#chooserMethodBtn").data("method", "longSentence")
    }
    return $("#approvalChooser").show(), !0
}

function xn(e) {
    if (!e) return "";
    const t = new Date(Number(e));
    return `${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()}`
}
async function Wn() {
    if (ee) {
        $("#coins_history_loading").show(), $("#coins_history_empty").hide(), $("#coins_history_list").empty();
        try {
            const e = `${O}/api/v2/bloke/coinhistory-zeta-feb26-r8v3c?uid=${encodeURIComponent(ee)}&page=1&limit=50`,
                t = await new Promise((t, i) => {
                    W({
                        url: e,
                        method: "GET",
                        timeout: 0,
                        headers: {
                            "Content-Type": "application/json; charset=utf-8",
                            Authorization: `Bearer ${Y}`,
                            "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                        }
                    }, ee).then(t).catch(i)
                });
            let i = t;
            if ("string" == typeof t) try {
                i = JSON.parse(t)
            } catch {
                i = {}
            }! function(e) {
                const t = $("#coins_history_list"),
                    i = $("#coins_history_empty");
                if ($("#coins_history_loading").hide(), t.empty(), !e || 0 === e.length) return $("#coins_history_empty p").text("No transactions yet"), void i.show();
                i.hide(), e.forEach(e => {
                    const i = "received" === e.type,
                        o = i ? "+" : "-",
                        n = i ? "received" : "spent",
                        a = function(e) {
                            if ("received" === e.type) {
                                if ("chrome_signup_bonus" === e.plan) return "New login credit";
                                if (e.plan?.startsWith("chrome_streak_5d_")) {
                                    const t = e.plan.match(/^chrome_streak_5d_(\d+)/);
                                    return `${t?t[1]:""} days of Streak`
                                }
                                return "spinwheel_reward" === e.plan ? "Spin wheel reward" : "new_coins" === e.plan ? "Coins credited" : e.meta?.source || e.plan || "Coins received"
                            }
                            return "spent" === e.type ? {
                                emergencyAccess: "Emergency access",
                                disable_switch: "Switch toggle",
                                add_blocklist_item: "Blocklist item added",
                                skip_approval: "Skipped approval",
                                one_day_premium: "1 Day Premium activated",
                                deduction: "Coins deducted",
                                redeem: "1 Day Premium activated"
                            } [e.action] || e.action || "Coins spent" : "Transaction"
                        }(e),
                        s = xn(e.createdAt);
                    let l = "";
                    i && e.expiredAt && (l = `<span class="coins_history_expiry">Expires: ${xn(e.expiredAt)}</span>`);
                    const c = `\n            <div class="coins_history_row">\n                <div class="coins_history_left">\n                    <span class="coins_history_date">${s}</span>\n                    <div class="coins_history_action_row">\n                        <span class="coins_history_action">${a}</span>\n                        ${l}\n                    </div>\n                </div>\n                <div class="coins_history_amount ${n}">\n                    <img src="../assets/Coins/coin2.svg" alt="coin"/>\n                    <span>${o}${e.coins}</span>\n                </div>\n            </div>\n        `;
                    t.append(c)
                })
            }(i?.data?.history || i?.data?.data?.history || [])
        } catch (e) {
            console.error("[coins] loadCoinHistory failed", e), $("#coins_history_loading").hide(), $("#coins_history_empty").show().find("p").text("No transactions yet")
        }
    }
}

function Mn() {
    $("#notEnoughCoinsPopup").show(), E("Coins", "open", "not_enough_coins_popup", ee), ci({
        category: "Coins",
        props: {
            key: "open",
            value: "not_enough_coins_popup"
        }
    })
}
$("#coins_claim_joining_bonus").on("click", async function() {
    const e = $(this);
    if (!e.prop("disabled")) {
        e.prop("disabled", !0).find("p").text("...");
        try {
            await yn({
                plan: "chrome_signup_bonus",
                coins: bn.SIGNUP_BONUS,
                expiryDays: 1
            }), ii.signupBonusClaimed = !0, ii.balance += bn.SIGNUP_BONUS, vn(), Bn(), Pn(), E("Coins", "click", "claimSignupBonus", ee), ci({
                category: "Coins",
                props: {
                    key: "click",
                    value: "claimSignupBonus"
                }
            })
        } catch (t) {
            409 === t?.status || "Bonus already claimed" === t?.responseJSON?.data?.info ? (ii.signupBonusClaimed = !0, vn(), Pn()) : e.prop("disabled", !1).find("p").text("Claim")
        }
        Tn({
            fetchFromBackend: !0
        })
    }
}), $("#coins_claim_streak_bonus").on("click", async function() {
    const e = $(this);
    if (e.prop("disabled")) return;
    const t = Number(e.data("milestone"));
    if (t) {
        e.prop("disabled", !0).find("p").text("...");
        try {
            await yn({
                plan: `chrome_streak_5d_${t}_${ti}`,
                coins: bn.STREAK_MILESTONE_REWARD,
                expiryDays: 1
            }), ii.lastClaimedStreakMilestone = t, ii.lastStreakClaimTimestamp = Date.now(), ii.balance += bn.STREAK_MILESTONE_REWARD, vn(), Bn(), Pn(), E("Coins", "click", `claimStreakBonus_${t}`, ee), ci({
                category: "Coins",
                props: {
                    key: "click",
                    value: `claimStreakBonus_${t}`
                }
            })
        } catch (i) {
            409 === i?.status || "Bonus already claimed" === i?.responseJSON?.data?.info ? (ii.lastClaimedStreakMilestone = t, ii.lastStreakClaimTimestamp = Date.now(), vn(), Pn()) : e.prop("disabled", !1).find("p").text("Claim")
        }
        Tn({
            fetchFromBackend: !0
        })
    }
}), $("#coins_activate_premium").off("click").on("click", async function() {
    const e = $(this);
    if (e.prop("disabled")) return;
    if (ii.balance < bn.PREMIUM_1DAY_COST) return void Mn();
    e.prop("disabled", !0);
    const t = e.find("p"),
        i = t.text();
    t.text("Activating...");
    try {
        const o = await
        function() {
            const e = {
                uid: ee,
                coins: bn.PREMIUM_1DAY_COST
            };
            return new Promise((t, i) => {
                W({
                    url: `${O}/api/v3/bloke/chromeredeem-epsilon-may26-l2m4p`,
                    method: "POST",
                    timeout: 0,
                    headers: {
                        "Content-Type": "application/json; charset=utf-8",
                        Authorization: `Bearer ${Y}`,
                        "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                    },
                    data: JSON.stringify(e)
                }, ee).then(e => {
                    let i = e;
                    if ("string" == typeof e) try {
                        i = JSON.parse(e)
                    } catch {
                        i = {}
                    }
                    t(i)
                }).catch(e => {
                    console.error("[coins] redeemCoinsForPremium ajax error", e), i(e)
                })
            })
        }(), n = o?.data?.status;
        if ("success" !== n) return t.text(i), void e.prop("disabled", !1);
        In(), setTimeout(() => {
            window.location.reload()
        }, 1500), E("Coins", "redeem", "premium_activation", ee), ci({
            category: "Coins",
            props: {
                key: "redeem",
                value: "premium_activation"
            }
        })
    } catch (o) {
        console.error("[coins] activate premium failed", o), t.text(i), e.prop("disabled", !1)
    }
}), $(".coins_premium_item_button").on("click", function() {
    const e = $(this).data("coins");
    E("Coins", "click", `purchase_bundle_${e}`, ee)
}), $("#coinPurchaseIncreaseLimit").on("click", async function() {
    const e = $(this);
    if (e.prop("disabled")) return;
    const t = Je;
    if (!t) return;
    const i = bn.REDEMPTION_COSTS.add_blocklist_item;
    if (ii.balance < i) return $("#increaseListLimitPopup").hide(), void Mn();
    e.prop("disabled", !0);
    const o = e.find("span"),
        n = o.text();
    o.text("Processing...");
    try {
        if (!(await Cn("add_blocklist_item")).ok) return o.text(n), void e.prop("disabled", !1);
        const i = await
        function(e, t) {
            return new Promise(i => {
                W({
                    url: `${O}/api/v1/chrem/tlimit-pi-may26-h7w3p`,
                    method: "POST",
                    timeout: 0,
                    headers: {
                        "Content-Type": "application/json; charset=utf-8",
                        Authorization: `Bearer ${Y}`,
                        "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
                    },
                    data: JSON.stringify({
                        uid: e,
                        listType: t,
                        platform: "chrome"
                    })
                }, e).then(e => {
                    const t = "string" == typeof e ? JSON.parse(e) : e;
                    i(200 === t?.status)
                }).catch(e => {
                    console.log("temporary limit increase failed", e), i(!1)
                })
            })
        }(ee, t);
        if (!i) return console.error("[coins] limit update failed after successful coin spend", {
            uid: ee,
            limitType: t
        }), o.text(n), void e.prop("disabled", !1);
        ! function(e, t = 1) {
            switch (e) {
                case "blockWebsiteLimit":
                    Ve += t;
                    break;
                case "blockKeywordLimit":
                    Ye += t;
                    break;
                case "whiteWebsiteLimit":
                    qe += t;
                    break;
                case "whiteKeywordLimit":
                    qe += t, ze += t;
                    break;
                default:
                    console.log("Switch case not found")
            }
            $n()
        }(t, 1), E("Increase_Item_Limit", "click", `coin_purchase_${t}`, ee), ci({
            category: "Increase_Item_Limit",
            props: {
                key: "coin_purchase",
                value: t
            }
        }), $("#increaseListLimitPopup").hide()
    } catch (e) {
        console.error("[coins] increase limit via coins failed", e)
    } finally {
        o.text(n), e.prop("disabled", !1)
    }
}), $("#coinPurchasePartnerApproval").on("click", () => En("#approvalMethod")), $("#coinPurchaseLongSentence").on("click", () => En("#approvalMethod2")), $("#closeApprovalChooser").on("click", () => $("#approvalChooser").hide()), $("#chooserMethodBtn").on("click", function() {
    const e = $(this).data("method");
    $("#approvalChooser").hide(), "otp" === e ? wo() : "longSentence" === e && Ro()
}), $("#chooserCoinsBtn").on("click", function() {
    En("#approvalChooser")
}), $("#closeNotEnoughCoins").on("click", () => {
    $("#notEnoughCoinsPopup").hide(), E("Coins", "click", "not_enough_coins_popup_close", ee), ci({
        category: "Coins",
        props: {
            key: "click",
            value: "not_enough_coins_popup_close"
        }
    })
}), $("#notEnoughCoinsContinue").on("click", function() {
    $("#notEnoughCoinsPopup").hide(), $("#redirectCoins").click(), setTimeout(() => {
        const e = document.querySelector(".coins_row3");
        e && e.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }, 200), E("Coins", "click", "not_enough_coins_continue", ee), ci({
        category: "Coins",
        props: {
            key: "click",
            value: "not_enough_coins_continue"
        }
    })
});
let On = !1;
async function Fn() {
    try {
        const e = await W({
            url: "/api/v1/chrem/exp-gamman-may26-r1a9l",
            method: "GET",
            timeout: 0,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${Y}`,
                "x-app-version": Number(chrome.runtime.getManifest().version.replace(/\./g, ""))
            }
        }, ee);
        Dt = e?.data?.experiments || {}
    } catch (e) {
        console.error("fetchExperimentConfig failed", e), Dt = {}
    }
}
$("#closeWelcomeBonus").on("click", () => {
    $("#welcomeBonusPopup").hide(), E("Coins", "click", "welcome_bonus_popup_dismiss", ee), ci({
        category: "Coins",
        props: {
            key: "click",
            value: "welcome_bonus_popup_dismiss"
        }
    })
}), $("#claimWelcomeBonusButton").on("click", function() {
    $("#welcomeBonusPopup").hide(), $("#redirectCoins").click(), setTimeout(() => {
        const e = document.querySelector(".coins_upcoming");
        e && e.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }, 200), E("Coins", "click", "welcome_bonus_popup_redirect", ee), ci({
        category: "Coins",
        props: {
            key: "click",
            value: "welcome_bonus_popup_redirect"
        }
    })
}), $("#coins_purchase_179").click(function() {
    if (!Nt) return xi().then(() => $(this).trigger("click"));
    const e = I.includes(gt) ? q.developing.coins179 : q.developed.coins179;
    return window.open(e, "_self")
}), $("#coins_purchase_579").click(function() {
    if (!Nt) return xi().then(() => $(this).trigger("click"));
    const e = I.includes(gt) ? q.developing.coins579 : q.developed.coins579;
    return window.open(e, "_self")
}), $("#coins_purchase_1079").click(function() {
    if (!Nt) return xi().then(() => $(this).trigger("click"));
    const e = I.includes(gt) ? q.developing.coins1079 : q.developed.coins1079;
    return window.open(e, "_self")
});
let Nn = "android",
    Dn = "windows";

function Rn(e) {
    const t = I.includes(gt) ? "developing" : "developed",
        i = Ot?.[t]?.[e];
    i && ($(".upsell_price_total").text(`${i.yearlyTotal}/Year`), $(".upsell_price_monthly").text(`${i.monthlyEquivalent}/month`), $(".upsell_price_original").text(`${i.originalMonthly}/month`))
}

function Un() {
    const e = "android" === Nn,
        t = "ios" === Nn;
    $("#upsellRadioAndroid").toggleClass("upsell_radio_active", e), $("#upsellRadioIos").toggleClass("upsell_radio_active", t), $("#upsellMobileAndroid").toggleClass("upsell_selected", e), $("#upsellMobileIos").toggleClass("upsell_selected", t), Nn ? (Rn(Nn), $("#upsellMobileGetBtn").css({
        background: "white",
        color: "black"
    }), $("#upsellMobileGetBtn").text(e ? "Get BlockerX for Android" : "Get BlockerX for IOS")) : $("#upsellMobileGetBtn").css({
        background: "rgba(255, 255, 255, 0.25);",
        color: "black"
    })
}

function Kn() {
    const e = "windows" === Dn,
        t = "mac" === Dn;
    $("#upsellRadioWindows").toggleClass("upsell_radio_active", e), $("#upsellRadioMac").toggleClass("upsell_radio_active", t), $("#upsellDesktopWindows").toggleClass("upsell_selected", e), $("#upsellDesktopMac").toggleClass("upsell_selected", t), Dn && Rn(Dn), "windows" === Dn ? $("#upsellDesktopGetBtn").text("Get BlockerX for Windows").css({
        background: "white",
        color: "black"
    }) : "mac" === Dn ? $("#upsellDesktopGetBtn").text("Get BlockerX for Mac").css({
        background: "white",
        color: "black"
    }) : $("#upsellDesktopGetBtn").text("Get BlockerX for Desktop").css({
        background: "rgba(255, 255, 255, 0.25);",
        color: "black"
    })
}
$("#upsellMobileAndroid").on("click", function() {
        Nn = "android", Un()
    }), $("#upsellMobileIos").on("click", function() {
        Nn = "ios", Un()
    }), $("#upsellMobileGetBtn").on("click", function() {
        if (!Nn) return;
        const e = "android" === Nn;
        $("#upsellMobileDetailTitle").text(e ? "Complete your shield on Android" : "Complete your shield on iOS"), $("#upsellMobileDetailPlatform").text(e ? "Android" : "iOS"), $("#upsellMobilePopup").hide(), $("#upsellMobileDetailPopup").show(), E("UpsellPopup", "click", `mobile_get_${Nn}`, ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: `mobile_get_${Nn}`
            }
        })
    }), $("#upsellMobileDetailBtn").on("click", function() {
        const e = I.includes(gt) ? "developing" : "developed",
            t = Ft?.[e]?.[Nn];
        t && (window.open(t, "_blank"), $("#upsellMobileDetailPopup").hide(), function() {
            const e = "android" === Nn,
                t = '\n        <img src="../assets/Popup Img/android.svg" alt="android" height="30px" width="30px"/>\n        Setup on Android',
                i = '\n        <img src="../assets/Popup Img/apple.svg" alt="apple" height="30px" width="30px"/>\n        Setup on IOS';
            $("#upsellMobileGuide").html(e ? t : i), e ? ($("#upsellMobileGuideStep1").text("Go to play store and search for BlockerX app and download it"), $("#upsellMobileGuideStep3").text("Turn on prevent uninstall & stay focused")) : ($("#upsellMobileGuideStep1").text("Go to App Store and search for BlockerX app and download it"), $("#upsellMobileGuideStep3").text("Turn on accountability settings & stay focused"));
            $("#upsellMobileGuidePopup").show()
        }(), E("UpsellPopup", "click", `mobile_detail_cta_${Nn}`, ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: `mobile_detail_cta_${Nn}`
            }
        }))
    }), $("#upsellMobileAlreadyBtn").on("click", function() {
        $("#upsellMobileGuidePopup").hide(), E("UpsellPopup", "click", "mobile_guide_already_downloaded", ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: "mobile_guide_already_downloaded"
            }
        })
    }), $("#upsellMobileLaterBtn").on("click", function() {
        $("#upsellMobileGuidePopup").hide(), E("UpsellPopup", "click", "mobile_guide_later", ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: "mobile_guide_later"
            }
        })
    }), $("#upsellDesktopWindows").on("click", function() {
        Dn = "windows", Kn()
    }), $("#upsellDesktopMac").on("click", function() {
        Dn = "mac", Kn()
    }), $("#upsellDesktopGetBtn").on("click", function() {
        if (!Dn) return;
        const e = "windows" === Dn;
        $("#upsellDesktopDetailTitle").text(e ? "Complete your shield on Windows" : "Complete your shield on Mac"), $("#upsellDesktopDetailPlatform").text(e ? "Windows" : "Mac"), $("#upsellDesktopPopup").hide(), $("#upsellDesktopDetailPopup").show(), E("UpsellPopup", "click", `desktop_get_${Dn}`, ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: `desktop_get_${Dn}`
            }
        })
    }), $("#upsellDesktopDetailBtn").on("click", function() {
        const e = I.includes(gt) ? "developing" : "developed",
            t = Ft?.[e]?.[Dn];
        t && ($("#upsellDesktopDetailPopup").hide(), function() {
            const e = "windows" === Dn,
                t = '\n        <img src="../assets/Popup Img/windows.svg" alt="windows" height="30px" width="30px" />\n        Setup on Windows',
                i = '\n        <img src="../assets/Popup Img/apple.svg" alt="apple logo" height="30px" width="30px" />\n        Setup on Mac';
            $("#upsellDesktopGuideBadge").html(e ? t : i), e ? ($("#upsellDesktopGuideStep1").text("Download BlockerX from the link sent on your email id."), $("#upsellDesktopGuideStep3").text("Turn on prevent logout & stay focused")) : ($("#upsellDesktopGuideStep1").text("Download BlockerX from App Store on your Mac device"), $("#upsellDesktopGuideStep3").text("Add your first website to blocklist & stay focused"));
            $("#upsellDesktopGuidePopup").show()
        }(), window.open(t, "_blank"), E("UpsellPopup", "click", `desktop_detail_cta_${Dn}`, ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: `desktop_detail_cta_${Dn}`
            }
        }))
    }), $("#upsellDesktopAlreadyBtn").on("click", function() {
        $("#upsellDesktopGuidePopup").hide(), E("UpsellPopup", "click", "desktop_guide_already_downloaded", ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: "desktop_guide_already_downloaded"
            }
        })
    }), $("#upsellDesktopLaterBtn").on("click", function() {
        $("#upsellDesktopGuidePopup").hide(), E("UpsellPopup", "click", "desktop_guide_later", ee), ci({
            category: "UpsellPopup",
            props: {
                key: "click",
                value: "desktop_guide_later"
            }
        })
    }), $("#upsellMobilePopup .upsell_close_area").on("click", function() {
        $("#upsellMobilePopup").hide(), E("UpsellPopup", "click", "mobile_close_chooser", ee)
    }), $("#upsellMobileDetailPopup .upsell_close_area").on("click", function() {
        $("#upsellMobileDetailPopup").hide(), E("UpsellPopup", "click", "mobile_close_detail", ee)
    }), $("#upsellMobileGuidePopup .upsell_close_area").on("click", function() {
        $("#upsellMobileGuidePopup").hide(), E("UpsellPopup", "click", "mobile_close_guide", ee)
    }), $("#upsellDesktopPopup .upsell_close_area").on("click", function() {
        $("#upsellDesktopPopup").hide(), E("UpsellPopup", "click", "desktop_close_chooser", ee)
    }), $("#upsellDesktopGuidePopup .upsell_close_area").on("click", function() {
        $("#upsellDesktopGuidePopup").hide(), E("UpsellPopup", "click", "desktop_close_guide", ee)
    }), $("#upsellDesktopDetailPopup .upsell_close_area").on("click", function() {
        $("#upsellDesktopDetailPopup").hide(), E("UpsellPopup", "click", "desktop_close_detail", ee)
    }),
    function() {
        function e(e, t) {
            const i = document.querySelector(e),
                o = document.querySelector(t);
            if (!i || !o) return;
            const n = i.children.length > 0;
            o.style.display = n ? "" : "none"
        }

        function t(t, i) {
            const o = document.querySelector(t);
            o && (e(t, i), new MutationObserver(() => e(t, i)).observe(o, {
                childList: !0
            }))
        }
        t("#currentBlockedItemsList", "#bulkBarBlock"), t("#currentWhiteItemsList", "#bulkBarWhite")
    }();
