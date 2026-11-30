# Copyright (c) 2026, rohan and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class TicketBooking(Document):
	pass
	def before_save(self):
		# Add your custom logic here
		self.amount = self.no_of_tickets * self.rate