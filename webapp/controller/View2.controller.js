sap.ui.define(
    [
        "sap/ui/core/mvc/Controller",
        "com/demo/b70sapui5app30/model/formatter",
        "sap/m/MessageBox"
    ],
    function (Controller, formatter, MessageBox) {
        "use strict";

        return Controller.extend("com.demo.b70sapui5app30.controller.View2", {
            f: formatter,
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute("RouteView2").attachPatternMatched(this.onPatternMatched, this);
            },
            onPatternMatched(oEvent) {
                var empid = oEvent.getParameter("arguments").key
                if (empid === "newemp") {
                    this.mode = "create";
                    this.getView().unbindElement();
                    this.handleBtnVisibility(this.mode);
                } else {
                    this.mode = "display";
                    this.handleBtnVisibility(this.mode);
                    this.getView().bindElement("/EmployeeSet('" + empid + "')");
                }

                this.loadFragment(this.mode);

                // var fragment = loadCorrespondingFrag(empid);
                // this.getView().byId("idPanl").addContent(fragment);
                // this.getView().byId("idPanl").destroyContent();
                // this.getView().byId("idPanl").addContent(this.loadCorrespondingFrag(empid));
            },
            loadFragment(mode) {
                this.getView().byId("idPanl").removeAllContent();
                if (mode === "create" || mode === "edit") {
                    if (mode === "create") {
                        this.cancel = "createCancel";
                    }
                    else {
                        this.cancel = "editCancel";
                    }
                    if (!this.editfrag) {
                        this.editfrag = sap.ui.xmlfragment(this.getView().getId(), "com.demo.b70sapui5app30.view.EmpEdit", this);
                    }
                    this.getView().byId("idPanl").addContent(this.editfrag)
                }
                else if (mode === "display") {
                    if (!this.displayfrag) {
                        this.displayfrag = sap.ui.xmlfragment(this.getView().getId(), "com.demo.b70sapui5app30.view.EmpDisplay", this);
                    }
                    this.getView().byId("idPanl").addContent(this.displayfrag)
                }
            },
            handleBtnVisibility(mode) {
                this.getView().byId("idbtn1").setVisible(false);
                this.getView().byId("idbtn2").setVisible(false);
                this.getView().byId("idbtn3").setVisible(false);
                this.getView().byId("idbtn4").setVisible(false);
                this.getView().byId("idbtn5").setVisible(false);
                if (mode === "create") {
                    this.getView().byId("idbtn4").setVisible(true);
                    this.getView().byId("idbtn5").setVisible(true);
                }
                else if (mode === "display") {
                    this.getView().byId("idbtn1").setVisible(true);
                    this.getView().byId("idbtn2").setVisible(true);
                } else if (mode === "edit") {
                    this.getView().byId("idbtn4").setVisible(true);
                    this.getView().byId("idbtn5").setVisible(true);
                }
            },

            onNavBack() {
                history.go(-1);
            },
            onSave() {
                var empid = this.getView().byId("idIpE1").getValue();
                var name = this.getView().byId("idIpN1").getValue();
                var desig = this.getView().byId("idIpD1").getValue();
                var skill = this.getView().byId("idIpS1").getValue();
                var email = this.getView().byId("idIpEm1").getValue();
                var phone = this.getView().byId("idIpP1").getValue();
                var salary = this.getView().byId("idIpSl1").getValue();
                var doj = this.getView().byId("idIpDo1").getDateValue();
                var status = this.getView().byId("idIpSt1").getValue();
                var rating = this.getView().byId("idIpR1").getValue();

                doj = formatter.formatDateForCnU(doj);

                var data = {
                    Empid: empid,
                    Name: name,
                    Desig: desig,
                    Skill: skill,
                    Email: email,
                    Phone: phone,
                    Salary: salary,
                    Doj: doj,
                    Status: status,
                    Rating: rating,
                };
                var oModel = this.getOwnerComponent().getModel();
                if (this.mode === "create") {
                    oModel.create("/EmployeeSet", data, {
                        success(req, res) {
                            MessageBox.success("New Employee created successfully");
                        },
                        error(oError) {
                            // MessageBox.error("oops Some error occurred!!");
                            MessageBox.error(JSON.parse(oError.responseText).error.message.value);
                        }
                    });
                }
                else if (this.mode === "edit") {
                    oModel.update("/EmployeeSet('" + empid + "')", data, {
                        success(res) {
                            MessageBox.success("New Employee updated successfully");
                        },
                        error(oError) {
                            // MessageBox.error("oops Some error occurred!!");
                            MessageBox.error(JSON.parse(oError.responseText).error.message.value);
                        }
                    });
                }

            },
            onEdit() {
                this.mode = "edit";
                this.handleBtnVisibility(this.mode);
                this.loadFragment(this.mode);
            },
            onCanc() {
                if (this.cancel === "createCancel") {
                    this.getView().byId("idIpE1").setValue("");
                    this.getView().byId("idIpN1").setValue("");
                    this.getView().byId("idIpD1").setValue("");
                    this.getView().byId("idIpS1").setValue("");
                    this.getView().byId("idIpEm1").setValue("");
                    this.getView().byId("idIpP1").setValue("");
                    this.getView().byId("idIpSl1").setValue("");
                    this.getView().byId("idIpDo1").setDateValue();
                    this.getView().byId("idIpSt1").setValue("");
                    this.getView().byId("idIpR1").setValue(0);

                    this.getView().unbindElement();
                    // this.getView().byId("idPanl").destroyContent();
                    this.mode = "create"
                }
                else if (this.cancel === "editCancel") {
                    this.mode = "display"
                }
                this.handleBtnVisibility(this.mode);
                this.loadFragment(this.mode);
            },
            onDelete() {
                var empid = this.getView().getBindingContext().getProperty("Empid");
                var oModel = this.getOwnerComponent().getModel();

                oModel.remove("/EmployeeSet('" + empid + "')", {
                    success(res) {
                        MessageBox.success("Employee details deleted successfully");
                        this.getOwnerComponent().getRouter().navTo("RouteView1");
                    },
                    error(oError) {
                        // MessageBox.error("oops Some error occurred!!");
                        MessageBox.error(JSON.parse(oError.responseText).error.message.value);
                    }
                });
            }

            // loadCorrespondingFrag(empid) {
            //     this.fragment = undefined;

            //     if (empid === "newemp") {
            //         if (!this.fragment) {

            //             this.fragment = sap.ui.xmlfragment(this.getView().getId(), "com.demo.b70sapui5app30.view.EmpEdit", this);
            //             this.getView().addDependent();
            //         }
            //     } else {
            //         // this.getView().byId("idSF1").bindElement("/EmployeeSet('"+ empid +"')");
            //         this.getView().bindElement("/EmployeeSet('" + empid + "')");
            //         if (!this.fragment) {
            //             this.fragment = sap.ui.xmlfragment(this.getView().getId(), "com.demo.b70sapui5app30.view.EmpDisplay", this);
            //             this.getView().addDependent();
            //         }
            //     }
            //     return this.fragment;
            // }

        });
    }
);