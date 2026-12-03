/* Cinemoji website advertising integration — no provider configured yet.
 * Add your chosen WEB rewarded-ad SDK here after its required consent flow.
 * Expose window.CinemojiWebAds = { showRewarded({ placement }) { ... } }.
 * showRewarded must return a Promise resolving ONLY after the ad is dismissed:
 *   { rewarded: true, closed: true } ONLY if the SDK confirmed a reward;
 *   { rewarded: false, closed: true } for skips / uncompleted ads.
 * Reject on no-fill, blocked ads, network/SDK errors. Never fake a completion.
 * The adapter owns SDK initialization, consent, preloading and error/close cleanup.
 * Do not use the Android/iOS AdMob app or ad-unit IDs here.
 * Optional showPrivacyOptions() can reopen the provider's consent controls.
 */
