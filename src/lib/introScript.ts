/** Remembers, for this visit, that the intro already played. */
export const INTRO_SEEN_KEY = "ph-intro-seen";

/**
 * Inline <head> script: decides before first paint whether the intro runs.
 * It plays once per visit, and only when the visit starts on the home page:
 * someone opening a project or the contact page from a link (a CV, LinkedIn)
 * gets the page right away. Client-side navigation never re-runs it.
 * - data-intro="play": play it
 * - data-intro="done": skip
 * It also marks the page "pre" (see globals.css): what animates in stays
 * hidden until the app has set its starting poses, so nothing shows, vanishes
 * and comes back while a phone is still loading the JavaScript. If the app
 * never starts, it shows everything after a few seconds anyway.
 */
export const introBootScript = `try{var d=document.documentElement,s=sessionStorage,home=["/","/pt","/en","/pt/","/en/"].indexOf(location.pathname)>-1;if(matchMedia("(prefers-reduced-motion: reduce)").matches||s.getItem("${INTRO_SEEN_KEY}")||!home){d.dataset.intro="done"}else{d.dataset.intro="play";s.setItem("${INTRO_SEEN_KEY}","1")}if(d.dataset.intro==="done"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("pre");setTimeout(function(){d.classList.remove("pre")},4000)}}catch(e){document.documentElement.dataset.intro="done"}`;
