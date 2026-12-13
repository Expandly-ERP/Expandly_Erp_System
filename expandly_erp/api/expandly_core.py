import frappe


@frappe.whitelist(allow_guest=True)
def whoami():
    return {"user": frappe.session.user, "app": "expandly_erp"}