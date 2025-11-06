sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "com/demo/b70sapui5app30/model/formatter",
    "sap/ui/export/Spreadsheet",
    "sap/ui/model/Sorter"
],
    function (Controller, Filter, formatter, Spreadsheet, Sorter) {
        "use strict";

        return Controller.extend("com.demo.b70sapui5app30.controller.View1", {
            f: formatter,
            onInit: function () {
                this.mGrpFunction = {
                    Skill: function (oContext) {
                        var skill = oContext.getProperty("Skill");
                        return {
                            key: skill,
                            text: skill
                        };
                    },
                    Desig: function (oContext) {
                        var desig = oContext.getProperty("Desig");
                        return {
                            key: desig,
                            text: desig
                        };
                    }

                };

            },
            onGo() {
                var aFilter = [];
                var aSorter = [];
                var empid = this.getView().byId("idIf4").getValue();
                var name = this.getView().byId("idIf4NVal").getValue();
                var desig = this.getView().byId("idIf4D").getSelectedKey();
                var desigBack = this.getView().byId("idIf4DBack").getSelectedKey();
                var skill = this.getView().byId("idIf4S").getSelectedKey();
                var salaryopr = this.getView().byId("idCBsal").getSelectedKey();
                var salary = this.getView().byId("idIf4Sl").getValue();
                var doj = this.getView().byId("idIf4Do").getDateValue();
                doj = formatter.formatDateWf(doj);

                if (empid !== "") {
                    aFilter.push(new Filter("Empid", "EQ", empid));
                }
                if (name !== "") {
                    aFilter.push(new Filter("Name", "EQ", name));
                }
                if (desig !== "") {
                    aFilter.push(new Filter("Desig", "EQ", desig));
                }
                if (skill !== "") {
                    aFilter.push(new Filter("Skill", "EQ", skill));
                }
                if (salary !== "") {
                    aFilter.push(new Filter("Salary", salaryopr, salary));
                }
                // if (doj !== null) {
                if (doj !== "") {
                    aFilter.push(new Filter("Doj", "EQ", doj));
                }
                if (desigBack !== "") {
                    aFilter.push(new Filter("Desig", "EQ", desigBack));
                }
                //Magical statement
                this.getView().byId("idTable1").getBinding("items").filter(aFilter);

                //Grouping goes first then sorting.
                var grpField = this.getView().byId("idCbGrp").getSelectedKey();
                var grpOrder = this.getView().byId("idRbG1").getSelectedIndex();
                if (grpField !== "" && grpOrder !== "") {
                    var vGroup = this.mGrpFunction[grpField];
                    aSorter.push(new Sorter(grpField, (grpOrder === 0) ? false : true, vGroup));
                }


                //sorting logic
                var sortField = this.getView().byId("idCbSort").getSelectedKey();
                var sortOrder = this.getView().byId("idRbG").getSelectedIndex();
                // if (sortOrder === 0) {
                //     sortOrder = false;
                // } else {
                //     sortOrder = true;
                // }
                //teranary operation instead of if cond....
                sortOrder = (sortOrder === 0) ? false : true;

                if (sortField !== "" && sortOrder !== "") {
                    aSorter.push(new Sorter(sortField, sortOrder))
                }
                this.getView().byId("idTable1").getBinding("items").sort(aSorter);
            },
            onReject() {
                this.getView().byId("idIf4").setValue("");
                this.getView().byId("idIf4NVal").setValue("");
                this.getView().byId("idIf4D").setSelectedKey("");
                this.getView().byId("idIf4S").setSelectedKey("");
                this.getView().byId("idIf4Sl").setValue("");
                this.getView().byId("idIf4Do").setDateValue(null);
                this.getView().byId("idIf4DBack").setValue("");
                this.getView().byId("idCBsal").setSelectedKey("EQ");
                this.getView().byId("idRbG").setSelectedIndex(-1);
                this.getView().byId("idCbSort").setSelectedKey("");
                this.getView().byId("idRbG1").setSelectedIndex(-1);
                this.getView().byId("idCbGrp").setSelectedKey("");
                this.getView().byId("idTable1").getBinding("items").filter([]);
                this.getView().byId("idTable1").getBinding("items").sort([]);
            },
            onPressRow(oEvent) {
                var empId = oEvent.getSource().getBindingContext().getProperty("Empid");
                // this.getView().byId("idSF1").bindElement("/EmployeeSet('" + empid + "')");
                this.getOwnerComponent().getRouter().navTo("RouteView2", {
                    key: empId
                });
            },
            onCemp(){
                this.getOwnerComponent().getRouter().navTo("RouteView2", {
                    key: "newemp"
                });
            },
            //Reusable code for Excel
            onExl() {
                var aCols, oRowBinding, oSettings, oSheet;
                oRowBinding = this.getView().byId("idTable1").getBinding('items');
                //place your table columns and odata properties
                aCols = [
                    {
                        label: 'Employee ID',
                        property: 'Empid'
                    },
                    {
                        label: 'Employee Name',
                        property: 'Name'
                    },
                    {
                        label: 'Employee Desig',
                        property: 'Desig'
                    },
                    {
                        label: 'Employee Skill',
                        property: 'Skill'
                    },
                    {
                        label: 'Employee Phone',
                        property: 'Phone'
                    },
                    {
                        label: 'Employee Email',
                        property: 'Email'
                    },
                    {
                        label: 'Employee Salary',
                        property: 'Salary',
                        type: 'Number',
                        delimiter: true,
                        scale: 2
                    },
                    {
                        label: 'Employee Date of Joining',
                        property: 'Doj',
                        type: 'Date',
                        format: 'dd-MM-yyyy'
                    },
                    {
                        label: 'Employee Rating',
                        property: 'Rating'
                    },
                    {
                        label: 'Employee Status',
                        property: 'Status'
                    }
                ];
                oSettings = {
                    workbook: {
                        columns: aCols
                    },
                    dataSource: oRowBinding,
                    fileName: 'Employees.xlsx',
                    worker: true
                };
                oSheet = new Spreadsheet(oSettings);
                oSheet.build().finally(function () {
                    oSheet.destroy();
                });
            }
        });
    });
