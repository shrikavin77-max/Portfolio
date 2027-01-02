# Connection Hub setup

1. Use [Web3Forms](https://web3forms.com/) to request a form access key for the intended recipient. Complete verification in that inbox and confirm the destination in the provider dashboard.
2. Copy .env.example to .env.local. Set VITE_WEB3FORMS_ACCESS_KEY to the public form key only. Vite exposes VITE_ variables in the compiled site. Never include SMTP passwords or privileged credentials.
3. Enable spam checks in the provider settings where available. The review step loads [Web3Forms hCaptcha](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha) on request using its documented free-plan site key. Check plan compatibility before release. A checked bot trap also blocks submission.
4. Restart development or rebuild the static site. For Pages provide the same variables during build. The adapter posts JSON to https://api.web3forms.com/submit with an enquiry-specific subject. The [email field supplies reply-to](https://docs.web3forms.com/getting-started/customizations/custom-reply-to).
5. Run node tests/business.mjs with Playwright Chromium installed. The browser intercepts provider and CAPTCHA requests. Only with separate owner approval should you send a real test, inspect the inbox and verify Reply. Provider acceptance does not establish receipt.

Without a key visitors can review, copy and open an email draft. Long drafts may exceed mail app URL limits. Set VITE_CALENDLY_URL to a verified HTTPS event link on calendly.com if desired. The link leaves the site on click. No scheduler script loads here.
