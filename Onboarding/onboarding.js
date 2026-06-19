import {
    DEVELOPING_TIMEZONES as n
} from "../Helpers/timezone.js";
import {
    textIds as o
} from "../Helpers/onboardingTranslationArray.js";
import e from "../OnboardingLocales/en.js";
import i from "../OnboardingLocales/de.js";
import a from "../OnboardingLocales/es.js";
import t from "../OnboardingLocales/fr.js";
import r from "../OnboardingLocales/ar.js";
import d from "../OnboardingLocales/cs.js";
import s from "../OnboardingLocales/da.js";
import _ from "../OnboardingLocales/it.js";
import c from "../OnboardingLocales/hu.js";
import l from "../OnboardingLocales/nl.js";
import u from "../OnboardingLocales/pl.js";
import p from "../OnboardingLocales/pt-br.js";
import g from "../OnboardingLocales/ru.js";
import b from "../OnboardingLocales/sv.js";
import h from "../OnboardingLocales/pt.js";
import m from "../OnboardingLocales/ja.js";
import y from "../OnboardingLocales/vi.js";
import k from "../OnboardingLocales/zh-cn.js";
import f from "../OnboardingLocales/ko.js";
import v from "../OnboardingLocales/tr.js";
import O from "../OnboardingLocales/he.js";
import Q from "../OnboardingLocales/el.js";
import w from "../OnboardingLocales/zh-tw.js";
import z from "../OnboardingLocales/uk.js";
import q from "../OnboardingLocales/sk.js";
import L from "../OnboardingLocales/ro.js";
import P from "../OnboardingLocales/nn.js";
import x from "../OnboardingLocales/sl.js";
import {
    addEventTracking as A
} from "../Helpers/eventsTracker.js";
import {
    authenticatedFetch as D
} from "../Helpers/authHelper.js";
let F = {},
    M = {};
const T = Intl.DateTimeFormat().resolvedOptions().timeZone;

function j(n) {
    chrome.storage.local.get("subscriptionIntent", o => {
        const e = o.subscriptionIntent || {};
        e[n] = !0, chrome.storage.local.set({
            subscriptionIntent: e
        })
    })
}

function R(n) {
    j("clickedUpgrade"), j("reachedCheckout"), window.open(n, "_self")
}
async function C() {
    try {
        const o = await D("/api/v1/chrem/chprice-upsilon-apr26-y4p1h", {}, ""),
            e = await o.json();
        e.data.success && e.data.data && (F = e.data.data.onboardingDevelopedPremium, M = e.data.data.onboardingDevelopingPremium, e.data.data.onboardingDisplayPricing && function(o) {
            const e = n.includes(T) ? "developing" : "developed",
                i = o[e];
            if (!i) return;
            if ("developed" === e) {
                if (i.lifetime) {
                    const n = E(i.lifetime.originalPrice, i.lifetime.price);
                    $("#lifetimePlanAmount").text(`$${i.lifetime.price}`), $("#monthlyPlanAmountLifetime").text(`$${i.lifetime.monthlyEquivalent}`), $("#monthlyActualPlanLifetime").text(`$${i.lifetime.originalMonthly}`), $("#discountPercent1").text(`${n}%`)
                }
                if (i.annual) {
                    const n = E(i.annual.originalPrice, i.annual.price);
                    $("#annualDevelopedAmount").text(`$${i.annual.price}`), $("#monthlyPlanAmountAnnual").text(`$${i.annual.monthlyEquivalent}`), $("#monthlyActualAmountAnnual").text(`$${i.annual.originalMonthly}`), $("#discountPercent2").text(`${n}%`)
                }
                if (i.monthly && ($("#monthlyAmountDeveloped").text(`$${i.monthly.price}`), $("#monthlyAmountDeveloped2").text(`$${i.monthly.price}`)), i.discountedLifetime) {
                    const n = E(i.discountedLifetime.originalPrice, i.discountedLifetime.price);
                    $("#onboarding_discounted_lifetime .plan_title p").text(`$${i.discountedLifetime.price}`), $("#onboarding_discounted_lifetime .offer_price h2").html(`$${i.discountedLifetime.monthlyEquivalent} <span id="perMonth13">/month</span>`), $("#onboarding_discounted_lifetime .offer_price h3").html(`$${i.discountedLifetime.originalMonthly} <span id="perMonth14">/month</span>`), $("#superSaver85").text(`SAVE ${n}% (SUPER SAVER)`)
                }
                if (i.discountedAnnual) {
                    const n = E(i.discountedAnnual.originalPrice, i.discountedAnnual.price);
                    $("#onboarding_discounted_annual .plan_title p").text(`$${i.discountedAnnual.price} /year`), $("#onboarding_discounted_annual .offer_price h2").html(`$${i.discountedAnnual.monthlyEquivalent} <span id="perMonth17">/month</span>`), $("#onboarding_discounted_annual .offer_price h3").html(`$${i.discountedAnnual.originalMonthly} <span id="perMonth18">/month</span>`), $("#flatOff79").text(`FLAT ${n}% OFF (MOST POPULAR)`)
                }
            } else {
                if (i.lifetime) {
                    const n = E(i.lifetime.originalPrice, i.lifetime.price);
                    $("#onboarding_card_lifetime_developing .plan_title p").text(`$${i.lifetime.price}`), $("#onboarding_card_lifetime_developing .offer_price h1").html(`$${i.lifetime.monthlyEquivalent}<span id="perMonth21">/month</span>`), $("#onboarding_card_lifetime_developing .offer_price h3").html(`$${i.lifetime.originalMonthly}<span id="perMonth22">/month</span>`), $("#flatOff83").text(`FLAT ${n}% OFF (SUPER SAVER)`)
                }
                if (i.annual) {
                    const n = E(i.annual.originalPrice, i.annual.price);
                    $("#onboarding_card_annual_developing .plan_title p").html(`$${i.annual.price} <span id="perYear1">/year</span>`), $("#onboarding_card_annual_developing .offer_price h1").html(`$${i.annual.monthlyEquivalent}<span id="perMonth3">/month</span>`), $("#onboarding_card_annual_developing .offer_price h3").html(`$${i.annual.originalMonthly}<span id="perMonth4">/month</span>`), $("#flatOff53").text(`FLAT ${n}% OFF (MOST POPULAR)`)
                }
                if (i.monthly && ($("#onboarding_card_monthly_developing .plan_title p").html(`$${i.monthly.price}<span id="perMonth11">/month</span>`), $("#onboarding_card_monthly_developing .offer_price h1").html(`$${i.monthly.price}<span id="perMonth12">/month</span>`)), i.discountedAnnual) {
                    const n = E(i.discountedAnnual.originalPrice, i.discountedAnnual.price);
                    $("#onboarding_discounted_annual_developing .plan_title p").html(`$${i.discountedAnnual.price} <span id="perYear3">/year</span>`), $("#onboarding_discounted_annual_developing .offer_price h2").html(`$${i.discountedAnnual.monthlyEquivalent} <span id="perMonth15">/month</span>`), $("#onboarding_discounted_annual_developing .offer_price h3").html(`$${i.discountedAnnual.originalMonthly} <span id="perMonth16">/month</span>`), $("#flatOff77").text(`FLAT ${n}% OFF (MOST POPULAR)`)
                }
                if (i.discountedBiannual) {
                    const n = E(i.discountedBiannual.originalPrice, i.discountedBiannual.price);
                    $("#onboarding_discounted_biannual_developing .plan_title p").html(`$${i.discountedBiannual.price} <span id="per6Month2">/6 month</span>`), $("#onboarding_discounted_biannual_developing .offer_price h2").html(`$${i.discountedBiannual.monthlyEquivalent} <span id="perMonth19">/month</span>`), $("#onboarding_discounted_biannual_developing .offer_price h3").html(`$${i.discountedBiannual.originalMonthly} <span id="perMonth20">/month</span>`), $("#flatOff60").text(`FLAT ${n}% OFF`)
                }
            }
        }(e.data.data.onboardingDisplayPricing))
    } catch (n) {
        console.log("Failed to fetch onboarding pricing: ", n)
    }
}

function E(n, o) {
    return Math.round((n - o) / n * 100)
}
let S = "windows";
S = -1 !== window.navigator.userAgent.indexOf("Win") ? "windows" : "non_windows";
const U = navigator.language || navigator.userLanguage;
i18next.init({
    lng: U,
    debug: !0,
    fallbackLng: "en",
    resources: {
        en: e,
        es: a,
        "pt-BR": p,
        fr: t,
        de: i,
        pl: u,
        ru: g,
        ar: r,
        it: _,
        pt: h,
        sv: b,
        nl: l,
        cs: d,
        hu: c,
        ja: m,
        vi: y,
        "zh-CN": k,
        ko: f,
        tr: v,
        da: s,
        he: O,
        el: Q,
        "zh-TW": w,
        uk: z,
        sk: q,
        ro: L,
        no: P,
        sl: x
    }
}), document.addEventListener("DOMContentLoaded", function() {
    o.forEach(n => {
        const o = document.getElementById(n);
        o && (o.innerHTML = i18next.t(n))
    })
});
let I = null;
let B = !1;

function H(n) {
    window.BlockerXMixpanel.track({
        distinctId: I,
        eventName: n.category,
        properties: {
            [n.props.key]: n.props.value
        }
    })
}
const V = {
    onboarding_card_annual: {
        button: "onboarding_purchase_annual_btn_developed",
        h4: "onboarding_card_annual",
        planDetail: "Renews automatically every year."
    },
    onboarding_card_annual_developing: {
        button: "onboarding_purchase_annual_btn_developing",
        h4: "onboarding_card_annual_developing",
        planDetail: "Renews automatically every year."
    },
    onboarding_card_monthly: {
        button: "onboarding_purchase_monthly_btn",
        h4: "onboarding_card_monthly",
        planDetail: "Renews automatically every month."
    },
    onboarding_card_monthly_developing: {
        button: "onboarding_purchase_monthly_btn_developing",
        h4: "onboarding_card_monthly_developing",
        planDetail: "Renews automatically every month."
    },
    onboarding_card_lifetime_developing: {
        button: "onboarding_purchase_lifetime_btn_developing",
        h4: "onboarding_card_lifetime_developing",
        planDetail: "3 day money-back guarantee"
    },
    onboarding_card_lifetime: {
        button: "onboarding_purchase_lifetime_btn",
        h4: "onboarding_card_lifetime",
        planDetail: "3 day money-back guarantee"
    }
};

function N() {
    let o = "";
    o = n.includes(T) ? "onboarding_card_lifetime_developing" : "onboarding_card_lifetime";
    const e = $(`#${o}`);
    e.addClass("selected_card");
    const i = V[o];
    i && ($(`#${i.button}`).show(), e.find("h4").show(), $("#plan_renew").text(i.planDetail))
}
const Y = {
    onboarding_discounted_annual: {
        button: "onboarding_discounted_annual_btn_developed",
        discountText: "62% OFF FOREVER",
        card: "onboarding_discounted_annual",
        planDetail: "Renews automatically every year.",
        offerPercent: "FLAT 62% OFF (MOST POPULAR)"
    },
    onboarding_discounted_annual_developing: {
        button: "onboarding_discounted_annual_btn_developing",
        discountText: "67% OFF FOREVER",
        card: "onboarding_discounted_annual_developing",
        planDetail: "Renews automatically every year.",
        offerPercent: "FLAT 67% OFF (MOST POPULAR)"
    },
    onboarding_discounted_monthly: {
        button: "onboarding_discounted_monthly_btn",
        discountText: "TRY FOR A MONTH",
        card: "onboarding_discounted_monthly",
        planDetail: "Renews automatically every month.",
        offerPercent: "Try For a Month"
    },
    onboarding_discounted_monthly_developing: {
        button: "onboarding_discounted_monthly_btn_developing",
        discountText: "TRY FOR A MONTH",
        card: "onboarding_discounted_monthly_developing",
        planDetail: "Renews automatically every month.",
        offerPercent: "Try For a Month"
    },
    onboarding_discounted_biannual_developing: {
        button: "onboarding_discounted_biannual_btn",
        discountText: "61% OFF FOREVER",
        card: "onboarding_discounted_biannual_developing",
        planDetail: "Renews automatically every 6 months.",
        offerPercent: "FLAT 61% OFF"
    },
    onboarding_discounted_lifetime: {
        button: "onboarding_discounted_lifetime_btn",
        discountText: "67% OFF FOREVER",
        card: "onboarding_discounted_lifetime",
        planDetail: "3 day money-back guarantee",
        offerPercent: "FLAT 67% OFF (SUPER SAVER)"
    }
};
async function W() {
    const n = await new Promise((n, o) => {
        chrome.storage.local.get("tempUid").then(o => {
            n({
                tempUid: o.tempUid
            })
        }).catch(n => {
            o({})
        })
    });
    n && "tempUid" in n && n.tempUid && (I = n.tempUid), I && void 0 !== I || (I = "uid_" + (new Date).getTime().toString(), chrome.storage.local.set({
        tempUid: I
    })), A("Onboarding", "click", "page_opened", "anonymous"), H({
        category: "Onboarding",
        props: {
            key: "click",
            value: "page_opened"
        }
    })
}
$(document).ready(async function() {
    W(), chrome.storage.local.get("userInfo", function(n) {
        if (n.userInfo && n.userInfo.installTime) {
            const o = new Date(n.userInfo.installTime),
                e = new Date(o.getTime() + 3e5),
                i = (n, o) => {
                    const e = `${String(n).padStart(2,"0")}m : ${String(o).padStart(2,"0")}s`;
                    $("#purchase_timer").text(e)
                },
                a = setInterval(() => {
                    const n = new Date,
                        o = Math.max(0, e - n),
                        t = Math.floor(o / 6e4),
                        r = Math.floor(o % 6e4 / 1e3);
                    i(t, r), o <= 0 && (clearInterval(a), $("#purchase_timer").text("00m : 00s"), $("#onboarding_timer").hide())
                }, 1e3)
        }
    }), await C(), await new Promise(o => {
        n.includes(T) ? ($("#onboarding_card_monthly_developing").show(), $("#onboarding_card_annual_developing").show(), $("#onboarding_card_lifetime_developing").show(), $("#onboarding_discounted_annual_developing").show(), $("#onboarding_discounted_biannual_developing").show(), o(!0)) : ($("#onboarding_card_monthly").show(), $("#onboarding_card_annual").show(), $("#onboarding_card_lifetime").show(), $("#onboarding_discounted_annual").show(), $("#onboarding_discounted_lifetime").show(), o(!0))
    });
    let o = 20;

    function e(n, o) {
        $("#denominator").text(o);
        let e = 0;
        e = n / o * 100, $("#progress_bar").css("width", `${e}%`), $("#numerator").text(n)
    }
    $("#skip_to_dashboard").click(function() {
        chrome.storage.local.set({
            onboardingCompleted: !0
        }), A("Onboarding", "click", "skip_to_dashboard", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_dashboard"
            }
        }), chrome.tabs.create({
            url: chrome.runtime.getURL("/Dashboard/dashboard.html")
        }), chrome.tabs.getCurrent(n => {
            chrome.tabs.remove(n.id)
        })
    }), $("#have_account").click(function() {
        A("Onboarding", "click", "already_have_account", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "already_have_account"
            }
        }), chrome.tabs.create({
            url: chrome.runtime.getURL("/Dashboard/dashboard.html")
        }), chrome.tabs.getCurrent(n => {
            chrome.tabs.remove(n.id)
        })
    }), $("#skip_to_prevent_uninstall_screen").click(function() {
        A("Onboarding", "click", "skip_to_prevent_uninstall_screen", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_prevent_uninstall_screen"
            }
        }), $("#onboarding_free_vs_premium").hide(), "windows" === S ? ($("#skip_to_prevent_uninstall_screen").hide(), $("#prevent_uninstall_intro").show(), $("#feature_screen_count").show(), $(".feature_count_div .one").addClass("selected_count")) : (N(), $("#onboarding_premium_page").show(), j("viewedPremiumScreen"), $("#skip_to_discount_page").show())
    }), $("#continue_prevent_uninstall_screen").click(function() {
        A("Onboarding", "click", "skip_to_vpn_screen", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_vpn_screen"
            }
        }), $("#prevent_uninstall_intro").hide(), $("#vpn_intro").show(), $(".feature_count_div .two").addClass("selected_count")
    }), $("#continue_vpn_screen").click(function() {
        A("Onboarding", "click", "skip_to_incognito_blocking", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_incognito_blocking"
            }
        }), $("#vpn_intro").hide(), $("#incognito_blocking_intro").show(), $(".feature_count_div .three").addClass("selected_count")
    }), $("#continue_incognito_blocking").click(function() {
        A("Onboarding", "click", "skip_to_premium_plans", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_premium_plans"
            }
        }), $("#incognito_blocking_intro").hide(), $("#feature_screen_count").hide(), N(), $("#onboarding_premium_page").show(), j("viewedPremiumScreen"), $("#skip_to_discount_page").show()
    }), $("#skip_to_discount_page").click(function() {
        A("Onboarding", "click", "skip_premium_page", "anonymous"), H({
                category: "Onboarding",
                props: {
                    key: "click",
                    value: "skip_premium_page"
                }
            }), $("#onboarding_premium_page").hide(), $("#skip_to_discount_page").hide(), $("#onboarding_premium_page_exp").hide(), $("#onboarding_discounted_annual_offer").show(), $("#skip_to_rating_page").show(),
            function() {
                let o = "";
                o = n.includes(T) ? "onboarding_discounted_annual_developing" : "onboarding_discounted_lifetime";
                const e = $("#" + o);
                e.addClass("selected_card");
                const i = Y[o];
                i && ($("#" + i.button).show(), $("#discount_text").text(i.discountText).show(), $("#plan_detail").text(i.planDetail), e.find(".offer_percent").show())
            }()
    }), $("#skip_to_rating_page").click(function() {
        chrome.storage.local.set({
            onboardingCompleted: !0
        }), A("Onboarding", "click", "skip_rating_page", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_rating_page"
            }
        }), $("#onboarding_discounted_annual_offer").hide(), $("#skip_to_rating_page").hide(), $("#onboarding_rating_option").show(), $("#skip_to_dashboard").show()
    }), $("#onboarding_get_started").click(function() {
        $("#have_account").hide(), $("#onboarding_welcome_page").hide(), $("#onboarding_question_0").show(), A("Onboarding", "click", "get_started", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "get_started"
            }
        })
    }), $("#onboarding_btn_0").click(function() {
        const n = $("input[name='question_0']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_0", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_0",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), $("#onboarding_question_0").hide(), "0_1" === n[0].id || "0_2" === n[0].id ? ($("#progress_wrapper").show(), e(2, 5), $("#onboarding_question_11").show()) : "0_3" === n[0].id ? ($("#progress_wrapper").show(), e(2, 7), $("#onboarding_question_21").show()) : ($("#progress_wrapper").show(), e(2, 4), $("#onboarding_question_31").show())) : (A("Onboarding_Quiz_Question_0", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_0",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_0").show())
    }), $("#onboarding_btn_11").click(function() {
        const n = $("input[name='question_11']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_11", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_11",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(3, 5), $("#onboarding_question_11").hide(), $("#onboarding_question_12").show()) : (A("Onboarding_Quiz_Question_11", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_11",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_11").show())
    }), $("#onboarding_btn_12").click(function() {
        const n = $("input[name='question_12']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_12", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_12",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(4, 5), $("#onboarding_question_12").hide(), $("#onboarding_question_13").show()) : (A("Onboarding_Quiz_Question_12", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_12",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_12").show())
    }), $("#onboarding_btn_13").click(function() {
        const n = $("input[name='question_13']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_13", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_13",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(5, 5), $("#onboarding_question_13").hide(), $("#onboarding_question_14").show()) : (A("Onboarding_Quiz_Question_13", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_13",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_13").show())
    }), $("#onboarding_btn_14").click(function() {
        const n = $("input[name='question_14']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_14", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_14",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), $("#progress_wrapper").hide(), $("#onboarding_question_14").hide(), $("#skip_to_dashboard").hide(), $("#onboarding_free_vs_premium").show(), $("#skip_to_prevent_uninstall_screen").show()) : (A("Onboarding_Quiz_Question_14", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_14",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_14").show())
    }), $("#onboarding_btn_21").click(function() {
        const n = $("input[name='question_21']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_21", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_21",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            i && i.length ? "1" === i[1] ? o += 15 : "2" === i[1] ? o += 12 : "3" === i[1] ? o += 10 : o += 5 : o += 5, e(3, 7), $("#onboarding_question_21").hide(), $("#onboarding_question_22").show()
        } else A("Onboarding_Quiz_Question_21", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_21",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_21").show()
    }), $("#onboarding_btn_22").click(function() {
        const n = $("input[name='question_22']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_22", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_22",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            i && i.length ? "1" === i[1] ? o += 15 : "2" === i[1] ? o += 10 : "3" === i[1] ? o += 5 : o += 2 : o += 2, e(4, 7), $("#onboarding_question_22").hide(), $("#onboarding_question_23").show()
        } else A("Onboarding_Quiz_Question_22", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_22",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_22").show()
    }), $("#onboarding_btn_23").click(function() {
        const n = $("input[name='question_23']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_23", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_23",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            i && i.length ? "1" === i[1] || "2" === i[1] ? o += 20 : "3" === i[1] ? o += 10 : o += 5 : o += 5, e(5, 7), $("#onboarding_question_23").hide(), $("#onboarding_question_24").show()
        } else A("Onboarding_Quiz_Question_23", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_23",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_23").show()
    }), $("#onboarding_btn_24").click(function() {
        const n = $("input[name='question_24']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_24", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_24",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            i && i.length ? "1" === i[1] ? o += 8 : "2" === i[1] ? o += 6 : "3" === i[1] ? o += 4 : "4" === i[1] ? o += 10 : o += 2 : o += 2, e(6, 7), $("#onboarding_question_24").hide(), $("#onboarding_question_25").show()
        } else A("Onboarding_Quiz_Question_24", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_24",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_24").show()
    }), $("#onboarding_btn_25").click(function() {
        const n = $("input[name='question_25']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_25", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_25",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            i && i.length ? "1" === i[1] ? (o += 20, B = !0, e(7, 8), $("#onboarding_question_26").show()) : (o += 0, e(7, 7), $("#onboarding_question_27").show()) : o += 0, $("#onboarding_question_25").hide(), $("#skip_to_dashboard").hide()
        } else A("Onboarding_Quiz_Question_25", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_25",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_25").show()
    }), $("#onboarding_btn_26").click(function() {
        const n = $("input[name='question_26']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_26", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_26",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(8, 8), $("#onboarding_question_26").hide(), $("#onboarding_question_27").show()) : (A("Onboarding_Quiz_Question_26", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_26",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_26").show())
    }), $("#onboarding_btn_27").click(function() {
        const n = $("input[name='question_27']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_27", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_27",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            if (i && i.length)
                if ("1" === i[1]) B ? e(9, 9) : e(8, 8), $("#onboarding_question_28").show();
                else {
                    $("#progress_wrapper").hide(), o = Math.min(o, 97);
                    const n = o + "%";
                    $("#onboarding_result_user_inner").css("height", n), $("#user_result_num").html(n), $("#skip_to_dashboard").hide(), $("#onboarding_report").show()
                } $("#onboarding_question_27").hide()
        } else A("Onboarding_Quiz_Question_27", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_27",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_27").show()
    }), $("#onboarding_btn_28").click(function() {
        const n = $("input[name='question_28']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_28", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_28",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            if (i && i.length)
                if ("1" === i[1]) B ? e(10, 10) : e(9, 9), $("#onboarding_question_29").show();
                else {
                    $("#progress_wrapper").hide(), o = Math.min(o, 97);
                    const n = o + "%";
                    $("#onboarding_result_user_inner").css("height", n), $("#user_result_num").html(n), $("#skip_to_dashboard").hide(), $("#onboarding_report").show()
                } $("#onboarding_question_28").hide()
        } else A("Onboarding_Quiz_Question_28", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_28",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_28").show()
    }), $("#onboarding_btn_29").click(function() {
        const n = $("input[name='question_29']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_29", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_29",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            });
            const i = n[0].id.split("_");
            if (i && i.length)
                if ("2" === i[1]) B ? e(11, 11) : e(10, 10), $("#onboarding_question_210").show();
                else {
                    $("#progress_wrapper").hide(), o = Math.min(o, 97);
                    const n = o + "%";
                    $("#onboarding_result_user_inner").css("height", n), $("#user_result_num").html(n), $("#skip_to_dashboard").hide(), $("#onboarding_report").show()
                } $("#onboarding_question_29").hide()
        } else A("Onboarding_Quiz_Question_29", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_29",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_29").show()
    }), $("#onboarding_btn_210").click(function() {
        const n = $("input[name='question_210']:checked");
        if (n.val()) {
            A("Onboarding_Quiz_Question_210", "click", n[0].id, "anonymous"), H({
                category: "Onboarding_Quiz_Question_210",
                props: {
                    key: "responded",
                    value: n[0].id
                }
            }), $("#progress_wrapper").hide(), o = Math.min(o, 97);
            const e = o + "%";
            $("#onboarding_result_user_inner").css("height", e), $("#user_result_num").html(e), $("#skip_to_dashboard").hide(), $("#onboarding_report").show(), $("#onboarding_question_210").hide()
        } else A("Onboarding_Quiz_Question_210", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_210",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_210").show()
    }), $("#onboarding_btn_31").click(function() {
        const n = $("input[name='question_31']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_31", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_31",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(3, 4), $("#onboarding_question_31").hide(), $("#onboarding_question_32").show()) : (A("Onboarding_Quiz_Question_31", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_31",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_31").show())
    }), $("#onboarding_btn_32").click(function() {
        const n = $("input[name='question_32']:checked");
        n.val() ? (A("Onboarding", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_32",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(4, 4), $("#onboarding_question_32").hide(), $("#onboarding_question_33").show()) : (A("Onboarding_Quiz_Question_32", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_32",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_32").show())
    }), $("#onboarding_btn_33").click(function() {
        const n = $("input[name='question_33']:checked");
        n.val() ? (A("Onboarding_Quiz_Question_33", "click", n[0].id, "anonymous"), H({
            category: "Onboarding_Quiz_Question_33",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), $("#progress_wrapper").hide(), $("#onboarding_question_33").hide(), $("#skip_to_dashboard").hide(), $("#onboarding_free_vs_premium").show(), $("#skip_to_prevent_uninstall_screen").show()) : (A("Onboarding_Quiz_Question_33", "click", "none", "anonymous"), H({
            category: "Onboarding_Quiz_Question_33",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_33").show())
    });
    const i = $(".premiumCard"),
        a = $(".premiumCard.selectedCard");
    i.hover(function() {
        a.removeClass("selectedCard"), $(this).addClass("selectedCard")
    }, function() {
        $(this).removeClass("selectedCard"), a.addClass("selectedCard")
    }), $("#onboarding_btn_report").click(function() {
        A("Onboarding", "click", "report_seen", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "report_seen"
            }
        }), $("#progress_wrapper").hide(), $("#onboarding_report").hide(), $("#onboarding_free_vs_premium").show(), $("#skip_to_prevent_uninstall_screen").show()
    }), $(".plan_card").on("click", function() {
        ! function(n) {
            $(".plan_card").removeClass("selected_card"), n.addClass("selected_card"), $(".purchase_CTA button").hide(), $(".plan_card h4").hide();
            const o = n.attr("id");
            o.includes("annual") && j("selectedAnnual");
            const e = V[o];
            e && ($(`#${e.button}`).show(), n.find("h4").show(), $("#plan_renew").text(e.planDetail))
        }($(this))
    }), $(".onboarding_sixth_page .plan_card").on("click", function() {
        ! function(n) {
            $(".onboarding_sixth_page .plan_card").removeClass("selected_card"), n.addClass("selected_card"), $(".onboarding_sixth_page .purchase_CTA button").hide(), $("#discount_text").hide(), $(".offer_percent").hide();
            const o = n.attr("id");
            o.includes("annual") && j("selectedAnnual");
            const e = Y[o];
            e && ($("#" + e.button).show(), $("#discount_text").text(e.discountText).show(), $("#plan_detail").text(e.planDetail), n.find(".offer_percent").show())
        }($(this))
    }), $("#onboarding_purchase_monthly_btn").click(function() {
        A("Onboarding", "click", "purchase_monthly", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_monthly"
            }
        }), R(F.monthlyDevelopedOnboadingPlan)
    }), $("#onboarding_purchase_monthly_btn_developing").click(function() {
        A("Onboarding", "click", "purchase_monthly_developing", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_monthly_developing"
            }
        }), R(M.monthlyDevelopingOnboardingPlan)
    }), $("#onboarding_purchase_annual_btn_developing").click(function() {
        A("Onboarding", "click", "purchase_annual_developing", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_annual_developing"
            }
        }), R(M.annualDevelopingOnboardingPlan)
    }), $("#onboarding_purchase_annual_btn_developed").click(function() {
        A("Onboarding", "click", "purchase_annual_developed", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_annual_developed"
            }
        }), R(F.annualDevelopedOnboardingPlan)
    }), $("#onboarding_purchase_lifetime_btn").click(function() {
        A("Onboarding", "click", "purchase_lifetime", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_lifetime"
            }
        }), R(F.lifetimeDevelopedOnboaridingPlan)
    }), $("#onboarding_purchase_biannual_btn").click(function() {
        A("Onboarding", "click", "purchase_biannual", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_biannual"
            }
        }), R(M.biannualDevelopingOnboardingPlan)
    }), $("#onboarding_purchase_lifetime_btn_developing").click(function() {
        A("Onboarding", "click", "purchase_lifetime_developing", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_lifetime_developing"
            }
        }), R(M.lifetimeDevelopingOnboardingPlan)
    }), $("#onboarding_discounted_lifetime_btn").click(function() {
        A("Onboarding", "click", "purchase_discounted_lifetime_plan", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_lifetime_plan"
            }
        }), R(F.lifetimeDiscountedDevelopedPlan)
    }), $("#onboarding_discounted_biannual_btn").click(function() {
        A("Onboarding", "click", "purchase_discounted_biannual_plan", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_biannual_plan"
            }
        }), R(M.biannualDiscountedDevelopedPlan)
    }), $("#onboarding_discounted_annual_btn_developing").click(function() {
        A("Onboarding", "click", "purchase_discounted_annual_developing_plan", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_annual_developing_plan"
            }
        }), R(M.annualDiscountedDevelopingPlan)
    }), $("#onboarding_discounted_annual_btn_developed").click(function() {
        A("Onboarding", "click", "purchase_discounted_annual_developed_plan", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_annual_developed_plan"
            }
        }), R(F.annualDiscountedDevelopedPlan)
    }), $("#onboarding_rate_us_option").click(function() {
        A("Onboarding", "click", "rate_us_onboarding", "anonymous"), H({
            category: "Onboarding",
            props: {
                key: "click",
                value: "rate_us_onboarding"
            }
        }), window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self")
    })
});
