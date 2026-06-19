export const baseUrl = "https://accounts.blockerx.net";
export const devUrl = "https://dev.blockerx.net";
const getBaseUrl = t => t ? devUrl : baseUrl;
async function baseAuthenticatedAjax(t, e, a = !1) {
    const r = getBaseUrl(a);
    t.url.startsWith("/") ? t.url = `${r}${t.url}` : a && t.url.includes(baseUrl) && (t.url = t.url.replace(baseUrl, devUrl));
    try {
        return await $.ajax(t)
    } catch (r) {
        if (403 === r.status) {
            console.log(`Token expired on ${a?"Dev":"Prod"}, refreshing...`);
            const r = await generateNewAuthToken(e, a);
            if (r.status) {
                const e = r.data.token,
                    a = {
                        ...(await chrome.storage.local.get("userInfo")).userInfo,
                        newAuthToken: e
                    };
                return await chrome.storage.local.set({
                    userInfo: a
                }), t.headers = t.headers || {}, t.headers.Authorization = `Bearer ${e}`, $.ajax(t)
            }
        }
        throw r
    }
}
async function baseAuthenticatedFetch(t, e, a, r = !1) {
    const s = getBaseUrl(r);
    let n = t.startsWith("/") ? `${s}${t}` : t;
    r && n.includes(baseUrl) && (n = n.replace(baseUrl, devUrl));
    const o = await fetch(n, e);
    if (403 === o.status) {
        const t = await generateNewAuthToken(a, r);
        if (t.status) {
            const a = t.data.token,
                r = await chrome.storage.local.get("userInfo");
            return await chrome.storage.local.set({
                userInfo: {
                    ...r.userInfo,
                    newAuthToken: a
                }
            }), e.headers = e.headers || {}, e.headers.Authorization = `Bearer ${a}`, fetch(n, e)
        }
    }
    return o
}
export const authenticatedAjax = (t, e) => baseAuthenticatedAjax(t, e, !1);
export const authenticatedFetch = (t, e, a) => baseAuthenticatedFetch(t, e, a, !1);
export const authenticatedDevAjax = (t, e) => baseAuthenticatedAjax(t, e, !0);
export const authenticatedDevFetch = (t, e, a) => baseAuthenticatedFetch(t, e, a, !0);
export async function generateNewAuthToken(t, e = !1) {
    const a = getBaseUrl(e);
    try {
        const e = await fetch(`${a}/api/v2/feb-26/bricken-alpha-jan26-x7k9p`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    uid: t
                })
            }),
            r = await e.json();
        return 200 === r.status ? {
            status: !0,
            data: r.data
        } : {
            status: !1
        }
    } catch {
        return {
            status: !1
        }
    }
}
