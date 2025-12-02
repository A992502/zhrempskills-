
var itemno = 10, oJsonArrayPSMaterial = [];
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, ODataModel, MessageToast, MessageBox, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("zhrempskills.controller.Create", {
        onInit: function () {
            gListView = this.getView();
            this._oView = this.getView();
            var that = this;
            this._oComponent = sap.ui.component(sap.ui.core.Component.getOwnerIdFor(gListView));
            var oModel = new ODataModel("/sap/opu/odata/sap/ZMASTER_ODATA_SRV/");
            this.getView().setModel(oModel);
            // oJsonArrayPSMaterial = {
            //     "ztrainneritem": []
            // }
            // this.oJsonModelPSMaterial.setData(oJsonArrayPSMaterial);
            this.LicenseCatDD();
            this.RefresherDD();
            this.ValidDD();
        },
        ValidDD: function () {
            var that = this;
            var Data = [{

                Key: "",
                Text: ""
            }, {
                Key: "Valid",
                Text: "Valid"
            }, {
                Key: "InValid",
                Text: "InValid"
            }];
            var oModel = new sap.ui.model.json.JSONModel();
            oModel.setData(Data);
            this._oComponent.setModel(oModel, "ValidDD");
        },
        RefresherDD: function () {
            var that = this;
            var Data = [{
                Key: "MEWP",
                Text: "MEWP"
            }, {
                Key: "Induction",
                Text: "Induction"
            }, {
                Key: "Fire Warden",
                Text: "Fire Warden"
            }, {
                Key: "Fire Truck",
                Text: "Fire Truck"
            }, {
                Key: "First Aid",
                Text: "First Aid"
            }, {
                Key: "Mobile Crane",
                Text: "Mobile Crane"
            }, {
                Key: "Hatch Man",
                Text: "Hatch Man"
            }, {
                Key: "Tally Clerk",
                Text: "Tally Clerk"
            }, {
                Key: "Fire Trailer",
                Text: "Fire Trailer"
            }, {
                Key: "Man Truck Hiab",
                Text: "Man Truck Hiab"
            }, {
                Key: "Manual Handling Training",
                Text: "Manual Handling Training"
            }, {
                Key: "Ship Crane",
                Text: "Ship Crane"
            }, {
                Key: "QC",
                Text: "QC"
            }, {
                Key: "MHC",
                Text: "MHC"
            }, {
                Key: "ZPMC RTG",
                Text: "ZPMC RTG"
            }, {
                Key: "Liebh RTG",
                Text: "Liebh RTG"
            }, {
                Key: "RS",
                Text: "RS"
            }, {
                Key: "ECH",
                Text: "ECH"
            }, {
                Key: "TM",
                Text: "TM"
            }, {
                Key: "SFL",
                Text: "SFL"
            }, {
                Key: "Lash",
                Text: "Lash"
            }, {
                Key: "Bus",
                Text: "Bus"
            }, {
                Key: "BFL ",
                Text: " Big Forklift "
            }, {
                Key: "TL ",
                Text: "Top Loader "
            }];
            var oModel = new sap.ui.model.json.JSONModel();
            oModel.setData(Data);
            this._oComponent.setModel(oModel, "RefresherDD");
        },
        LicenseCatDD: function () {
            var that = this;
            var Data = [{
                Key: "01",
                Text: "Motorcycle"
            }, {
                Key: "02",
                Text: "Light Motor Vehicle"
            }, {
                Key: "03",
                Text: "Heavy Tractor"
            }, {
                Key: "04",
                Text: "Bus"
            }, {
                Key: "05",
                Text: "Light Bus / Light Trailer"
            }, {
                Key: "06",
                Text: "Heavy Trailer"
            }, {
                Key: "07",
                Text: "Light Tractor (Forklift)"
            }];
            var oModel = new sap.ui.model.json.JSONModel();
            oModel.setData(Data);
            this._oComponent.setModel(oModel, "LicenseCatDD");
        },
        onEmployeeIDChange: function (oEvent) {
            var EmpId = this.getView().byId("employeeIDInput").getValue();
            if (EmpId) {
                var oModel = this.getView().getModel();
                var aFilters = [];
                var oFilter = new Filter("EmpId", FilterOperator.EQ, EmpId);
                aFilters.push(oFilter);
                oModel.read("/ztrainner_mdSet", {
                    filters: aFilters,
                    urlParameters: {
                        "$select": "EmpName,TrainingLoc,JoiningDate,Nationality,Desingation,Department,Terminal,Notes,Status,Induction,FireWarden,SchedTrainEquip,SchedTrainStartdate,SchedTrainExpirydate"
                    },
                    success: function (oData) {
                        console.log("Success:", oData);
                        var oEmpModel = new JSONModel(oData.results);
                        this.getView().setModel(oEmpModel, "empData");
                        if (oData.results.length > 0) {
                            this.setheaderdata(oData.results[0]);
                            // MessageToast.show("Employee data fetched successfully!");
                        } else {
                            MessageToast.show("No employee found with the given ID.");
                        }
                    }.bind(this),
                    error: function (oError) {
                        MessageToast.show("Error fetching employee data");
                    }
                });

            } else {
                MessageToast.show("Please enter a valid Employee ID.");
            }
        },
        setheaderdata: function (employeeData) {
            var that = this;
            // var employeeData = oData.results[0];
            this.getView().byId("EmployeenameInput").setValue(employeeData.EmpName);
            this.getView().byId("TerminalComboBox1").setValue(employeeData.Status);
            // this.getView().byId("LicenseCategoryComboBox").setSelectedKeys(employeeData.LicenseCat);
            // this.getView().byId("RefresherComboBox").setSelectedKey(employeeData.Refresher);
            this.getView().byId("TerminalComboBox").setSelectedKey(employeeData.Terminal);
            var joiningDate = new Date(employeeData.JoiningDate);
            this.getView().byId("joiningDatePicker").setDateValue(joiningDate);
            this.getView().byId("nationalityInput").setValue(employeeData.Nationality);
            this.getView().byId("designationInput").setValue(employeeData.Desingation);
            this.getView().byId("departmentInput").setValue(employeeData.Department);
            // var fireturck = new Date(employeeData.FireTruck)
            // this.getView().byId("fireTruckInput").setDateValue(fireturck);
            // var firewarder = new Date(employeeData.FireWarden)
            // this.getView().byId("fireWardenInput").setDateValue(firewarder);
            var Induction = new Date(employeeData.Induction)
            this.getView().byId("dataPickerStartDate1").setDateValue(Induction);
            this.getView().byId("notesTextArea").setValue(employeeData.Notes);
            this.getView().byId("TerminalComboBox").setValue(employeeData.Terminal);
            var SchedTrainStartdate = new Date(employeeData.SchedTrainStartdate)
            this.getView().byId("dataPickerScheduledStartDate").setDateValue(SchedTrainStartdate);
            var SchedTrainExpirydate = new Date(employeeData.SchedTrainExpirydate)
            this.getView().byId("dataPickerScheduledExpiryDate").setDateValue(SchedTrainExpirydate);
            this.getView().byId("InputSchedule").setValue(employeeData.SchedTrainEquip)
            // this.getView().byId("TerminalComboBox").setValue(employeeData.SchedTrainEquip)
            this.licequdata();
        },
        setItemdata: function () {
            var oView = gListView;
            var EmpId = this.getView().byId("employeeIDInput").getValue();
            if (EmpId) {
                var oModel = this.getView().getModel();
                var aFilters = [];
                var oFilter = new Filter("EmpId", FilterOperator.EQ, EmpId);
                aFilters.push(oFilter);
                oModel.read("/ztrainner_itemSet", {
                    filters: aFilters,
                    success: function (oData) {
                        console.log("Success:", oData);
                        var lineitems = oData.results;
                        lineitems.forEach(function (item, idx) {

                            // if (item.EndDate) {
                            //     const parts = new Date(item.EndDate);
                            //     const month = String(parts.getMonth() + 1).padStart(2, '0');
                            //     const day = String(parts.getDate()).padStart(2, '0');
                            //     const year = parts.getFullYear();
                            //     item.EndDate = `${year}-${month}-${day}`; // Format: dd-MM-yyyy
                            //     oView.getModel("ztrainneritem").setProperty(`/results/${idx}/EndDate`, item.EndDate);
                            // }

                            //    else if (item.StartDate) {
                            //         const parts = new Date(item.StartDate);
                            //         const month = String(parts.getMonth() + 1).padStart(2, '0');
                            //         const day = String(parts.getDate()).padStart(2, '0');
                            //         const year = parts.getFullYear();
                            //         var startdate = `${year}-${month}-${day}`; // Format: dd-MM-yyyy
                            //         // oView.getModel("ztrainneritem").setProperty(`/${idx}/StartDate`, item.StartDate);

                            //         oView.getModel("ztrainneritem").setProperty(`/results/${idx}/StartDate`, startdate);
                            //     }

                        });
                        // lineitems.forEach(function (item) {
                        //     if (item.EndDate) {  // Only process if endDate exists
                        //         var parts = new Date(item.EndDate);
                        //         var month = parts.getMonth() + 1;
                        //         var day = parts.getDate();
                        //         var year = parts.getFullYear();
                        //         item.EndDate = month + "/" + day + "/" + year; // "Nov 07, 2025"
                        //          oView.getModel("ztrainneritem").setProperty( + "/EndDate", Equiment);
                        //     }
                        //     if (item.StartDate) {  // Only process if endDate exists
                        //         var parts = new Date(item.StartDate);
                        //         var month = parts.getMonth() + 1;
                        //         var day = parts.getDate();
                        //         var year = parts.getFullYear();
                        //         item.StartDate = month + "/" + day + "/" + year; // "Nov 07, 2025"
                        //     }
                        // });

                        var oEmpModel = new JSONModel(lineitems);
                        gListView.setModel(oEmpModel, "ztrainneritem");
                        MessageToast.show("Employee data fetched successfully!");
                    },
                    error: function (oError) {
                        MessageToast.show("Error fetching employee data");
                    }
                });
            }
        },
        licequdata: function () {
            var that = this;
            var EmpId = this.getView().byId("employeeIDInput").getValue();
            if (EmpId) {
                var oModel = this.getView().getModel();
                var aFilters = [];
                var oFilter = new Filter("EmpId", FilterOperator.EQ, EmpId);
                aFilters.push(oFilter);
                oModel.read("/TrainerEmpLicenseSet", {
                    filters: aFilters,
                    success: function (oData) {
                        var employeeData = oData.results[0];
                        // this.getView().byId("EmployeenameInput").setValue(employeeData.EmpName);
                        var LICSTARTDATE = new Date(employeeData.LICSTARTDATE);
                        gListView.byId("dataPickerStartDate").setDateValue(LICSTARTDATE);
                        var LICEXPIRYDATE = new Date(employeeData.LICEXPIRYDATE);
                        gListView.byId("dataPickerExpiryDate").setDateValue(LICEXPIRYDATE);
                        var oResults = oData.results;
                        // Clean and extract only valid key and text
                        var uniqueResults = [];
                        var seen = new Set();
                        oResults.forEach(function (item) {
                            // Extract only the first two characters as key
                            var key = item.LICEQUIP.substring(0, 2).trim();  // "01", "02"
                            var text = item.LicenseCategoryText.trim();      // "Motorcycle", "Light Motor Vehicle"
                            if (!seen.has(key)) {
                                seen.add(key);
                                uniqueResults.push({
                                    LICEQUIP: key,
                                    // LicenseCategoryText: text
                                });
                            }
                        });
                        // var oModel = new sap.ui.model.json.JSONModel({ LicenseList: uniqueResults });
                        // this.getView().setModel(oModel);

                        var aSelectedKeys = uniqueResults.map(function (item) {
                            return item.LICEQUIP;
                        });
                        gListView.byId("LicenseCategoryComboBox").setSelectedKeys(aSelectedKeys)
                        that.setItemdata();
                    },

                    error: function (oError) {
                        MessageToast.show("Error fetching employee data");
                    }
                });
            }
        },
        onClear: function () {
            var oView = this.getView();
            var inputIds = [
                "employeeIDInput",
                "EmployeenameInput",
                "designationInput",
                "TrainingLocationComboBox",
                "LicenseCategoryComboBox",
                "RefresherComboBox",
                "TerminalComboBox",
                "licenceInput",
                "inductionInput",
                "departmentInput",
                "fireTruckInput",
                "fireWardenInput",
                "joiningDatePicker",
                "nationalityInput",
                "terminalInput",
                "availabilityTimePicker",
                "notesTextArea",
                "InputEquipment",
                "dataPickerStartDate",
                "dataPickerExpiryDate",
                "InputRequiredEquipment",
                "dataPickerRequiredStartDate",
                "dataPickerRequiredExpiryDate",
                "InputCompletedEquipment",
                "dataPickerCompletedStartDate",
                "dataPickerCompletedExpiryDate",
                "InputSchedule",
                "dataPickerScheduledStartDate",
                "dataPickerScheduledExpiryDate"
            ];

            for (var i = 0; i < inputIds.length; i++) {
                var oInput = oView.byId(inputIds[i]);
                if (oInput) {
                    if (oInput.setValue) {
                        oInput.setValue("");
                    } else if (oInput.setDateValue) {
                        oInput.setDateValue(null);
                    } else if (oInput.setSelectedKey) {
                        oInput.setSelectedKey("");
                    } else if (oInput.setValueState) {
                        oInput.setValueState(sap.ui.core.ValueState.None);
                    }
                }
            }
        },
        onSave: function () {
            var oView = this.getView();
            var oModel = oView.getModel();
            var oJoiningDate = oView.byId("joiningDatePicker").getDateValue();
            var sJoiningDate = oJoiningDate ? oJoiningDate.toISOString().split('.')[0] : null;
            var ofirewarden = oView.byId("fireWardenInput").getDateValue();
            var sofirewarden = ofirewarden ? ofirewarden.toISOString().split('.')[0] : null;
            var ofiretruck = oView.byId("fireTruckInput").getDateValue();
            var sofiretruck = ofiretruck ? ofiretruck.toISOString().split('.')[0] : null;
            var oAvailOfTrainee = oView.byId("availabilityTimePicker").getValue();
            var sAvailOfTrainee = oAvailOfTrainee ? "PT" + oAvailOfTrainee.split(":")[0] + "H" + oAvailOfTrainee.split(":")[1] + "M" : "PT00H00M";
            var empData = {
                EmpId: oView.byId("employeeIDInput").getValue(),
                EmpName: oView.byId("EmployeenameInput").getValue(),
                Desingation: oView.byId("designationInput").getValue(),
                TrainingLoc: oView.byId("TrainingLocationComboBox").getSelectedKey(),
                LicenseCat: oView.byId("LicenseCategoryComboBox").getSelectedKeys(),
                Refresher: oView.byId("RefresherComboBox").getSelectedKey(),
                // Induction: oView.byId("inductionInput").getValue(),
                Induction: oView.byId("inductionInput").getDateValue() ? oView.byId("inductionInput").getDateValue().toISOString().split('.')[0] : null,
                Department: oView.byId("departmentInput").getValue(),
                // FireTruck: oView.byId("fireTruckInput").getValue(),
                // FireWarden: oView.byId("fireWardenInput").getValue(),
                FireWarden: sofirewarden,
                FireTruck: sofiretruck,
                JoiningDate: sJoiningDate,
                Nationality: oView.byId("nationalityInput").getValue(),
                Terminal: oView.byId("TerminalComboBox").getSelectedKey(),
                AvailOfTrainee: sAvailOfTrainee,
                Notes: oView.byId("notesTextArea").getValue(),
                LicEquip: oView.byId("InputEquipment").getValue(),
                LicEquipStartdate: oView.byId("dataPickerStartDate").getDateValue() ? oView.byId("dataPickerStartDate").getDateValue().toISOString().split('.')[0] : null,
                LicEquipExpirydate: oView.byId("dataPickerExpiryDate").getDateValue() ? oView.byId("dataPickerExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                LicAttach: "",
                RefReqEquip: oView.byId("InputRequiredEquipment").getValue(),
                RefReqStartdate: oView.byId("dataPickerRequiredStartDate").getDateValue() ? oView.byId("dataPickerRequiredStartDate").getDateValue().toISOString().split('.')[0] : null,
                RefReqExpirydate: oView.byId("dataPickerRequiredExpiryDate").getDateValue() ? oView.byId("dataPickerRequiredExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                RefReqAttach: "",
                RefCompEquip: oView.byId("InputCompletedEquipment").getValue(),
                RefCompStartdate: oView.byId("dataPickerCompletedStartDate").getDateValue() ? oView.byId("dataPickerCompletedStartDate").getDateValue().toISOString().split('.')[0] : null,
                RefCompExpirydate: oView.byId("dataPickerCompletedExpiryDate").getDateValue() ? oView.byId("dataPickerCompletedExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                RefCompAttach: "",
                SchedTrainEquip: oView.byId("InputSchedule").getValue(),
                SchedTrainStartdate: oView.byId("dataPickerScheduledStartDate").getDateValue() ? oView.byId("dataPickerScheduledStartDate").getDateValue().toISOString().split('.')[0] : null,
                SchedTrainExpirydate: oView.byId("dataPickerScheduledExpiryDate").getDateValue() ? oView.byId("dataPickerScheduledExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                Status: oView.byId("TerminalComboBox1").getSelectedKey()
            };
            oModel.create("/ztrainner_mdSet", empData, {
                success: function (oData) {
                    MessageToast.show("Data saved successfully!");
                },
                error: function (oError) {
                    MessageBox.error("Error while saving data: " + oError.message);
                }
            });
        },
        fnAdd: function (oEvent) {
            var oView = this.getView();
            // var table = oView.byId("idProductsTable");
            // var counter = table.mAggregations.items.length + 1;
            // counter = +counter;
            // var item = itemno * counter;
            if (oJsonArrayPSMaterial.length === 0) {
                oJsonArrayPSMaterial = oView.getModel("ztrainneritem").getProperty("/");
            }
            var refesher = oView.getModel("RefresherDD").getData();
            var key = oView.byId("newRefresherComboBox").setSelectedKey(refesher[0].Key)
            oJsonArrayPSMaterial.push({
                "ItemNo": "",
                "EmpId": oView.byId("employeeIDInput").getValue(),
                "EmpName": oView.byId("EmployeenameInput").getValue(),
                "EndDate": "",
                "StartDate": "",
                "CompDate": "",
                "Equiment": key,
                "TStatus": ""
            });
            oView.getModel("ztrainneritem").setData(oJsonArrayPSMaterial);
            this.setItemNo();
        },
        OnChangeRefresher: function (oEvent) {
            var oView = this.getView();
            // var oSelect = oView.byId("newRefresherComboBox");
            // var key = oSelect.getSelectedKey(); // make sure this is not empty
            var key = oEvent.getSource().getSelectedKey();
            var oBindingContext = oEvent.getSource().getBindingContext("ztrainneritem");
            var sPath = oBindingContext.getPath(); // e.g. "/0" or "/results/0"
            oView.getModel("ztrainneritem").setProperty(sPath + "/Equiment", key);
            // console.log("Updated model:", oView.getModel("ztrainneritem").getProperty(sPath));
        },
        onChangeValide: function (oEvent) {
            var oView = this.getView();
            // var oSelect = oView.byId("newRefresherComboBox");
            // var key = oSelect.getSelectedKey(); // make sure this is not empty
            var key = oEvent.getSource().getSelectedKey();
            var oBindingContext = oEvent.getSource().getBindingContext("ztrainneritem");
            var sPath = oBindingContext.getPath(); // e.g. "/0" or "/results/0"
            oView.getModel("ztrainneritem").setProperty(sPath + "/TStatus", key);
        },
        formatDate: function (sDate) {
            if (!sDate) return null;
            const oDate = new Date(sDate);
            // Example: format as dd-MM-yyyy
            const year = oDate.getFullYear();
            const month = String(oDate.getMonth() + 1).padStart(2, '0');
            const day = String(oDate.getDate()).padStart(2, '0');
            return `${day}-${month}-${year}`;
        },
        formatDate2: function (date) {
            if (date instanceof Date && !isNaN(date)) {
                // Adjust the date to the local time zone
                var localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
                var oDateFormat = sap.ui.core.format.DateFormat.getDateInstance({ pattern: "dd-MM-yyyy" });
                return oDateFormat.format(localDate);
            }
            return null; // Handle invalid date
        },
        onItemDelete: function (oEvent) {
            var path = oEvent.getSource().getBindingContext("ztrainneritem").getPath();
            var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            var m = this.getView().getModel("ztrainneritem");
            var d = m.getData();
            d.splice(idx, 1);
            m.setData(d);
            m.refresh();
            this.setItemNo();
            this.resetTokensAndData(d);
            this.ztrainneritem = jQuery.extend(true, [], this._oComponent.getModel("ztrainneritem").getData());
        },
        resetTokensAndData: function (ztrainneritem) {
            var that = this;
            for (var i = 0; i < ztrainneritem.length; i++) {
                var Equiment = ztrainneritem[i].Equiment;
                this.getView().getModel("ztrainneritem").setProperty(i + "/Equiment", Equiment);
            }
        },
        setItemNo: function () {
            var oView = this.getView();
            var oModel = oView.getModel("ztrainneritem");
            var aItems = oModel.getProperty("/");
            aItems.forEach((item, index) => {
                item.ItemNo = ((index + 1) * 10).toString(); // "10", "20", "30", ...
            });
            oView.getModel("ztrainneritem").setProperty("/", aItems);
        },
        handleChange4: function (oEvent) {
            var that = this;
            // var oView = this.getView();
            // // var date = new Date(oEvent.mParameters.value);
            // var date =oEvent.mParameters.value;
            // var path = oEvent.getSource().getBindingContext("ztrainneritem").getPath();
            // var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            // oView.getModel("ztrainneritem").setProperty("/" + idx + "/StartDate", date);
            var oView = this.getView();
            var oSource = oEvent.getSource();
            var date = oSource.getDateValue();   // <-- SAFE SAPUI5 DATE
            var path = oSource.getBindingContext("ztrainneritem").getPath();
            var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            oView.getModel("ztrainneritem").setProperty("/" + idx + "/StartDate", date);
        },
        onhandleEvent: function (oEvent) {
            // var that = this;
            // var oView = this.getView();
            // var date = new Date(oEvent.mParameters.value);
            // var path = oEvent.getSource().getBindingContext("ztrainneritem").getPath();
            // var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            // oView.getModel("ztrainneritem").setProperty("/" + idx + "/EndDate", date);
            var oView = this.getView();
            var oSource = oEvent.getSource();
            var date = oSource.getDateValue();   // <-- SAFE SAPUI5 DATE
            var path = oSource.getBindingContext("ztrainneritem").getPath();
            var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            oView.getModel("ztrainneritem").setProperty("/" + idx + "/EndDate", date);
            // var items = oView.getModel("ztrainneritem").getProperty("/");
            // for (var j = 0; j < items.length; j++) {
            //     if (idx !== items[j]) {

            //     }
            // }

        },
        onhandleComplete: function (oEvent) {
            var oView = this.getView();
            var oSource = oEvent.getSource();
            var date = oSource.getDateValue();   // <-- SAFE SAPUI5 DATE
            var path = oSource.getBindingContext("ztrainneritem").getPath();
            var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            oView.getModel("ztrainneritem").setProperty("/" + idx + "/CompDate", date);
        },
        handleChange: function (oEvent) {
            var that = this;
            var oView = this.getView();
            var date = oEvent.mParameters.value;
            // this.getView().byId("dataPickerStartDate").setDateValue(date);
            this.getView().byId("dataPickerStartDate").setValue(date);
            // var path = oEvent.getSource().getBindingContext("ztrainneritem").getPath();
            // var idx = parseInt(path.substring(path.lastIndexOf('/') + 1));
            // oView.getModel("ztrainneritem").setProperty("/" + idx + "/StartDate", date);
        },
        handleChange2: function (oEvent) {
            var that = this;
            var oView = this.getView();
            var date = oEvent.mParameters.value;
            // this.getView().byId("dataPickerExpiryDate").setDateValue(date);
            this.getView().byId("dataPickerExpiryDate").setValue(date);
        },
        handlescheduled: function (oEvent) {
            var that = this;
            var oView = this.getView();
            var date = oEvent.mParameters.value;
            // this.getView().byId("dataPickerExpiryDate").setDateValue(date);
            this.getView().byId("dataPickerScheduledStartDate").setValue(date);
        },
        handlescheduled1: function (oEvent) {
            var that = this;
            var oView = this.getView();
            var date = oEvent.mParameters.value;
            // this.getView().byId("dataPickerExpiryDate").setDateValue(date);
            this.getView().byId("dataPickerScheduledExpiryDate").setValue(date);
        },
        handleInduction: function (oEvent) {
            var that = this;
            var oView = this.getView();
            var date = oEvent.mParameters.value;
            // this.getView().byId("dataPickerExpiryDate").setDateValue(date);
            this.getView().byId("dataPickerStartDate1").setValue(date);
        },
    });
});
