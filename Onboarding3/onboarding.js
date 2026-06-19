import {
    DEVELOPING_TIMEZONES
} from "../Helpers/timezone.js";
import {
    textIds
} from "../Helpers/onboardingTranslationArray.js";
import english from "../OnboardingLocales/en.js";
import german from "../OnboardingLocales/de.js";
import spanish from "../OnboardingLocales/es.js";
import french from "../OnboardingLocales/fr.js";
import arabic from "../OnboardingLocales/ar.js";
import czech from "../OnboardingLocales/cs.js";
import danish from "../OnboardingLocales/da.js";
import italian from "../OnboardingLocales/it.js";
import hungarian from "../OnboardingLocales/hu.js";
import dutch from "../OnboardingLocales/nl.js";
import polish from "../OnboardingLocales/pl.js";
import portuguese_brazil from "../OnboardingLocales/pt-br.js";
import russian from "../OnboardingLocales/ru.js";
import swedish from "../OnboardingLocales/sv.js";
import portuguese_portugal from "../OnboardingLocales/pt.js";
import japanese from "../OnboardingLocales/ja.js";
import vietnamese from "../OnboardingLocales/vi.js";
import chinese_china from "../OnboardingLocales/zh-cn.js";
import korean from "../OnboardingLocales/ko.js";
import turkish from "../OnboardingLocales/tr.js";
import hebrew from "../OnboardingLocales/he.js";
import greek from "../OnboardingLocales/el.js";
import chinese_taiwan from "../OnboardingLocales/zh-tw.js";
import ukrainian from "../OnboardingLocales/uk.js";
import slovak from "../OnboardingLocales/sk.js";
import romanian from "../OnboardingLocales/ro.js";
import norwegian from "../OnboardingLocales/nn.js";
import slovenian from "../OnboardingLocales/sl.js";
import {
    addEventTracking
} from "../Helpers/eventsTracker.js";
import {
    authenticatedFetch
} from "../Helpers/authHelper.js";
let onboardingDevelopedPremium = {},
    onboardingDevelopingPremium = {},
    onboardingPricingLoaded = !1;
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

function markIntent(n) {
    chrome.storage.local.get("subscriptionIntent", e => {
        const o = e.subscriptionIntent || {};
        o[n] = !0, chrome.storage.local.set({
            subscriptionIntent: o
        })
    })
}

function goToCheckout(n) {
    markIntent("clickedUpgrade"), markIntent("reachedCheckout"), window.open(n, "_self")
}
async function fetchOnboardingPricing() {
    try {
        const n = await authenticatedFetch("/api/v1/chrem/chprice-upsilon-apr26-y4p1h", {}, ""),
            e = await n.json();
        e.data.success && e.data.data && (onboardingDevelopedPremium = e.data.data.onboardingDevelopedPremiumVB, onboardingDevelopingPremium = e.data.data.onboardingDevelopingPremiumVB, onboardingPricingLoaded = !0, e.data.data.onboardingDisplayPricing && applyOnboardingDisplayPricing(e.data.data.onboardingDisplayPricingVB))
    } catch (n) {
        console.log("Failed to fetch onboarding pricing: ", n)
    }
}

function calcDiscount(n, e) {
    return Math.round((n - e) / n * 100)
}

function applyOnboardingDisplayPricing(n) {
    const e = DEVELOPING_TIMEZONES.includes(timeZone) ? "developing" : "developed",
        o = n[e];
    if (o)
        if ("developed" === e) {
            if (o.lifetime) {
                const n = calcDiscount(o.lifetime.originalPrice, o.lifetime.price);
                $("#lifetimePlanAmount").text(`$${o.lifetime.price}`), $("#monthlyPlanAmountLifetime").text(`$${o.lifetime.monthlyEquivalent}`), $("#monthlyActualPlanLifetime").text(`$${o.lifetime.originalMonthly}`), $("#discountPercent1").text(`${n}%`)
            }
            if (o.annual) {
                const n = calcDiscount(o.annual.originalPrice, o.annual.price);
                $("#annualDevelopedAmount").text(`$${o.annual.price}`), $("#monthlyPlanAmountAnnual").text(`$${o.annual.monthlyEquivalent}`), $("#monthlyActualAmountAnnual").text(`$${o.annual.originalMonthly}`), $("#discountPercent2").text(`${n}%`)
            }
            if (o.monthly && ($("#monthlyAmountDeveloped").text(`$${o.monthly.price}`), $("#monthlyAmountDeveloped2").text(`$${o.monthly.price}`)), o.discountedLifetime) {
                const n = calcDiscount(o.discountedLifetime.originalPrice, o.discountedLifetime.price);
                $("#onboarding_discounted_lifetime .plan_title p").text(`$${o.discountedLifetime.price}`), $("#onboarding_discounted_lifetime .offer_price h2").html(`$${o.discountedLifetime.monthlyEquivalent} <span id="perMonth13">/month</span>`), $("#onboarding_discounted_lifetime .offer_price h3").html(`$${o.discountedLifetime.originalMonthly} <span id="perMonth14">/month</span>`), $("#superSaver85").text(`SAVE ${n}% (SUPER SAVER)`)
            }
            if (o.discountedAnnual) {
                const n = calcDiscount(o.discountedAnnual.originalPrice, o.discountedAnnual.price);
                $("#onboarding_discounted_annual .plan_title p").text(`$${o.discountedAnnual.price} /year`), $("#onboarding_discounted_annual .offer_price h2").html(`$${o.discountedAnnual.monthlyEquivalent} <span id="perMonth17">/month</span>`), $("#onboarding_discounted_annual .offer_price h3").html(`$${o.discountedAnnual.originalMonthly} <span id="perMonth18">/month</span>`), $("#flatOff79").text(`FLAT ${n}% OFF + 1 day free trial`)
            }
        } else {
            if (o.lifetime) {
                const n = calcDiscount(o.lifetime.originalPrice, o.lifetime.price);
                $("#onboarding_card_lifetime_developing .plan_title p").text(`$${o.lifetime.price}`), $("#onboarding_card_lifetime_developing .offer_price h1").html(`$${o.lifetime.monthlyEquivalent}<span id="perMonth21">/month</span>`), $("#onboarding_card_lifetime_developing .offer_price h3").html(`$${o.lifetime.originalMonthly}<span id="perMonth22">/month</span>`), $("#flatOff83").text(`FLAT ${n}% OFF (SUPER SAVER)`)
            }
            if (o.annual) {
                const n = calcDiscount(o.annual.originalPrice, o.annual.price);
                $("#onboarding_card_annual_developing .plan_title p").html(`$${o.annual.price} <span id="perYear1">/year</span>`), $("#onboarding_card_annual_developing .offer_price h1").html(`$${o.annual.monthlyEquivalent}<span id="perMonth3">/month</span>`), $("#onboarding_card_annual_developing .offer_price h3").html(`$${o.annual.originalMonthly}<span id="perMonth4">/month</span>`), $("#flatOff53").text(`FLAT ${n}% OFF + Get 1 day free trial`)
            }
            if (o.monthly && ($("#onboarding_card_monthly_developing .plan_title p").html(`$${o.monthly.price}<span id="perMonth11">/month</span>`), $("#onboarding_card_monthly_developing .offer_price h1").html(`$${o.monthly.price}<span id="perMonth12">/month</span>`)), o.discountedAnnual) {
                const n = calcDiscount(o.discountedAnnual.originalPrice, o.discountedAnnual.price);
                $("#onboarding_discounted_annual_developing .plan_title p").html(`$${o.discountedAnnual.price} <span id="perYear3">/year</span>`), $("#onboarding_discounted_annual_developing .offer_price h2").html(`$${o.discountedAnnual.monthlyEquivalent} <span id="perMonth15">/month</span>`), $("#onboarding_discounted_annual_developing .offer_price h3").html(`$${o.discountedAnnual.originalMonthly} <span id="perMonth16">/month</span>`), $("#flatOff77").text(`FLAT ${n}% OFF + Get 1 day free trial`)
            }
            if (o.discountedBiannual) {
                const n = calcDiscount(o.discountedBiannual.originalPrice, o.discountedBiannual.price);
                $("#onboarding_discounted_biannual_developing .plan_title p").html(`$${o.discountedBiannual.price} <span id="per6Month2">/6 month</span>`), $("#onboarding_discounted_biannual_developing .offer_price h2").html(`$${o.discountedBiannual.monthlyEquivalent} <span id="perMonth19">/month</span>`), $("#onboarding_discounted_biannual_developing .offer_price h3").html(`$${o.discountedBiannual.originalMonthly} <span id="perMonth20">/month</span>`), $("#flatOff60").text(`FLAT ${n}% OFF`)
            }
        }
}
const onboardingQuestionsList = [{
    question: "Which of the following best describes you?",
    options: ["I want to stay productive.", "I want to stay away from distractions.", "I want to get rid of my porn addiction.", "None of the above"]
}, {
    question: "What is your age?",
    options: ["12 or younger", "13 to 16", "17 to 24", "25 or older"]
}, {
    question: "What is your work sector?",
    options: ["Information Technology (IT)", "Healthcare and Medicine", "Finance and Banking", "Education and Academia", "Other"]
}, {
    question: "How many hours do you look into a screen?",
    options: ["Less than 2 hours", "2 to 5 hours", "5 to 8 hours", "More than 8 hours"]
}, {
    question: "Which among the options is most distracting for you?",
    options: ["Social Media", "Gaming", "Shopping Websites", "Gambling", "Online Streaming Platforms"]
}, {
    question: "At what age did you start watching porn?",
    options: ["12 or younger", "13 to 16", "17 to 24", "25 or older"]
}, {
    question: "On a weekly basis, how often do you watch porn?",
    options: ["Less than 2 hour", "2 - 5 hours", "5 - 10 hours", "More than 10 hours"]
}, {
    question: "Which of these majorly affects due to consuming porn?",
    options: ["Emotional/ Mental Health", "Sexual Health", "Work and Social Life", "Financial Health"]
}, {
    question: "What trigger usually leads you to consume porn?",
    options: ["Stress", "Loneliness", "Boredom", "Peer Influence", "Others"]
}, {
    question: "Have you ever spent money on purchasing porn website subscription?",
    options: ["Yes", "No"]
}, {
    question: "How much do you spend per month on porn websites?",
    options: ["Less than $50/month", "$50 - $100/month", "$100 - $250/month", "More than $250/month"]
}, {
    question: "Are you facing erectile dysfunction or other sexual health problems?",
    options: ["Yes", "No"]
}, {
    question: "What is your age?",
    options: ["12 or younger", "13 to 16", "17 to 24", "25 or older", "Rather not say"]
}, {
    question: "What is your gender?",
    options: ["Male", "Female", "Others", "Rather not say"]
}, {
    question: "What categories do you wish to get blocked?",
    options: ["Social Media", "Gambling", "Gaming", "Online Streaming Platform", "Shopping Websites"]
}];
let userType = "windows";
userType = -1 !== window.navigator.userAgent.indexOf("Win") ? "windows" : "non_windows";
const userlang = navigator.language || navigator.userLanguage;
i18next.init({
    lng: userlang,
    debug: !0,
    fallbackLng: "en",
    resources: {
        en: english,
        es: spanish,
        "pt-BR": portuguese_brazil,
        fr: french,
        de: german,
        pl: polish,
        ru: russian,
        ar: arabic,
        it: italian,
        pt: portuguese_portugal,
        sv: swedish,
        nl: dutch,
        cs: czech,
        hu: hungarian,
        ja: japanese,
        vi: vietnamese,
        "zh-CN": chinese_china,
        ko: korean,
        tr: turkish,
        da: danish,
        he: hebrew,
        el: greek,
        "zh-TW": chinese_taiwan,
        uk: ukrainian,
        sk: slovak,
        ro: romanian,
        no: norwegian,
        sl: slovenian
    }
}), document.addEventListener("DOMContentLoaded", function() {
    textIds.forEach(n => {
        const e = document.getElementById(n);
        e && (e.innerHTML = i18next.t(n))
    })
});
let tempUid = null,
    installTime = 0;
const subscriptionAmountOption = 1;
let spendOnAdultSiteUser = !1;

function mixpanelTracking(n) {
    window.BlockerXMixpanel.track({
        distinctId: tempUid,
        eventName: `VB:${n.category}`,
        properties: {
            [n.props.key]: n.props.value
        }
    })
}

function getTempUid() {
    return new Promise((n, e) => {
        chrome.storage.local.get("tempUid").then(e => {
            n({
                tempUid: e.tempUid
            })
        }).catch(n => {
            e({})
        })
    })
}

function offerTimer() {
    chrome.storage.local.get("userInfo", function(n) {
        if (installTime = n.userInfo.installTime || 0, n.userInfo?.installTime) {
            const e = new Date(n.userInfo.installTime),
                o = new Date(e.getTime() + 3e5),
                i = (n, e) => {
                    const o = `${String(n).padStart(2,"0")}m : ${String(e).padStart(2,"0")}s`;
                    $("#purchase_timer").text(o)
                },
                a = setInterval(() => {
                    const n = new Date,
                        e = Math.max(0, o - n),
                        t = Math.floor(e / 6e4),
                        r = Math.floor(e % 6e4 / 1e3);
                    i(t, r), e <= 0 && (clearInterval(a), $("#purchase_timer").text("00m : 00s"), $("#onboarding_timer").hide())
                }, 1e3)
        }
    })
}
const standardCardToElementsMap = {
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

function initializeStandardCard() {
    let n = "";
    n = DEVELOPING_TIMEZONES.includes(timeZone) ? "onboarding_card_lifetime_developing" : "onboarding_card_lifetime";
    const e = $(`#${n}`);
    e.addClass("selected_card");
    const o = standardCardToElementsMap[n];
    o && ($(`#${o.button}`).show(), e.find("h4").show(), $("#plan_renew").text(o.planDetail), updateCTAText(n, !1))
}

function selectStandardCard(n) {
    $(".plan_card").removeClass("selected_card"), n.addClass("selected_card"), $(".purchase_CTA button").hide(), $(".plan_card h4").hide();
    const e = n.attr("id");
    e.includes("annual") && markIntent("selectedAnnual");
    const o = standardCardToElementsMap[e];
    o && ($(`#${o.button}`).show(), n.find("h4").show(), $("#plan_renew").text(o.planDetail), updateCTAText(e, !1))
}
const cardToElementsMapSixthPage = {
    onboarding_discounted_annual: {
        button: "onboarding_discounted_annual_btn_developed",
        discountText: "62% OFF FOREVER",
        card: "onboarding_discounted_annual",
        planDetail: "Renews automatically every year.",
        offerPercent: "FLAT 62% OFF + Get 1 day free trial"
    },
    onboarding_discounted_annual_developing: {
        button: "onboarding_discounted_annual_btn_developing",
        discountText: "67% OFF FOREVER",
        card: "onboarding_discounted_annual_developing",
        planDetail: "Renews automatically every year.",
        offerPercent: "FLAT 67% OFF + Get 1 day free trial"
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

function initializeSelectedCardSixthPage() {
    let n = "";
    n = DEVELOPING_TIMEZONES.includes(timeZone) ? "onboarding_discounted_annual_developing" : "onboarding_discounted_lifetime";
    const e = $(`#${n}`);
    e.addClass("selected_card");
    const o = cardToElementsMapSixthPage[n];
    o && ($(`#${o.button}`).show(), $("#discount_text").text(o.discountText).show(), $("#plan_detail").text(o.planDetail), e.find(".offer_percent").show(), updateCTAText(n, !0))
}

function selectCardSixthPage(n) {
    $(".onboarding_sixth_page .plan_card").removeClass("selected_card"), n.addClass("selected_card"), $(".onboarding_sixth_page .purchase_CTA button").hide(), $("#discount_text").hide(), $(".offer_percent").hide();
    const e = n.attr("id");
    e.includes("annual") && markIntent("selectedAnnual");
    const o = cardToElementsMapSixthPage[e];
    o && ($(`#${o.button}`).show(), $("#discount_text").text(o.discountText).show(), $("#plan_detail").text(o.planDetail), n.find(".offer_percent").show(), updateCTAText(e, !0))
}

function getUsersLocalizationInfo() {
    return new Promise(n => {
        DEVELOPING_TIMEZONES.includes(timeZone) ? ($("#onboarding_card_monthly_developing").show(), $("#onboarding_card_annual_developing").show(), $("#onboarding_card_lifetime_developing").show(), $("#onboarding_discounted_annual_developing").show(), $("#onboarding_discounted_biannual_developing").show(), n(!0)) : ($("#onboarding_card_monthly").show(), $("#onboarding_card_annual").show(), $("#onboarding_card_lifetime").show(), $("#onboarding_discounted_annual").show(), $("#onboarding_discounted_lifetime").show(), n(!0))
    })
}
async function generateTempUid() {
    const n = await getTempUid();
    n && "tempUid" in n && n.tempUid && (tempUid = n.tempUid), tempUid && void 0 !== tempUid || (tempUid = `uid_${(new Date).getTime().toString()}`, chrome.storage.local.set({
        tempUid: tempUid
    })), addEventTracking("Onboarding", "click", "page_opened", "anonymous"), mixpanelTracking({
        category: "Onboarding",
        props: {
            key: "click",
            value: "page_opened"
        }
    })
}

function setFeatureFullscreen(n) {
    const e = document.querySelector(".onboarding_container");
    e && e.classList.toggle("feature-fullscreen", n)
}

function getSelectedCardPrice(n) {
    const e = {
        onboarding_card_lifetime: () => $("#lifetimePlanAmount").text(),
        onboarding_card_lifetime_developing: () => $("#onboarding_card_lifetime_developing .plan_title p").text(),
        onboarding_card_annual: () => `${$("#annualDevelopedAmount").text()}/year`,
        onboarding_card_annual_developing: () => $("#onboarding_card_annual_developing .plan_title p").text(),
        onboarding_card_monthly: () => `${$("#monthlyAmountDeveloped").text()}/month`,
        onboarding_card_monthly_developing: () => $("#onboarding_card_monthly_developing .plan_title p").text(),
        onboarding_discounted_lifetime: () => $("#onboarding_discounted_lifetime .plan_title p").text(),
        onboarding_discounted_annual: () => $("#onboarding_discounted_annual .plan_title p").text(),
        onboarding_discounted_annual_developing: () => $("#onboarding_discounted_annual_developing .plan_title p").text(),
        onboarding_discounted_biannual_developing: () => $("#onboarding_discounted_biannual_developing .plan_title p").text()
    };
    return e[n] ? e[n]() : ""
}

function updateCTAText(n, e = !1) {
    const o = getSelectedCardPrice(n);
    let i = "";
    i = n.includes("annual") && !n.includes("biannual") ? "Try for now free" : `Get it Now - ${o}`, e ? $(".onboarding_sixth_page .purchase_CTA button").text(i) : $(".onboarding_fourth_page .purchase_CTA button").text(i)
}
$('.onboarding_quiz_options input[type="radio"]').attr("autocomplete", "off"), $(document).ready(async function() {
    generateTempUid(), offerTimer(), await fetchOnboardingPricing(), await getUsersLocalizationInfo(), $(".onboarding_question_left .onboarding_primary_button button").prop("disabled", !0), $("#onboarding_btn_report_new").prop("disabled", !1), $('.onboarding_quiz_options input[type="radio"]').on("change", function() {
        $(this).closest(".onboarding_question_left").find(".onboarding_primary_button button").prop("disabled", !1)
    });
    let n = 20;

    function e(n, e) {
        $("#denominator").text(e);
        let o = null;
        o = n / e * 100, $("#progress_bar").css("width", `${o}%`), $("#numerator").text(n)
    }
    $("#skip_to_dashboard_new").click(function() {
        chrome.storage.local.set({
            onboardingCompleted: !0
        }), addEventTracking("Onboarding", "click", "skip_to_dashboard", "anonymous"), mixpanelTracking({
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
    }), $("#have_account_new").click(function() {
        addEventTracking("Onboarding", "click", "already_have_account", "anonymous"), mixpanelTracking({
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
        addEventTracking("Onboarding", "click", "skip_to_prevent_uninstall_screen", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_prevent_uninstall_screen"
            }
        }), $("#onboarding_free_vs_premium").hide(), "windows" === userType ? ($("#skip_to_prevent_uninstall_screen").hide(), $("#prevent_uninstall_intro").show(), $("#feature_screen_count").show(), $(".feature_count_div .one").addClass("selected_count"), $("#skip_feature_screens").show(), setFeatureFullscreen(!0)) : (initializeStandardCard(), $("#onboarding_premium_page").show(), markIntent("viewedPremiumScreen"), $("#skip_to_discount_page_new").show())
    }), $("#continue_prevent_uninstall_screen_new").click(function() {
        addEventTracking("Onboarding", "click", "skip_to_vpn_screen", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_vpn_screen"
            }
        }), $("#prevent_uninstall_intro").hide(), $("#vpn_intro").show(), $(".feature_count_div .two").addClass("selected_count")
    }), $("#continue_vpn_screen_new").click(function() {
        addEventTracking("Onboarding", "click", "skip_to_incognito_blocking", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_incognito_blocking"
            }
        }), $("#vpn_intro").hide(), $("#incognito_blocking_intro").show(), $(".feature_count_div .three").addClass("selected_count")
    }), $("#continue_incognito_blocking_new").click(function() {
        addEventTracking("Onboarding", "click", "skip_to_premium_plans", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_to_premium_plans"
            }
        }), $("#incognito_blocking_intro").hide(), $("#feature_screen_count").hide(), setFeatureFullscreen(!1), initializeStandardCard(), $("#onboarding_premium_page").show(), markIntent("viewedPremiumScreen"), $("#skip_to_discount_page_new").show(), $("#skip_feature_screens").hide()
    }), $("#skip_to_discount_page_new").click(function() {
        addEventTracking("Onboarding", "click", "skip_premium_page", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_premium_page"
            }
        }), $("#onboarding_premium_page").hide(), $("#skip_to_discount_page_new").hide(), $("#onboarding_premium_page_exp").hide(), $("#onboarding_discounted_annual_offer").show(), $("#skip_to_rating_page_new").show(), initializeSelectedCardSixthPage()
    }), $("#skip_feature_screens").click(function() {
        $("#prevent_uninstall_intro").hide(), $("#vpn_intro").hide(), $("#incognito_blocking_intro").hide(), $("#feature_screen_count").hide(), $("#skip_feature_screens").hide(), setFeatureFullscreen(!1), initializeStandardCard(), $("#onboarding_premium_page").show(), markIntent("viewedPremiumScreen"), $("#skip_to_discount_page_new").show(), addEventTracking("Onboarding", "click", "skip_feature_screens", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_feature_screens"
            }
        })
    }), $("#skip_to_rating_page_new").click(function() {
        chrome.storage.local.set({
            onboardingCompleted: !0
        }), addEventTracking("Onboarding", "click", "skip_rating_page", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "skip_rating_page"
            }
        }), $("#onboarding_discounted_annual_offer").hide(), $("#skip_to_rating_page_new").hide(), $("#onboarding_rating_option").show(), $("#skip_to_dashboard_new").show()
    }), $("#onboarding_get_started_new").click(function() {
        $("#have_account_new").hide(), $("#onboarding_welcome_page").hide(), $("#onboarding_question_0").show(), addEventTracking("Onboarding", "click", "get_started", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "get_started"
            }
        })
    }), $("#onboarding_btn_0_new").click(function() {
        const n = $("input[name='question_0']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_0", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_0",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), $("#onboarding_question_0").hide(), "0_1" === n[0].id || "0_2" === n[0].id ? ($("#progress_wrapper").show(), e(2, 5), $("#onboarding_question_11").show()) : "0_3" === n[0].id ? ($("#progress_wrapper").show(), e(2, 7), $("#onboarding_question_21").show()) : ($("#progress_wrapper").show(), e(2, 4), $("#onboarding_question_31").show())) : (addEventTracking("Onboarding_Quiz_Question_0", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_0",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_0").show())
    }), $("#onboarding_btn_11_new").click(function() {
        const n = $("input[name='question_11']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_11", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_11",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(3, 5), $("#onboarding_question_11").hide(), $("#onboarding_question_12").show()) : (addEventTracking("Onboarding_Quiz_Question_11", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_11",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_11").show())
    }), $("#onboarding_btn_12_new").click(function() {
        const n = $("input[name='question_12']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_12", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_12",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(4, 5), $("#onboarding_question_12").hide(), $("#onboarding_question_13").show()) : (addEventTracking("Onboarding_Quiz_Question_12", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_12",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_12").show())
    }), $("#onboarding_btn_13_new").click(function() {
        const n = $("input[name='question_13']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_13", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_13",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(5, 5), $("#onboarding_question_13").hide(), $("#onboarding_question_14").show()) : (addEventTracking("Onboarding_Quiz_Question_13", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_13",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_13").show())
    }), $("#onboarding_btn_14_new").click(function() {
        const n = $("input[name='question_14']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_14", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_14",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), $("#progress_wrapper").hide(), $("#onboarding_question_14").hide(), $("#skip_to_dashboard_new").hide(), $("#onboarding_free_vs_premium").show(), $("#skip_to_prevent_uninstall_screen").show()) : (addEventTracking("Onboarding_Quiz_Question_14", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_14",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_14").show())
    }), $("#onboarding_btn_21_new").click(function() {
        const o = $("input[name='question_21']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_21", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_21",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            i?.length ? "1" === i[1] ? n += 15 : "2" === i[1] ? n += 12 : "3" === i[1] ? n += 10 : n += 5 : n += 5, e(3, 7), $("#onboarding_question_21").hide(), $("#onboarding_question_22").show()
        } else addEventTracking("Onboarding_Quiz_Question_21", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_21",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_21").show()
    }), $("#onboarding_btn_22_new").click(function() {
        const o = $("input[name='question_22']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_22", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_22",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            i?.length ? "1" === i[1] ? n += 15 : "2" === i[1] ? n += 10 : "3" === i[1] ? n += 5 : n += 2 : n += 2, e(4, 7), $("#onboarding_question_22").hide(), $("#onboarding_question_23").show()
        } else addEventTracking("Onboarding_Quiz_Question_22", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_22",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_22").show()
    }), $("#onboarding_btn_23_new").click(function() {
        const o = $("input[name='question_23']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_23", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_23",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            i?.length ? "1" === i[1] || "2" === i[1] ? n += 20 : "3" === i[1] ? n += 10 : n += 5 : n += 5, e(5, 7), $("#onboarding_question_23").hide(), $("#onboarding_question_24").show()
        } else addEventTracking("Onboarding_Quiz_Question_23", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_23",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_23").show()
    }), $("#onboarding_btn_24_new").click(function() {
        const o = $("input[name='question_24']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_24", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_24",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            i?.length ? "1" === i[1] ? n += 8 : "2" === i[1] ? n += 6 : "3" === i[1] ? n += 4 : "4" === i[1] ? n += 10 : n += 2 : n += 2, e(6, 7), $("#onboarding_question_24").hide(), $("#onboarding_question_25").show()
        } else addEventTracking("Onboarding_Quiz_Question_24", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_24",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_24").show()
    }), $("#onboarding_btn_25_new").click(function() {
        const o = $("input[name='question_25']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_25", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_25",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            i?.length ? "1" === i[1] ? (n += 20, spendOnAdultSiteUser = !0, e(7, 8), $("#onboarding_question_26").show()) : (n += 0, e(7, 7), $("#onboarding_question_27").show()) : n += 0, $("#onboarding_question_25").hide(), $("#skip_to_dashboard_new").hide()
        } else addEventTracking("Onboarding_Quiz_Question_25", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_25",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_25").show()
    }), $("#onboarding_btn_26_new").click(function() {
        const n = $("input[name='question_26']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_26", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_26",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(8, 8), $("#onboarding_question_26").hide(), $("#onboarding_question_27").show()) : (addEventTracking("Onboarding_Quiz_Question_26", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_26",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_26").show())
    }), $("#onboarding_btn_27_new").click(function() {
        const o = $("input[name='question_27']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_27", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_27",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            if (i?.length)
                if ("1" === i[1]) spendOnAdultSiteUser ? e(9, 9) : e(8, 8), $("#onboarding_question_28").show();
                else {
                    $("#progress_wrapper").hide(), n = Math.min(n, 97);
                    const e = `${n}%`;
                    $("#onboarding_result_user_inner").css("height", e), $("#user_result_num").html(e), $("#skip_to_dashboard_new").hide(), $("#onboarding_report").show()
                } $("#onboarding_question_27").hide()
        } else addEventTracking("Onboarding_Quiz_Question_27", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_27",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_27").show()
    }), $("#onboarding_btn_28_new").click(function() {
        const o = $("input[name='question_28']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_28", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_28",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            if (i?.length)
                if ("1" === i[1]) spendOnAdultSiteUser ? e(10, 10) : e(9, 9), $("#onboarding_question_29").show();
                else {
                    $("#progress_wrapper").hide(), n = Math.min(n, 97);
                    const e = `${n}%`;
                    $("#onboarding_result_user_inner").css("height", e), $("#user_result_num").html(e), $("#skip_to_dashboard_new").hide(), $("#onboarding_report").show()
                } $("#onboarding_question_28").hide()
        } else addEventTracking("Onboarding_Quiz_Question_28", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_28",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_28").show()
    }), $("#onboarding_btn_29_new").click(function() {
        const o = $("input[name='question_29']:checked");
        if (o.val()) {
            addEventTracking("Onboarding_Quiz_Question_29", "click", o[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_29",
                props: {
                    key: "responded",
                    value: o[0].id
                }
            });
            const i = o[0].id.split("_");
            if (i?.length)
                if ("2" === i[1]) spendOnAdultSiteUser ? e(11, 11) : e(10, 10), $("#onboarding_question_210").show();
                else {
                    $("#progress_wrapper").hide(), n = Math.min(n, 97);
                    const e = `${n}%`;
                    $("#onboarding_result_user_inner").css("height", e), $("#user_result_num").html(e), $("#skip_to_dashboard_new").hide(), $("#onboarding_report").show()
                } $("#onboarding_question_29").hide()
        } else addEventTracking("Onboarding_Quiz_Question_29", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_29",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_29").show()
    }), $("#onboarding_btn_210_new").click(function() {
        const e = $("input[name='question_210']:checked");
        if (e.val()) {
            addEventTracking("Onboarding_Quiz_Question_210", "click", e[0].id, "anonymous"), mixpanelTracking({
                category: "Onboarding_Quiz_Question_210",
                props: {
                    key: "responded",
                    value: e[0].id
                }
            }), $("#progress_wrapper").hide(), n = Math.min(n, 97);
            const o = `${n}%`;
            $("#onboarding_result_user_inner").css("height", o), $("#user_result_num").html(o), $("#skip_to_dashboard_new").hide(), $("#onboarding_report").show(), $("#onboarding_question_210").hide()
        } else addEventTracking("Onboarding_Quiz_Question_210", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_210",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_210").show()
    }), $("#onboarding_btn_31_new").click(function() {
        const n = $("input[name='question_31']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_31", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_31",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(3, 4), $("#onboarding_question_31").hide(), $("#onboarding_question_32").show()) : (addEventTracking("Onboarding_Quiz_Question_31", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_31",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_31").show())
    }), $("#onboarding_btn_32_new").click(function() {
        const n = $("input[name='question_32']:checked");
        n.val() ? (addEventTracking("Onboarding", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_32",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), e(4, 4), $("#onboarding_question_32").hide(), $("#onboarding_question_33").show()) : (addEventTracking("Onboarding_Quiz_Question_32", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_32",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_32").show())
    }), $("#onboarding_btn_33_new").click(function() {
        const n = $("input[name='question_33']:checked");
        n.val() ? (addEventTracking("Onboarding_Quiz_Question_33", "click", n[0].id, "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_33",
            props: {
                key: "responded",
                value: n[0].id
            }
        }), $("#progress_wrapper").hide(), $("#onboarding_question_33").hide(), $("#skip_to_dashboard_new").hide(), $("#onboarding_free_vs_premium").show(), $("#skip_to_prevent_uninstall_screen").show()) : (addEventTracking("Onboarding_Quiz_Question_33", "click", "none", "anonymous"), mixpanelTracking({
            category: "Onboarding_Quiz_Question_33",
            props: {
                key: "responded",
                value: "none"
            }
        }), $("#onboarding_alert_33").show())
    });
    const o = $(".premiumCard"),
        i = $(".premiumCard.selectedCard");
    o.hover(function() {
        i.removeClass("selectedCard"), $(this).addClass("selectedCard")
    }, function() {
        $(this).removeClass("selectedCard"), i.addClass("selectedCard")
    }), $("#onboarding_btn_report_new").click(function() {
        addEventTracking("Onboarding", "click", "report_seen", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "report_seen"
            }
        }), $("#progress_wrapper").hide(), $("#onboarding_report").hide(), $("#onboarding_free_vs_premium").show(), $("#skip_to_prevent_uninstall_screen").show()
    }), $(".plan_card").on("click", function() {
        selectStandardCard($(this))
    }), $(".onboarding_sixth_page .plan_card").on("click", function() {
        selectCardSixthPage($(this))
    }), $("#onboarding_purchase_monthly_btn").click(function() {
        addEventTracking("Onboarding", "click", "purchase_monthly", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_monthly"
            }
        }), goToCheckout(onboardingDevelopedPremium.monthlyDevelopedOnboadingPlan)
    }), $("#onboarding_purchase_monthly_btn_developing").click(function() {
        addEventTracking("Onboarding", "click", "purchase_monthly_developing", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_monthly_developing"
            }
        }), goToCheckout(onboardingDevelopingPremium.monthlyDevelopingOnboardingPlan)
    }), $("#onboarding_purchase_annual_btn_developing").click(function() {
        addEventTracking("Onboarding", "click", "purchase_annual_developing", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_annual_developing"
            }
        }), goToCheckout(onboardingDevelopingPremium.annualDevelopingOnboardingPlan)
    }), $("#onboarding_purchase_annual_btn_developed").click(function() {
        addEventTracking("Onboarding", "click", "purchase_annual_developed", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_annual_developed"
            }
        }), goToCheckout(onboardingDevelopedPremium.annualDevelopedOnboardingPlan)
    }), $("#onboarding_purchase_lifetime_btn").click(function() {
        addEventTracking("Onboarding", "click", "purchase_lifetime", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_lifetime"
            }
        }), goToCheckout(onboardingDevelopedPremium.lifetimeDevelopedOnboaridingPlan)
    }), $("#onboarding_purchase_biannual_btn").click(function() {
        addEventTracking("Onboarding", "click", "purchase_biannual", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_biannual"
            }
        }), goToCheckout(onboardingDevelopingPremium.biannualDevelopingOnboardingPlan)
    }), $("#onboarding_purchase_lifetime_btn_developing").click(function() {
        addEventTracking("Onboarding", "click", "purchase_lifetime_developing", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_lifetime_developing"
            }
        }), goToCheckout(onboardingDevelopingPremium.lifetimeDevelopingOnboardingPlan)
    }), $("#onboarding_discounted_lifetime_btn").click(function() {
        addEventTracking("Onboarding", "click", "purchase_discounted_lifetime_plan", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_lifetime_plan"
            }
        }), goToCheckout(onboardingDevelopedPremium.lifetimeDiscountedDevelopedPlan)
    }), $("#onboarding_discounted_biannual_btn").click(function() {
        addEventTracking("Onboarding", "click", "purchase_discounted_biannual_plan", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_biannual_plan"
            }
        }), goToCheckout(onboardingDevelopingPremium.biannualDiscountedDevelopedPlan)
    }), $("#onboarding_discounted_annual_btn_developing").click(function() {
        addEventTracking("Onboarding", "click", "purchase_discounted_annual_developing_plan", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_annual_developing_plan"
            }
        }), goToCheckout(onboardingDevelopingPremium.annualDiscountedDevelopingPlan)
    }), $("#onboarding_discounted_annual_btn_developed").click(function() {
        addEventTracking("Onboarding", "click", "purchase_discounted_annual_developed_plan", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "purchase_discounted_annual_developed_plan"
            }
        }), goToCheckout(onboardingDevelopedPremium.annualDiscountedDevelopedPlan)
    }), $("#onboarding_rate_us_option_new").click(function() {
        addEventTracking("Onboarding", "click", "rate_us_onboarding", "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: "rate_us_onboarding"
            }
        }), window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self")
    }), $(".rating_star").click(function() {
        const n = $(this).attr("data-value");
        addEventTracking("Onboarding", "click", `rate_us_onboarding_${n}`, "anonymous"), mixpanelTracking({
            category: "Onboarding",
            props: {
                key: "click",
                value: `rate_us_onboarding_${n}`
            }
        }), window.open("https://chromewebstore.google.com/detail/web-blocker-porn-blocker/jkkfeklkdokfnlfodkdafododleokdoa/reviews/my-review", "_self")
    })
}), $(document).on("keydown", function(n) {
    if ("Enter" !== n.key) return;
    const e = $(".onboarding_primary_button button:visible");
    if (e.length) return void e.trigger("click");
    const o = $(".onboarding_primary button:visible");
    if (o.length) return void o.trigger("click");
    const i = $(".continue_button_area button:visible");
    if (i.length) return void i.trigger("click");
    const a = $("#onboarding_free_vs_premium:visible .comparison_buy_now button");
    if (a.length) return void a.trigger("click");
    const t = $(".purchase_CTA button:visible");
    if (t.length) return void t.trigger("click");
    const r = $("#onboarding_rate_us_option_new:visible");
    r.length && r.trigger("click");
    const d = $("#onboarding_rating_option:visible .rating_star");
    d.length && d.last().trigger("click")
});
