sap.ui.define([

], function () {
    "use strict";

    return {
        formatName: function (Name) {
            return "Mr." + Name;
        },
        colorSkill(Skill) {
            if (Skill === "SAP UI5") {
                return "Error";
            } else if (Skill === "ABAP") {
                return "Success";
            }
        },
        colorStatus(Status) {
            if (Status === "CONTRACT") {
                return "Error";
            } else if (Status === "PERMINANT") {
                return "Success";
            }
        },
        formatDate: function (Doj) {
            var oDateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "dd-MM-yyyy"
            }, sap.ui.getCore().getConfiguration().getLocale());
            return oDateFormat.format(Doj);
        },
        formatDateWf: function (Doj) {
            var oDateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyy-MM-dd"
            }, sap.ui.getCore().getConfiguration().getLocale());
            return oDateFormat.format(Doj);
        },
        formatDateForCnU(Doj) {
            var oDateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyy-MM-ddT00:00:00"
            }, sap.ui.getCore().getConfiguration().getLocale());
            return oDateFormat.format(Doj);
        }
    }
});