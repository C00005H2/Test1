import {
    DEVELOPING_TIMEZONES
} from "../Helpers/timezone.js";
import {
    authenticatedFetch
} from "../Helpers/authHelper.js";
let UID = null,
    dashboardDevelopedPremium = {},
    dashboardDevelopingPremium = {},
    reducedDisplayPricing = {};
async function getUid() {
    try {
        const e = await chrome.storage.local.get(["userInfo"]);
        UID = e?.userInfo?.uid || null
    } catch {
        UID = null
    }
}
async function mixpanelTracking(e, t) {
    UID || await getUid(), window.BlockerXMixpanel.track({
        distinctId: UID,
        eventName: e,
        properties: {
            action: t
        }
    })
}

function getUserPricingTier() {
    try {
        const e = Intl.DateTimeFormat().resolvedOptions().timeZone;
        return DEVELOPING_TIMEZONES.includes(e) ? "developing" : "developed"
    } catch {
        return "developed"
    }
}
const tier = getUserPricingTier();
async function fetchReducedPremiumPricing() {
    try {
        const e = await authenticatedFetch("/api/v1/chrem/chprice-upsilon-apr26-y4p1h", {}, ""),
            t = await e.json();
        t.data.success && t.data.data && (dashboardDevelopedPremium = t.data.data.dashboardDevelopedPremium, dashboardDevelopingPremium = t.data.data.dashboardDevelopingPremium, reducedDisplayPricing = t.data.data.displayPricing)
    } catch (e) {
        console.log("Failed to fetch reduced premium pricing:", e)
    }
}

function getStripeLinks() {
    return "developing" === tier ? {
        annual: dashboardDevelopingPremium.annualDevelopingDashboardPlan,
        monthly: dashboardDevelopingPremium.monthlyDevelopingDashboardPlan,
        lifetime: dashboardDevelopingPremium.lifetimeDevelopingDashboardPlan
    } : {
        annual: dashboardDevelopedPremium.annualDevelopedDashboardPlan,
        monthly: dashboardDevelopedPremium.monthlyDevelopedDashboardPlan,
        lifetime: dashboardDevelopedPremium.lifetimeDevelopedDashboardPlan
    }
}

function calcDiscount(e, t) {
    const n = parseFloat(e.replace("$", "")),
        i = parseFloat(t.replace("$", ""));
    return Math.round((n - i) / n * 100)
}

function applyRegionalPricing() {
    const e = "developing" === tier ? reducedDisplayPricing?.developing : reducedDisplayPricing?.developed;
    if (e) {
        if (e.annual) {
            const t = e.annual,
                n = document.querySelector("#card-annual .price-amount");
            n && (n.textContent = t.price);
            const i = document.querySelector("#card-annual .card-billed strike");
            i && (i.textContent = t.originalPrice);
            const a = document.querySelector("#card-annual .card-saves");
            if (a) {
                const e = (parseFloat(t.originalPrice.replace("$", "")) - parseFloat(t.price.replace("$", ""))).toFixed(2);
                a.textContent = `Saves $${e} every year`
            }
            const o = document.querySelector(".hero-heading .accent");
            if (o && t.originalPrice) {
                const e = calcDiscount(t.originalPrice, t.price);
                o.textContent = `${e}% off`
            }
        }
        if (e.monthly) {
            const t = e.monthly,
                n = document.querySelector("#card-monthly .price-amount");
            n && (n.textContent = t.price);
            const i = document.querySelector("#card-monthly .card-billed span");
            i && (i.textContent = t.billedText || t.price)
        }
        mixpanelTracking("PremiumPage", `region_${tier}`)
    }
}

function initCountdown() {
    const e = "premiumPageOpenTime",
        t = localStorage.getItem(e);
    let n = null;
    if (t) {
        const i = new Date(t);
        i.toDateString() === (new Date).toDateString() ? n = new Date(i) : (n = new Date, localStorage.setItem(e, n.toISOString()))
    } else n = new Date, localStorage.setItem(e, n.toISOString());

    function i() {
        const e = new Date,
            t = n - e;
        if (t <= 0) return void(document.getElementById("countdown-timer").textContent = "0 Day : 0 Hrs : 0 Mins : 0 Sec");
        const i = Math.floor(t / 864e5),
            a = Math.floor(t / 36e5 % 24),
            o = Math.floor(t / 6e4 % 60),
            c = Math.floor(t / 1e3 % 60);
        document.getElementById("countdown-timer").textContent = `${i} Day : ${a} Hrs : ${o} Mins : ${c} Sec`
    }
    n.setSeconds(n.getSeconds() + 86400), i(), setInterval(i, 1e3)
}
let activeTestimonial = 2;
const totalTestimonials = 5;

function initTestimonialCarousel() {
    const e = document.getElementById("navDots");
    for (let t = 0; t < 5; t++) {
        const n = document.createElement("button");
        n.className = "nav_dot" + (t === activeTestimonial ? " active" : ""), n.onclick = () => setActiveTestimonial(t), e.appendChild(n)
    }
    document.querySelectorAll(".testimonial_single_container").forEach(e => {
        e.addEventListener("click", () => {
            setActiveTestimonial(Number(e.dataset.index))
        })
    }), updateTestimonialPosition()
}

function setActiveTestimonial(e) {
    activeTestimonial = e, updateTestimonialPosition()
}

function changeTestimonial(e) {
    activeTestimonial = (activeTestimonial + e + 5) % 5, updateTestimonialPosition()
}

function updateTestimonialPosition() {
    const e = document.getElementById("testimonialInner"),
        t = Math.min(420, .8 * window.innerWidth),
        n = window.innerWidth / 2,
        i = t / 2,
        a = activeTestimonial * (t + 24);
    e.style.transform = `translateX(${n-i-a}px)`;
    const o = e.children;
    for (let e = 0; e < o.length; e++) o[e].classList.toggle("active", e === activeTestimonial);
    document.querySelectorAll(".nav_dot").forEach((e, t) => {
        e.classList.toggle("active", t === activeTestimonial)
    })
}

function openPurchasePage(e) {
    mixpanelTracking("PremiumPage", `click_${e}`);
    const t = getStripeLinks()[e];
    t && window.open(t, "_blank")
}
document.addEventListener("DOMContentLoaded", async () => {
    await getUid(), await fetchReducedPremiumPricing(), applyRegionalPricing(), initCountdown(), initTestimonialCarousel(), mixpanelTracking("PremiumPage", "page_opened"), document.getElementById("goPremiumBtn").addEventListener("click", () => openPurchasePage("monthly")), document.getElementById("tryRiskFreeBtn").addEventListener("click", () => openPurchasePage("annual")), document.getElementById("tryNowBtn").addEventListener("click", () => openPurchasePage("annual")), document.getElementById("card-annual").addEventListener("click", () => openPurchasePage("annual")), document.getElementById("card-monthly").addEventListener("click", () => openPurchasePage("monthly")), document.getElementById("prevTestimonial").addEventListener("click", () => changeTestimonial(-1)), document.getElementById("nextTestimonial").addEventListener("click", () => changeTestimonial(1));
    let e = null;
    window.addEventListener("resize", () => {
        clearTimeout(e), e = setTimeout(updateTestimonialPosition, 150)
    })
});
