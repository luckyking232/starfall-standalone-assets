!function (f, b, e, v, n, t, s) {
	if (f.fbq) return; n = f.fbq = function () {
		n.callMethod ?
		n.callMethod.apply(n, arguments) : n.queue.push(arguments)
	};
	if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
	n.queue = []; t = b.createElement(e); t.async = !0;
	t.src = v; s = b.getElementsByTagName(e)[0];
	s.parentNode.insertBefore(t, s)
}(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

class FBQAgent {

	init(facebook_pixel) {

		if(facebook_pixel) {
			fbq('init', facebook_pixel);// '957806945087966'
			fbq('track', 'CompleteRegistration');

			PnSDK.log("fbq init");
			this.inited = true;
	
			// $('html').append('<noscript><img height="1" width="1" style="display:none"src="https://www.facebook.com/tr?id=' + config.facebook_pixel + '&ev=PageView&noscript=1" /></noscript>');
			// document.write('<noscript><img height="1" width="1" style="display:none"src="https://www.facebook.com/tr?id=' + config.facebook_pixel + '&ev=PageView&noscript=1" /></noscript>');	
		}
	}

	trackPurchase(price, currency) {
		// PnFBQ.trackPurchase(1.00, 'USD');
		if(!this.inited) {
			fbq('track', 'Purchase', {currency: currency, value: price});
		}
	}

	CompleteRegistration() {
		if(!this.inited) {
			PnSDK.log("fbq track CompleteRegistration");
			fbq('track', 'CompleteRegistration');
		}
	}
}

let PnFBQ = new FBQAgent();