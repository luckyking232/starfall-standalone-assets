window.sdk = new class {
	constructor() {
		this.gameID = "";
		this.iconVisible = true;
		this.privacyVisible = true;
	}

    autoShowTerm(action) {
		return new Promise((resolve, reject) => {
			// resolve(); return; // 跳过隐私政策
			if(!window.sdk.privacyVisible) {
				resolve();
				return;
			}
			
			Promise.all([PnSDK.get('term', '', true)]).then(data => {
				let last_term = data[0];
				let params = PnSDKCommon.global.params;
				let term = params['term'];

				if(last_term == '__PREDEFINED_TERM__')  {
					PnSDK.save('term', params['term'], true);
					resolve();

					return;
				}

				if ((typeof term != 'undefined') && last_term != term) {
					PnSDK.save('privateEXITFlag', false, true);

					if(!action){
						action = '';
					}
					
					PnSDK.log("Term MD5 " + last_term + " != " + term);
					window.sdk.showTermDialog();
					
					// PnSDK.exclusiveOpen(host + "/pages/term?back=close&appid=" + encodeURIComponent(params['appid']) + "&l=" + encodeURIComponent(params['l']) + '&action=' + encodeURIComponent(action) + '&t=' + encodeURIComponent(term) + '&n=' + encodeURIComponent(window.name), '302');					
					if(PnSDKConnector.platform == 'web') {
						let listener = window.addEventListener('message', function (event) {
							if(event.data.pin == 'PnSDK-Promise' && event.data.action == 'PnSDK-Term-Resolve') {							
								window.removeEventListener('message', listener);
								resolve();
							}
						});
					}
					return;
				}

				resolve();
			});
		});
	}

	Init() {
		let term_method = '';
		if(PnSDKCommon.global){
			term_method = PnSDKCommon.global.local_config['term_method'] || '';
		}
		
		if(term_method == 'none') {
			this.privacyVisible = false;
		}

		this.gameID = PnSDKCommon.global.params['appid'].toString().substring(0, 4);
		// if( this.gameID == '2079' || this.gameID == 'x2000') {
			if(PnSDKCommon.global.params['appid'] == '2079011') {
				this.privacyVisible = false;
				this.iconVisible = false;
			}
		// }

		// if(PnSDKCommon.global.params['appid'] == '2060100' || PnSDKCommon.global.params['appid'] == '2060101' || PnSDKCommon.global.params['appid'] == '2060102') {

		// 	var link = document.createElement("link");
		// 	link.href = PnSDKConnector.env.assetURL + 'html/css/style_sidebar.css' + PnSDKConnector.env.version;
		// 	link.rel = "stylesheet";
		// 	link.id = 'pnsdk_style_sidebar';

		// 	document.body.appendChild(link);
		// }
	}

	UIfineTuning() {
		window.sdk.setIconVisible(this.iconVisible);
		window.sdk.setPrivacyVisible(this.privacyVisible);
	}

	setIconVisible(visible) {
		PnSDK.log('setIconVisible', visible);
		this.iconVisible = visible;
		if(visible) {
			$('.login-box .title img').show();
			// $('.title img,.btn-box .clause').show();
		} else {
			$('.login-box .title img').hide();
			// $('.title img,.btn-box .clause').hide()
		}
	}

	setPrivacyVisible(visible) {
		PnSDK.log('setPrivacyVisible', visible);
		this.privacyVisible = visible;
		if(visible) {
			$('.btn-box .clause').show();
			// $('.login-box .title img,.btn-box .clause').show();
		} else {
			$('.btn-box .clause').hide();
			// $('.login-box .title img,.btn-box .clause').hide();
		}
	}

	showTermDialog() {
		if(!window.sdk.privacyVisible) {
			return;
		}
		
		if(PnSDKConnector.platform == 'web') {
			// PnSDK.exclusiveOpen('../assets/html/pages/term.html?' + PnSDKConnector.env.version + '&n=' + encodeURIComponent(window.name), 302);
			let host = PnSDKConnector.env.assetURL;
			if(PnSDKConnector.env.assetURL == '../../../assets/') {
				host = 'http://p4.local.com/static/assets/';
			} else {
				host = PnSDKConnector.env.assetURL;
			}

			if(PnSDKCommon.isCN()) {
				PnSDK.exclusiveOpen(host + 'html/pages/term_cn.html?' + PnSDKConnector.env.version + '&n=' + encodeURIComponent(window.name), 302);
			} else {
				PnSDK.exclusiveOpen(host + 'html/pages/term.html?' + PnSDKConnector.env.version + '&n=' + encodeURIComponent(window.name), 302);
			}
		} else {
			if(PnSDKCommon.isCN()) {
				PnSDK.openPage("term_cn", 302)
			} else {
				PnSDK.openPage("term", 302)
			}
		}
	}

};