import React, { useEffect, useMemo, useState } from 'react';

type ConsentMode = Record<string, 'granted' | 'denied'>;

const defaultConsentKeys = [
	'functionality_storage',
	'ad_user_data',
	'ad_storage',
	'analytics_storage',
	'ad_personalization',
	'personalization_storage',
	'security_storage',
];

function readStoredConsent(): ConsentMode | null {
	try {
		const raw = localStorage.getItem('consentMode');
		return raw ? (JSON.parse(raw) as ConsentMode) : null;
	} catch {
		return null;
	}
}

function writeStoredConsent(consent: ConsentMode) {
	localStorage.setItem('consentMode', JSON.stringify(consent));
}

function toConsentMode(consent: {
	necessary: boolean;
	analytics: boolean;
	adpersonalized: boolean;
	admarketing: boolean;
	aduser: boolean;
	personalized: boolean;
	security: boolean;
}): ConsentMode {
	return {
		functionality_storage: consent.necessary ? 'granted' : 'denied',
		ad_user_data: consent.aduser ? 'granted' : 'denied',
		ad_storage: consent.admarketing ? 'granted' : 'denied',
		analytics_storage: consent.analytics ? 'granted' : 'denied',
		ad_personalization: consent.adpersonalized ? 'granted' : 'denied',
		personalization_storage: consent.personalized ? 'granted' : 'denied',
		security_storage: consent.security ? 'granted' : 'denied',
	};
}

export default function App(): React.JSX.Element {
	const stored = useMemo(readStoredConsent, []);
	const [showBanner, setShowBanner] = useState<boolean>(!stored);
	const [showOptions, setShowOptions] = useState<boolean>(false);
	const [checks, setChecks] = useState({
		necessary: true,
		analytics: stored ? stored.analytics_storage === 'granted' : true,
		adpersonalized: stored ? stored.ad_personalization === 'granted' : true,
		admarketing: stored ? stored.ad_storage === 'granted' : true,
		aduser: stored ? stored.ad_user_data === 'granted' : true,
		personalized: stored ? stored.personalization_storage === 'granted' : true,
		security: stored ? stored.security_storage === 'granted' : true,
	});

	useEffect(() => {
		// Initialize default consent for gtag if none set
		if (!stored) {
			const defaultConsent: ConsentMode = Object.fromEntries(
				defaultConsentKeys.map((k) => [k, 'denied'])
			) as ConsentMode;
			window.gtag?.('consent', 'default', defaultConsent);
			// Optional: window.gtag?.('set', 'ads_data_redaction', false);
		} else {
			window.gtag?.('consent', 'default', stored);
		}
	}, [stored]);

	function applyConsent(next: typeof checks) {
		const mode = toConsentMode(next);
		window.gtag?.('consent', 'update', mode);
		writeStoredConsent(mode);
		setChecks(next);
		setShowBanner(false);
	}

	return (
		<main>
			<div className="section_bg">
				<div className="wrapper is-padding-100 _100">
					<div className="block_center">
						<div className="hero">
							<h1>
								<strong>Gignut Cookie Policy</strong>
							</h1>
						</div>
					</div>
				</div>
			</div>
			<section>
				<div className="wrapper is-padding-100">
					<div className="block_center">
						<div className="block_max-width-700">
							<div className="callout">
								<p className="paragraph">
                                <strong>Effective Date: </strong>October 30, 2025
                                <strong>
                                        <br />
                                        Last Updated:
                                </strong>
                                October 30, 2025
								</p>
							</div>
							<h2 className="heading-2">
								<strong className="bold-text-3">1. About Cookies</strong>
							</h2>
							<p>
								Cookies are small pieces of data stored in your web browser that help websites remember information between visits. They make your browsing smoother - keeping you signed in, saving your preferences, and ensuring the site functions the way you expect. <br />
								<br />
								Cookies can also help us understand how our platform is used so we can improve performance, security, and relevance for every visitor. Some cookies are set by Gignut, while others may come from trusted third-party services that help us deliver a safer and more personalized experience.
							</p>
							<h3 className="heading">
								<strong>2. Why We Use Cookies</strong>
							</h3>
							<p>
								We use cookies to make Gignut better for <em>you</em>. <strong>They allow us to: </strong>
								<br />
								<br />● Keep you logged in securely as you navigate between pages. <br />● Save your preferences such as language, location, or theme. <br />● Understand which services are most useful, so we can improve them. <br />● Deliver content and suggestions relevant to your interests. <br />● Measure the performance of our features to enhance overall usability.
								<br />● You have full control over your cookie preferences at anytime.
							</p>
							<h3 className="heading">
								<strong>3. Types of Cookies</strong>
							</h3>
							<p>
								<strong className="bold-text">
									<br />(a) Necessary Cookies
								</strong>
								<strong>
									<br />‍
								</strong>
								These cookies are essential for the website to operate properly — for example, keeping your session active when you log in, securing your account, or enabling payment or booking flows.
								<br />They are not used for tracking or advertising purposes.
								<br />
								<br />
								<strong className="bold-text">(b) Preference Cookies</strong>
								<strong>
									<br />‍
								</strong>
								These cookies remember your choices, such as preferred language, region, and service filters. They make your next visit faster and more personal, so you don’t need to re-enter details each time.
								<br />
								<br />‍
								<strong className="bold-text">(c) Analytical Cookies
									<br />‍
								</strong>
								These help us understand how users interact with Gignut - which pages are most visited, where users face difficulties, and what features are most appreciated.
								<br />The insights we gain are anonymized and used to make the site more intuitive and user-friendly for everyone.
								<br />
								<br />‍
								<strong className="bold-text">(d) Marketing Cookies
									<br />‍
								</strong>
								These cookies help us deliver more relevant advertisements and suggestions, so you see offers and professionals that actually match your interests.
								<br />We also use them to prevent showing you the same ad repeatedly and to measurehow effective our marketing campaigns are.
							</p>
							<h3 className="heading">
								<strong>4. Your Control and Choice</strong>
							</h3>
							<p>
								We believe your privacy should always come first. <strong>You can choose to: </strong>
								<br />
								<br />● Accept or reject non-essential cookies. <br />● Adjust cookie preferences through our cookie settings panel. <br />● Clear existing cookies from your browser at any time.
								<br />
								<br />Rejecting optional cookies will not affect access to core features - though some personalized experiences may be limited.
							</p>
							<h3 className="heading">
								<strong>5. Third-Party Cookies</strong>
							</h3>
							<p>
								Some cookies are set by third-party services we integrate, such as analytics or social media tools. These providers have their own cookie and privacy policies, which we encourage you to review.
							</p>
						</div>
						<div className="block_max-width-700">
							<h3 className="heading">
								<strong>6. Updates to This Policy</strong>
							</h3>
							<p>
								We may occasionally update this Cookie Policy to reflect new technologies, legal requirements, or improvements to our platform. Any changes will be published here with a revised “Last Updated” date.
							</p>
							<h3 className="heading">
								<strong>7. Contact Us</strong>
							</h3>
							<p className="paragraph-3">
								If you have any questions or concerns about our use of cookies, please contact:
								<br />
								<strong>📩 support@gignut.com</strong>
								<br />
								<strong>🌐 www.gignut.com</strong>
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Cookie Banner */}
			<div className="cw-cookies">
				{showBanner ? (
					<div id="cw-cookie-banner" className="cw-cookie_banner" style={{ display: 'block' }}>
						<div className="cw-cookie_content">
							<h3>Cookie Settings</h3>
							<p>
								We use cookies to provide you with the best possible experience. They also allow us to analyze user behavior in order to constantly improve the website for you.
							</p>
							<a href="#">See our Privacy Policy</a>
							<div className="cw-cookie_buttons">
								<button
									id="cw-btn-reject-all"
									className="cw-button_secondary"
									onClick={() =>
										applyConsent({
											...checks,
											analytics: false,
											adpersonalized: false,
											admarketing: false,
											aduser: false,
											personalized: false,
											security: false,
										})
									}
								>
									<div>Reject all</div>
								</button>
								<button
									className="cw-button_secondary"
									onClick={() => setShowOptions((v) => !v)}
								>
									<div>I want to choose</div>
								</button>
								<button
									id="cw-btn-accept-all"
									className="cw-button_primary"
									onClick={() =>
										applyConsent({
											necessary: true,
											analytics: true,
											adpersonalized: true,
											admarketing: true,
											aduser: true,
											personalized: true,
											security: true,
										})
									}
								>
									<div>Accept All</div>
								</button>
							</div>
							<div
								id="cw-cookie-options"
								className="cw-cookie_selection"
								style={{ height: showOptions ? 'auto' : '0px' }}
							>
								<div className="w-form">
									<form className="cw-cookie_options">
										<label className="w-checkbox cw-cookie_checkbox">
											<div className="w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check w--redirected-checked" />
											<input type="checkbox" checked readOnly style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Functionality Cookies</span>
										</label>
										<label className="w-checkbox cw-cookie_checkbox">
											<div className={`w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check ${checks.analytics ? 'w--redirected-checked' : ''}`} />
											<input type="checkbox" checked={checks.analytics} onChange={(e) => setChecks((c) => ({ ...c, analytics: e.target.checked }))} style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Analytics Storage</span>
										</label>
										<label className="w-checkbox cw-cookie_checkbox">
											<div className={`w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check ${checks.admarketing ? 'w--redirected-checked' : ''}`} />
											<input type="checkbox" checked={checks.admarketing} onChange={(e) => setChecks((c) => ({ ...c, admarketing: e.target.checked }))} style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Ad Storage</span>
										</label>
										<label className="w-checkbox cw-cookie_checkbox">
											<div className={`w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check ${checks.aduser ? 'w--redirected-checked' : ''}`} />
											<input type="checkbox" checked={checks.aduser} onChange={(e) => setChecks((c) => ({ ...c, aduser: e.target.checked }))} style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Ad User Data</span>
										</label>
										<label className="w-checkbox cw-cookie_checkbox">
											<div className={`w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check ${checks.adpersonalized ? 'w--redirected-checked' : ''}`} />
											<input type="checkbox" checked={checks.adpersonalized} onChange={(e) => setChecks((c) => ({ ...c, adpersonalized: e.target.checked }))} style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Ad Personalisation</span>
										</label>
										<label className="w-checkbox cw-cookie_checkbox">
											<div className={`w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check ${checks.personalized ? 'w--redirected-checked' : ''}`} />
											<input type="checkbox" checked={checks.personalized} onChange={(e) => setChecks((c) => ({ ...c, personalized: e.target.checked }))} style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Personalization Storage</span>
										</label>
										<label className="w-checkbox cw-cookie_checkbox">
											<div className={`w-checkbox-input w-checkbox-input--inputType-custom cw-cookie_checkbox-check ${checks.security ? 'w--redirected-checked' : ''}`} />
											<input type="checkbox" checked={checks.security} onChange={(e) => setChecks((c) => ({ ...c, security: e.target.checked }))} style={{ opacity: 0, position: 'absolute', zIndex: -1 }} />
											<span className="w-form-label">Security Storage</span>
										</label>
									</form>
									<div className="w-form-done">
										<div>Thank you! Your submission has been received!</div>
									</div>
									<div className="w-form-fail">
										<div>Oops! Something went wrong while submitting the form.</div>
									</div>
								</div>
								<button
									id="cw-btn-accept-some"
									className="cw-button_secondary"
									onClick={() => applyConsent(checks)}
								>
									<div>Accept selection</div>
								</button>
							</div>
						</div>
						</div>
					) : null}
					<div id="cw-cookie-icon" className="cw-cookie_icon" onClick={() => { setShowOptions(false); setShowBanner(true); }}>
						<div className="cw-cookie_icon-img w-embed">
							<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M12 22.0001C10.6167 22.0001 9.31667 21.7374 8.1 21.2121C6.88333 20.6868 5.825 19.9744 4.925 19.0751C4.025 18.1751 3.31267 17.1168 2.788 15.9001C2.26333 14.6834 2.00067 13.3834 2 12.0001C2 10.7501 2.24167 9.5251 2.725 8.3251C3.20833 7.1251 3.88333 6.0541 4.75 5.1121C5.61667 4.17077 6.65833 3.41243 7.875 2.8371C9.09167 2.26177 10.425 1.97443 11.875 1.9751C12.225 1.9751 12.5833 1.99177 12.95 2.0251C13.3167 2.05843 13.6917 2.11677 14.075 2.2001C13.925 2.9501 13.975 3.65843 14.225 4.3251C14.475 4.99177 14.85 5.54577 15.35 5.9871C15.85 6.4291 16.446 6.73343 17.138 6.9001C17.83 7.06677 18.5423 7.0251 19.275 6.7751C18.8417 7.75843 18.9043 8.7001 19.463 9.6001C20.0217 10.5001 20.8507 10.9668 21.95 11.0001C21.9667 11.1834 21.9793 11.3541 21.988 11.5121C21.9967 11.6701 22.0007 11.8411 22 12.0251C22 13.3918 21.7373 14.6791 21.212 15.8871C20.6867 17.0951 19.9743 18.1534 19.075 19.0621C18.175 19.9708 17.1167 20.6874 15.9 21.2121C14.6833 21.7368 13.3833 21.9994 12 22.0001ZM10.5 10.0001C10.9167 10.0001 11.271 9.8541 11.563 9.5621C11.855 9.2701 12.0007 8.9161 12 8.5001C12 8.08343 11.854 7.7291 11.562 7.4371C11.27 7.1451 10.916 6.99943 10.5 7.0001C10.0833 7.0001 9.729 7.1461 9.437 7.4381C9.145 7.7301 8.99933 8.0841 9 8.5001C9 8.91677 9.146 9.2711 9.438 9.5631C9.73 9.8551 10.084 10.0008 10.5 10.0001ZM8.5 15.0001C8.91667 15.0001 9.271 14.8541 9.563 14.5621C9.855 14.2701 10.0007 13.9161 10 13.5001C10 13.0834 9.854 12.7291 9.562 12.4371C9.27 12.1451 8.916 11.9994 8.5 12.0001C8.08333 12.0001 7.729 12.1461 7.437 12.4381C7.145 12.7301 6.99933 13.0841 7 13.5001C7 13.9168 7.146 14.2711 7.438 14.5631C7.73 14.8551 8.084 15.0008 8.5 15.0001ZM15 16.0001C15.2833 16.0001 15.521 15.9041 15.713 15.7121C15.905 15.5201 16.0007 15.2828 16 15.0001C16 14.7168 15.904 14.4791 15.712 14.2871C15.52 14.0951 15.2827 13.9994 15 14.0001C14.7167 14.0001 14.479 14.0961 14.287 14.2881C14.095 14.4801 13.9993 14.7174 14 15.0001C14 15.2834 14.096 15.5211 14.288 15.7131C14.48 15.9051 14.7173 16.0008 15 16.0001ZM12 20.0001C14.0333 20.0001 15.8377 19.3001 17.413 17.9001C18.9883 16.5001 19.8507 14.7168 20 12.5501C19.1667 12.1834 18.5123 11.6834 18.037 11.0501C17.5617 10.4168 17.241 9.70843 17.075 8.9251C15.7917 8.74177 14.6917 8.19177 13.775 7.2751C12.8583 6.35843 12.2917 5.25843 12.075 3.9751C10.7417 3.94177 9.57067 4.18343 8.562 4.7001C7.55333 5.21677 6.712 5.87943 6.038 6.6881C5.362 7.4961 4.853 8.3751 4.511 9.3251C4.169 10.2751 3.99867 11.1668 4 12.0001C4 14.2168 4.779 16.1044 6.337 17.6631C7.895 19.2218 9.78267 20.0008 12 20.0001Z" fill="black" />
								</svg>
							</div>
						</div>
				</div>
		</main>
	);
}


