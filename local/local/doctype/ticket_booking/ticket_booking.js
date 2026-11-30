// Copyright (c) 2026, rohan and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Ticket Booking", {
// 	refresh(frm) {

// 	},
// });
frappe.ui.form.on("Ticket Booking", {
    rate: function(frm) {
        // Calculate the amount before saving the document
        amount = frm.doc.no_of_tickets * frm.doc.rate;
        frm.set_value("amount", amount);
        console.log("Rate changed. Amount updated to: " + frm.doc.amount);
    },
    no_of_tickets: function(frm) {
        // Calculate the amount before saving the document
        amount = frm.doc.no_of_tickets * frm.doc.rate;
        frm.set_value("amount", amount); // Update the amount field in the form
        console.log("Number of tickets changed. Amount updated to: " + frm.doc.amount);
    }
});