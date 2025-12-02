sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zhrempskills.controller.View1", {
        onInit() {
            // gListView = this.getView();
            this._oView = this.getView();
            this._oComponent = sap.ui.component(sap.ui.core.Component.getOwnerIdFor(gListView));
            this.setItemModel();
        },
        setItemModel: function () {
            var oItemModel = new sap.ui.model.json.JSONModel();
            oItemModel.setData([]);
            this._oComponent.setModel(oItemModel, "ztrainneritem");
        },
        formatToISO: function (dateValue) {
            var date = typeof dateValue === "string" ? new Date(dateValue) : dateValue;

            if (date instanceof Date && !isNaN(date)) {
                return date.toISOString().split('.')[0]; // e.g. "2025-10-16T12:34:56"
            }
            return null;
        },
        // Convert normal date string or JS Date object → OData /Date(...)/
        _formatDateForOData: function (dateValue) {
            if (!dateValue) return null;

            let dateObj;
            // If value is string, convert to Date
            if (typeof dateValue === "string") {
                dateObj = new Date(dateValue);
            } else {
                dateObj = dateValue;
            }

            // Convert to milliseconds and wrap in /Date(...)/
            const time = dateObj.getTime();
            return `/Date(${time})/`;
        },
        onSave: function () {
            var that = this;
            var oView = gListView;
            var oModel = oView.getModel();
            sap.ui.getCore().getMessageManager().removeAllMessages();
            const oMM = sap.ui.getCore().getMessageManager();
            oMM.removeAllMessages();
            const bValid = this.validateItems();
            if (!bValid) {
                let msg = this.getMsgsFromMsgMgr();
                this.displayMsg_MsgBox(this.getView(), msg, "error");
                return;
            }
            var oJoiningDate = oView.byId("joiningDatePicker").getDateValue();
            var sJoiningDate = oJoiningDate ? oJoiningDate.toISOString().split('.')[0] : null;
            var oItems = gListView.getModel("ztrainneritem").getData();
            // var oschdeulestart = oView.byId("dataPickerScheduledExpiryDate").getValue() ? oView.byId("dataPickerScheduledExpiryDate").getValue().toISOString().split('.')[0] : null
            // var oschdeulestart = this.formatToISO(oView.byId("dataPickerScheduledStartDate").getValue());
            // var oschdeuleend = this.formatToISO(oView.byId("dataPickerScheduledExpiryDate").getValue());
            var oschdeulestart = (() => {
                const dp = oView.byId("dataPickerScheduledStartDate");
                if (!dp.getDateValue()) return null;

                const d = dp.getDateValue();
                const midnight = new Date(d.getFullYear(), d.getMonth(), d.getDate());
                return new Date(midnight.getTime() - midnight.getTimezoneOffset() * 60000)
                    .toISOString()
                    .split('.')[0];
            })();

            var oschdeuleend = (() => {
                const dp = oView.byId("dataPickerScheduledExpiryDate");
                if (!dp.getDateValue()) return null;

                const d = dp.getDateValue();
                const midnight = new Date(d.getFullYear(), d.getMonth(), d.getDate());
                return new Date(midnight.getTime() - midnight.getTimezoneOffset() * 60000)
                    .toISOString()
                    .split('.')[0];
            })();
            // var ofirewarden = oView.byId("fireWardenInput").getDateValue();
            // var sofirewarden = ofirewarden ? ofirewarden.toISOString().split('.')[0] : null;
            // var ofiretruck = oView.byId("fireTruckInput").getDateValue();
            // var sofiretruck = ofiretruck ? ofiretruck.toISOString().split('.')[0] : null;
            // oItems.forEach(item => {
            //     item.StartDate = this._formatDateForOData(item.StartDate);
            //     item.EndDate = this._formatDateForOData(item.EndDate);
            // });
            oItems.forEach(item => {
                if (item.StartDate) {

                    // Fix for StartDate
                    const sd = new Date(item.StartDate); // original date
                    const sdMidnight = new Date(sd.getFullYear(), sd.getMonth(), sd.getDate()); // local midnight
                    item.StartDate = new Date(
                        sdMidnight.getTime() - sdMidnight.getTimezoneOffset() * 60000
                    ).toISOString().split('.')[0];

                    item.EmpName = oView.byId("EmployeenameInput").getValue();
                }
                if (item.CompDate) {

                    // Fix for StartDate
                    const sd = new Date(item.CompDate); // original date
                    const sdMidnight = new Date(sd.getFullYear(), sd.getMonth(), sd.getDate()); // local midnight
                    item.CompDate = new Date(
                        sdMidnight.getTime() - sdMidnight.getTimezoneOffset() * 60000
                    ).toISOString().split('.')[0];

                    // item.EmpName = oView.byId("EmployeenameInput").getValue();
                }
                if (item.EndDate) {

                    // Fix for EndDate
                    const ed = new Date(item.EndDate); // original date
                    const edMidnight = new Date(ed.getFullYear(), ed.getMonth(), ed.getDate()); // local midnight
                    item.EndDate = new Date(
                        edMidnight.getTime() - edMidnight.getTimezoneOffset() * 60000
                    ).toISOString().split('.')[0];
                }
            });
            // oItems.forEach(item => {
            //     if (item.StartDate) {
            //         // item.StartDate = this.formatToISO(item.StartDate);
            //         item.StartDate = new Date(item.StartDate)
            //             ? new Date(item.StartDate).toISOString().split('.')[0]
            //             : null;
            //         item.EmpName = oView.byId("EmployeenameInput").getValue()
            //     }

            //     if (item.EndDate) {
            //         // item.EndDate = this.formatToISO(item.EndDate);
            //         item.EndDate = new Date(item.EndDate)
            //             ? new Date(item.EndDate).toISOString().split('.')[0]
            //             : null;
            //     }
            // });
            // for (var i = 0; i < oItems.length; i++) {
            //     // Start Date
            //     if (oItems[i].StartDate) {
            //         var oStartDate = oItems[i].StartDate;

            //         // Convert string to Date if needed
            //         if (typeof oStartDate === "string") {
            //             oStartDate = new Date(oStartDate);
            //         }

            //         // Check if valid Date
            //         if (oStartDate instanceof Date && !isNaN(oStartDate)) {
            //             oItems[i].StartDate = oStartDate.toISOString().split('.')[0];
            //         } else {
            //             oItems[i].StartDate = null;
            //         }
            //     }

            //     // End Date
            //     if (oItems[i].EndDate) {
            //         var oEndDate = oItems[i].EndDate;

            //         // Convert string to Date if needed
            //         if (typeof oEndDate === "string") {
            //             oEndDate = new Date(oEndDate);
            //         }

            //         // Check if valid Date
            //         if (oEndDate instanceof Date && !isNaN(oEndDate)) {
            //             oItems[i].EndDate = oEndDate.toISOString().split('.')[0];
            //         } else {
            //             oItems[i].EndDate = null;
            //         }
            //     }
            // }

            var aSelectedKeys = oView.byId("LicenseCategoryComboBox").getSelectedKeys();
            // var aAllCategories = this._aLicenseCategories || []; // your full category list
            var aAllCategories = gListView.getModel("LicenseCatDD").getData();

            var sStartDate = oView.byId("dataPickerStartDate").getValue()
                ? (() => {
                    const d = oView.byId("dataPickerStartDate").getDateValue(); // JS Date
                    const midnight = new Date(d.getFullYear(), d.getMonth(), d.getDate()); // local 00:00:00
                    return new Date(midnight.getTime() - midnight.getTimezoneOffset() * 60000)
                        .toISOString()
                        .split('.')[0];
                })()
                : null;
            // var sStartDate = this.formatToISO(oView.byId("dataPickerStartDate").getValue());
            // var sExpiryDate = this.formatToISO(oView.byId("dataPickerExpiryDate").getValue());


            // var sExpiryDate = oView.byId("dataPickerExpiryDate").getValue()
            //     ? oView.byId("dataPickerExpiryDate").getDateValue().toISOString().split('.')[0]
            //     : null;
            var sExpiryDate = oView.byId("dataPickerExpiryDate").getValue()
                ? (() => {
                    const d = oView.byId("dataPickerExpiryDate").getDateValue();  // JS Date from DatePicker
                    const midnight = new Date(d.getFullYear(), d.getMonth(), d.getDate()); // 00:00:00 local time
                    return new Date(midnight.getTime() - midnight.getTimezoneOffset() * 60000)
                        .toISOString()
                        .split('.')[0];
                })()
                : null;

            var sEmpId = oView.byId("employeeIDInput").getValue();

            //  Build payload with ItemNo
            var aPayloads = aSelectedKeys
                .filter(function (sKey) {
                    return sKey && sKey.trim() !== "";
                })
                .map(function (sKey, iIndex) {
                    var oCategory = aAllCategories.find(function (item) {
                        return item.Key === sKey;
                    });

                    return {
                        ItemNo: ((iIndex + 1) * 10).toString(), // ← sequential line item number
                        EmpId: sEmpId,
                        LICSTARTDATE: sStartDate,
                        LICEXPIRYDATE: sExpiryDate,
                        LICEQUIP: sKey + (oCategory ? oCategory.Text : "")
                        // LICEQUIP: sKey,
                        // LicenseCategoryText: oCategory ? oCategory.Text : ""
                    };
                });
            // OfTrainee = oView.byId("availabilityTimePicker").getValue();
            // var sAvailOfTrainee = oAvailOfTrainee ? "PT" + oAvailOfTrainee.split(":")[0] + "H" + oAvailOfTrainee.split(":")[1] + "M" : "PT00H00M";

            var empData = {
                EmpId: oView.byId("employeeIDInput").getValue(),
                EmpName: oView.byId("EmployeenameInput").getValue(),
                Desingation: oView.byId("designationInput").getValue(),
                Status: oView.byId("TerminalComboBox1").getValue(),
                // TrainingLoc: oView.byId("TrainingLocationComboBox").getSelectedKeys(),
                // LicenseCat: oView.byId("LicenseCategoryComboBox").getSelectedKeys(),
                // Refresher: oView.byId("RefresherComboBox").getSelectedKey(),
                Induction: this.formatToISO(oView.byId("dataPickerStartDate1").getValue()),
                // Induction: oView.byId("dataPickerStartDate1").getDateValue() ? oView.byId("dataPickerStartDate1").getDateValue().toISOString().split('.')[0] : null,
                Department: oView.byId("departmentInput").getValue(),
                // FireTruck: oView.byId("fireTruckInput").getValue(),
                // FireWarden: oView.byId("fireWardenInput").getValue(),
                // FireWarden: sofirewarden,
                // FireTruck: sofiretruck,
                JoiningDate: sJoiningDate,
                Nationality: oView.byId("nationalityInput").getValue(),
                Terminal: oView.byId("TerminalComboBox").getSelectedKey(),
                // AvailOfTrainee: sAvailOfTrainee,
                Notes: oView.byId("notesTextArea").getValue(),
                // LicEquip: oView.byId("InputEquipment").getValue(),
                LicEquipStartdate: oView.byId("dataPickerStartDate").getDateValue() ? oView.byId("dataPickerStartDate").getDateValue().toISOString().split('.')[0] : null,
                LicEquipExpirydate: oView.byId("dataPickerExpiryDate").getDateValue() ? oView.byId("dataPickerExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                // LicAttach: "",
                // // RefReqEquip: oView.byId("InputRequiredEquipment").getValue(),
                // RefReqStartdate: oView.byId("dataPickerRequiredStartDate").getDateValue() ? oView.byId("dataPickerRequiredStartDate").getDateValue().toISOString().split('.')[0] : null,
                // RefReqExpirydate: oView.byId("dataPickerRequiredExpiryDate").getDateValue() ? oView.byId("dataPickerRequiredExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                // RefReqAttach: "",
                // RefCompEquip: oView.byId("InputCompletedEquipment").getValue(),
                // RefCompStartdate: oView.byId("dataPickerCompletedStartDate").getDateValue() ? oView.byId("dataPickerCompletedStartDate").getDateValue().toISOString().split('.')[0] : null,
                // RefCompExpirydate: oView.byId("dataPickerCompletedExpiryDate").getDateValue() ? oView.byId("dataPickerCompletedExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                RefCompAttach: "",
                SchedTrainEquip: oView.byId("InputSchedule").getValue(),
                SchedTrainStartdate: oschdeulestart,
                SchedTrainExpirydate: oschdeuleend,
                // SchedTrainStartdate: oView.byId("dataPickerScheduledStartDate").getDateValue() ? oView.byId("dataPickerScheduledStartDate").getDateValue().toISOString().split('.')[0] : null,
                // SchedTrainExpirydate: oView.byId("dataPickerScheduledExpiryDate").getDateValue() ? oView.byId("dataPickerScheduledExpiryDate").getDateValue().toISOString().split('.')[0] : null,
                ztrainner_itemSet: oItems,
                TrainerEmpLicenseSet: aPayloads

            };

            oModel.create("/ztrainner_mdSet", empData, {
                success: function (oData) {
                    var message = "Data saved successfully";
                    sap.m.MessageBox.success(message, {
                        title: "Success",
                        onClose: function () {
                            location.reload();
                        }
                    });
                    // that.displayMsg_MsgBox(that.getView(), message, "Success");
                    // location.reload();
                    // MessageToast.show("Data saved successfully!");
                },
                error: function (oError) {
                    var message = "Error while saving data";
                    that.displayMsg_MsgBox(that.getView(), message, "Error");
                    // MessageBox.error("Error while saving data: " + oError.message);
                }
            });
        },
        addMsg_MsgMgr: function (sMessage, sType, sTargetPath) {
            const oMM = sap.ui.getCore().getMessageManager();
            const oModel = this.getView().getModel("ztrainneritem");
            oMM.addMessages(
                new sap.ui.core.message.Message({
                    message: sMessage,
                    type: sType === "error" ? sap.ui.core.MessageType.Error : sap.ui.core.MessageType.Warning,
                    target: sTargetPath,   // ex: "/0/StartDate"
                    processor: oModel
                })
            );
        },
        validateItems: function () {
            const oMM = sap.ui.getCore().getMessageManager();
            oMM.removeAllMessages();                // Clear previous errors
            const aItems = gListView.getModel("ztrainneritem").getProperty("/");
            let bOverallValid = true;
            // 1. Validate list presence
            if (!aItems || aItems.length === 0) {
                this.addMsg_MsgMgr("Please enter at least one item", "error", "/");
                return false;
            }
            // 2. Validate each row
            aItems.forEach((item, i) => {
                // skip empty equipment rows
                if (!item.Equiment || item.Equiment.trim() === "") {
                    return;
                }
                // Validate StartDate
                if (!item.StartDate) {
                    this.addMsg_MsgMgr(
                        "Please enter Refresher Start Date in Line Item " + item.ItemNo,
                        "error",
                        "/" + i + "/StartDate"
                    );
                    bOverallValid = false;
                }
                // Validate EndDate
                if (!item.EndDate) {
                    this.addMsg_MsgMgr(
                        "Please enter Refresher End Date in Line Item " + item.ItemNo,
                        "error",
                        "/" + i + "/EndDate"
                    );
                    bOverallValid = false;
                }
            });
            return bOverallValid;
        },
        doErrMessageExist: function () {
            var validate = true;
            var msgsCount = sap.ui.getCore().getMessageManager().getMessageModel().getData().length;
            if (msgsCount > 0) {
                var aMessageObjects = sap.ui.getCore().getMessageManager().getMessageModel().getData();
                for (var i = 0; i < msgsCount; i++) {
                    var messageModel = aMessageObjects[i];
                    if (messageModel.type == "Error") {
                        validate = false;
                    }
                }
            }
            return validate;
        },
        getMsgsFromMsgMgr: function () {
            var message = "";
            var aMessageObjects = sap.ui.getCore().getMessageManager().getMessageModel().getData();
            for (var i = 0; i < aMessageObjects.length; i++) {
                var messageModel = aMessageObjects[i];
                if (messageModel.type == "Error") {
                    message = message + "\n" + messageModel.message;
                }
                if (messageModel.type == "Information") {
                    message = message + "\n" + messageModel.message;
                }
                if (messageModel.type == "Success") {
                    message = message + "\n" + messageModel.message;
                }
            }
            return message;
        },
        displayMsg_MsgBox: function (view, message, messageType, fnClose) {
            var bCompact = true;

            if (sap.ui.Device.support.touch === false) {
                bCompact = false;
            }

            if (messageType == "Success") {
                if (fnClose != undefined && fnClose != null && fnClose != "") {
                    sap.m.MessageBox.success(
                        message, {
                        styleClass: bCompact ? "sapUiSizeCompact" : "",
                        onClose: fnClose,
                    }
                    );
                } else {
                    sap.m.MessageBox.success(
                        message, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                    }
                    );
                }
            } else {
                sap.m.MessageBox.error(
                    message, {
                    styleClass: bCompact ? "sapUiSizeCompact" : ""
                }
                );
            }
        },
        onClear: function () {
            var oView = gListView;
            var inputIds = [
                "employeeIDInput",
                "EmployeenameInput",
                "designationInput",
                "TrainingLocationComboBox",
                "LicenseCategoryComboBox",
                "RefresherComboBox",
                "TerminalComboBox",
                "TerminalComboBox1",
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
            gListView.getModel("ztrainneritem").setProperty("/", []);
            gListView.getModel("ztrainneritem").refresh(true);
            // gListView.byId("labelRequiredEquipment").setSelectedKeys([]);
            var oMultiCombo = gListView.byId("labelRequiredEquipment");

            if (oMultiCombo && typeof oMultiCombo.setSelectedKeys === "function") {
                oMultiCombo.setSelectedKeys([]); // clears selections
                oMultiCombo.setValue("");         // clears displayed text

            }
            window.location.reload();
        },

    });
});