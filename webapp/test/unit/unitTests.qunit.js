/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/demo/b70sapui5app30/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
