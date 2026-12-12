window.ta = new class {
    identify() {}
    login() {}
    track() {}
    quick() {}
    logout() {}
    trackLink() {}
    userSet() {}
    userSetOnce() {}
    userAdd() {}
    userDel() {}
    setPageProperty() {}
    timeEvent() {}
    getDistinctId() {}
    getDeviceId() {}
};

let _global_ta_inited = false;

if(PnSDKConnector.platform != 'web') {
	Promise.all([PnSDK.get("config", null, false)]).then(values => {
		let static_config = values[0];

		// let config = values[1];

		if(static_config['ta_appid']) {
			PnSDK.log('[THINK] appid: ' + static_config['ta_appid'] + ', server url: ' + static_config['ta_server_url'] + '/sync_js');
			// 创建 SDK 配置对象
			var taconfig = {
				appId: static_config['ta_appid'],
				serverUrl: static_config['ta_server_url'] + '/sync_js',
				// mode: (config.privateTrackLog || '') == 'yes' ? 'debug' : '',
				// mode: 'debug',
				useAppTrack: true
			};

			// 将 SDK 实例赋给全局变量 ta，或者其他您指定的变量
			window.ta = thinkingdata;

			// 用配置对象初始化 SDK
			ta.init(taconfig);
			// ta.quick("autoTrack");
		}
	});
} else {
	_global_ta_inited = true;
}

function ta_init() {
	return new Promise((resolve, reject) => {		
		if(_global_ta_inited) {
			resolve();
			return;
		}

		Promise.all([PnSDK.get("config", null, false), PnSDK.params()]).then(values => {
			let static_config = values[0];
			let params = values[1];

			_global_ta_inited = true;
		
			// let config = values[1];
		
			if(!static_config['ta_appid']) {
				resolve();
				return;
			}

			window.ta.identify(params['guid'].replace(/-/g, ''));
			window.ta.setSuperProperties({ appid: params['appid'], gameid: params['appid'].toString().substring(0, 4), vname: params['vname'], vcode: params['vcode'], dev: params['dev'], channel: params['channel'], sdkver: params['sdkver']});
		
			PnSDK.log("[THINKING] TA DistinctId: " + window.ta.getDistinctId() + "  DeviceId: " + window.ta.getDeviceId());
			resolve();
		});
	});
}