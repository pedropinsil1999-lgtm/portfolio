/** Remembers, for this visit, that the intro already played. */
export const INTRO_SEEN_KEY = "ph-intro-seen";

/**
 * Inline <head> script: decides before first paint whether the intro runs.
 * It plays once per visit, and only when the visit starts on the home page:
 * someone opening a project or the contact page from a link (a CV, LinkedIn)
 * gets the page right away. Client-side navigation never re-runs it.
 * - data-intro="play": play it
 * - data-intro="done": skip
 */
export const introBootScript = `try{var d=document.documentElement,s=sessionStorage,home=["/","/pt","/en","/pt/","/en/"].indexOf(location.pathname)>-1;if(matchMedia("(prefers-reduced-motion: reduce)").matches||s.getItem("${INTRO_SEEN_KEY}")||!home){d.dataset.intro="done"}else{d.dataset.intro="play";s.setItem("${INTRO_SEEN_KEY}","1")}}catch(e){document.documentElement.dataset.intro="done"}`;
