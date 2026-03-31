import React, { useState, useEffect } from "react";

const CACHE_KEY = "mjr-invoice-static";

function loadCached() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCache(data) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
}

const emptyItem = { description: "", quantity: 1, unitPrice: 0 };

export default function InvoicePage() {
  const cached = loadCached();

  // Static fields (persisted in localStorage)
  const [companyName, setCompanyName] = useState(cached.companyName || "MJR Decorators");
  const [companyAddress, setCompanyAddress] = useState(cached.companyAddress || "London, UK");
  const [companyEmail, setCompanyEmail] = useState(cached.companyEmail || "mjrdecorators.uk@gmail.com");
  const [companyPhone, setCompanyPhone] = useState(cached.companyPhone || "07401 457822");
  const [bankDetails, setBankDetails] = useState(cached.bankDetails || "");
  const [taxRate, setTaxRate] = useState(cached.taxRate ?? 20);

  // Invoice fields (not cached)
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [notes, setNotes] = useState("");

  // Save static fields to cache whenever they change
  useEffect(() => {
    saveCache({ companyName, companyAddress, companyEmail, companyPhone, bankDetails, taxRate });
  }, [companyName, companyAddress, companyEmail, companyPhone, bankDetails, taxRate]);

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const addItem = () => setItems([...items, { ...emptyItem }]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const handlePrint = () => window.print();

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <h1 style={{ margin: 0 }}>Invoice</h1>
        <button onClick={handlePrint} style={{ padding: "8px 20px", cursor: "pointer" }}>
          Print / Save PDF
        </button>
      </div>

      {/* Invoice Details */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
        <div>
          <label>Invoice Number</label>
          <input value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} placeholder="INV-001" style={inputStyle} />
        </div>
        <div>
          <label>Invoice Date</label>
          <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label>Due Date</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label>Tax Rate (%)</label>
          <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} style={inputStyle} />
        </div>
      </div>

      {/* From / To */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }}>
        <fieldset style={fieldsetStyle}>
          <legend><strong>From (cached)</strong></legend>
          <label>Company Name</label>
          <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} style={inputStyle} />
          <label>Address</label>
          <input value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} style={inputStyle} />
          <label>Email</label>
          <input value={companyEmail} onChange={(e) => setCompanyEmail(e.target.value)} style={inputStyle} />
          <label>Phone</label>
          <input value={companyPhone} onChange={(e) => setCompanyPhone(e.target.value)} style={inputStyle} />
          <label>Bank Details</label>
          <textarea value={bankDetails} onChange={(e) => setBankDetails(e.target.value)} rows={3} style={inputStyle} placeholder="Sort code, account number, etc." />
        </fieldset>

        <fieldset style={fieldsetStyle}>
          <legend><strong>To (client)</strong></legend>
          <label>Client Name</label>
          <input value={clientName} onChange={(e) => setClientName(e.target.value)} style={inputStyle} />
          <label>Address</label>
          <textarea value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} rows={2} style={inputStyle} />
          <label>Email</label>
          <input value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} style={inputStyle} />
        </fieldset>
      </div>

      {/* Line Items */}
      <h3>Items</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
        <thead>
          <tr>
            <th style={thStyle}>Description</th>
            <th style={{ ...thStyle, width: 80 }}>Qty</th>
            <th style={{ ...thStyle, width: 120 }}>Unit Price (£)</th>
            <th style={{ ...thStyle, width: 100 }}>Total (£)</th>
            <th style={{ ...thStyle, width: 40 }}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td style={tdStyle}>
                <input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} style={inputStyle} placeholder="Service or item" />
              </td>
              <td style={tdStyle}>
                <input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, "quantity", Number(e.target.value))} style={inputStyle} />
              </td>
              <td style={tdStyle}>
                <input type="number" min={0} step={0.01} value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", Number(e.target.value))} style={inputStyle} />
              </td>
              <td style={tdStyle}>
                {(item.quantity * item.unitPrice).toFixed(2)}
              </td>
              <td style={tdStyle}>
                {items.length > 1 && (
                  <button onClick={() => removeItem(i)} style={{ cursor: "pointer" }}>✕</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={addItem} style={{ cursor: "pointer", marginBottom: 24 }}>+ Add Item</button>

      {/* Totals */}
      <div style={{ textAlign: "right", marginBottom: 32 }}>
        <div>Subtotal: <strong>£{subtotal.toFixed(2)}</strong></div>
        <div>VAT ({taxRate}%): <strong>£{tax.toFixed(2)}</strong></div>
        <div style={{ fontSize: 20, marginTop: 8 }}>Total: <strong>£{total.toFixed(2)}</strong></div>
      </div>

      {/* Notes */}
      <div style={{ marginBottom: 32 }}>
        <label>Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} style={inputStyle} placeholder="Payment terms, thank you message, etc." />
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: 6,
  marginBottom: 8,
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: 4,
};

const fieldsetStyle = {
  border: "1px solid #ddd",
  borderRadius: 8,
  padding: 16,
};

const thStyle = {
  textAlign: "left",
  borderBottom: "2px solid #ccc",
  padding: 8,
};

const tdStyle = {
  padding: 4,
};
