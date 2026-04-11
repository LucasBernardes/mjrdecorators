import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import logo from "/Gemini_Generated_Image_k772e7k772e7k772 Background Removed.png";
import "../invoice-print.css";
import Navbar from "./Navbar";

const CACHE_KEY = "mjr-invoice-static";
const CLIENTS_KEY = "mjr-invoice-clients";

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

function loadClients() {
  try {
    return JSON.parse(localStorage.getItem(CLIENTS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveClient({ name, email, utr }) {
  if (!name.trim()) return;
  const clients = loadClients();
  const idx = clients.findIndex((c) => c.name.toLowerCase() === name.toLowerCase());
  if (idx >= 0) {
    clients[idx] = { name, email, utr };
  } else {
    clients.push({ name, email, utr });
  }
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
}

const INVOICE_NUM_KEY = "mjr-invoice-next-num";

function generateInvoiceNumber() {
  const next = parseInt(localStorage.getItem(INVOICE_NUM_KEY) || "1", 10);
  localStorage.setItem(INVOICE_NUM_KEY, String(next + 1));
  return `MJR-${String(next).padStart(4, "0")}`;
}

const emptyItem = { description: "", quantity: 1, unitPrice: 0 };


function fmt2(n) { return String(n).padStart(2, "0"); }

function getWeeksOfYear(year) {
  // ISO week 1 = week containing first Thursday; find its Monday
  const jan4 = new Date(year, 0, 4);
  const dow = jan4.getDay() || 7; // treat Sun as 7
  const monday = new Date(jan4);
  monday.setDate(jan4.getDate() - (dow - 1));

  const weeks = [];
  let cur = new Date(monday);
  for (let w = 1; w <= 53; w++) {
    const fri = new Date(cur);
    fri.setDate(cur.getDate() + 4);
    if (cur.getFullYear() > year && w > 1) break;
    const label = `Week ${w}  ${fmt2(cur.getDate())}/${fmt2(cur.getMonth() + 1)} – ${fmt2(fri.getDate())}/${fmt2(fri.getMonth() + 1)}`;
    const value = `${fmt2(fri.getDate())}/${fmt2(fri.getMonth() + 1)}/${fri.getFullYear()}`;
    weeks.push({ label, value, week: w });
    cur.setDate(cur.getDate() + 7);
  }
  return weeks;
}

function currentWeekValue() {
  const today = new Date();
  const year = today.getFullYear();
  const weeks = getWeeksOfYear(year);
  // Find week where today falls between Monday and Friday
  for (const w of weeks) {
    const parts = w.value.split("/");
    const fri = new Date(parts[2], parts[1] - 1, parts[0]);
    const mon = new Date(fri);
    mon.setDate(fri.getDate() - 4);
    if (today >= mon && today <= fri) return w.value;
  }
  return weeks[weeks.length - 1].value;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  // Parse dd/mm/yyyy
  const parts = dateStr.split("/");
  if (parts.length === 3) {
    const d = new Date(parts[2], parts[1] - 1, parts[0]);
    if (!isNaN(d)) return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }
  return dateStr;
}

export default function InvoicePage() {
  const cached = loadCached();

  const companyName = "MJR Decorators LTD.";
  const companyAddress = "London, UK - 75a High Road, London, England, NW10 2SU";
  const companyEmail = "mjrdecorators.uk@gmail.com";
  const companyPhone = "07401 457822";
  const companyVAT = "327625202";
  const companyUTR = "2151403148";
  const [bankName, setBankName] = useState(cached.bankName ?? "");
  const [sortCode, setSortCode] = useState(cached.sortCode ?? "");
  const [accountNumber, setAccountNumber] = useState(cached.accountNumber ?? "");
  const [cisRate, setCisRate] = useState(cached.cisRate ?? 20);

  const [invoiceNumber] = useState(() => generateInvoiceNumber());
  const weekOptions = getWeeksOfYear(new Date().getFullYear());
  const [invoiceDate, setInvoiceDate] = useState(currentWeekValue());
  const [dueDate, setDueDate] = useState("");
  const [clientName, setClientName] = useState(cached.workerName ?? "");
  const [clientEmail, setClientEmail] = useState(cached.workerEmail ?? "");
  const [clientAddress, setClientAddress] = useState(cached.workerAddress ?? "");
  const [clientUTR, setClientUTR] = useState(cached.workerUTR ?? "");
  const [clientSuggestions, setClientSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [notes, setNotes] = useState("");
  const [sharing, setSharing] = useState(false);
  const printRef = useRef(null);

  useEffect(() => {
    saveCache({ cisRate, bankName, sortCode, accountNumber, workerName: clientName, workerEmail: clientEmail, workerAddress: clientAddress, workerUTR: clientUTR });
  }, [cisRate, bankName, sortCode, accountNumber, clientName, clientEmail, clientAddress, clientUTR]);


  const handleClientNameChange = (value) => {
    setClientName(value);
    if (value.trim().length > 0) {
      const matches = loadClients().filter((c) =>
        c.name.toLowerCase().includes(value.toLowerCase())
      );
      setClientSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectClient = (client) => {
    setClientName(client.name);
    setClientEmail(client.email || "");
    setClientUTR(client.utr || "");
    setShowSuggestions(false);
  };

  const generatePDF = async () => {
    const el = printRef.current;
    if (!el) return null;

    const prev = {
      display: el.style.display,
      position: el.style.position,
      left: el.style.left,
      width: el.style.width,
    };

    el.style.display = "block";
    el.style.position = "absolute";
    el.style.left = "-9999px";
    el.style.width = "794px";

    try {
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });
      const imgData = canvas.toDataURL("image/jpeg", 0.92);
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);
      return pdf.output("blob");
    } finally {
      el.style.display = prev.display;
      el.style.position = prev.position;
      el.style.left = prev.left;
      el.style.width = prev.width;
    }
  };

  const canShareFiles = () => {
    if (!navigator.share || !navigator.canShare) return false;
    try {
      const testFile = new File(["x"], "t.pdf", { type: "application/pdf" });
      return navigator.canShare({ files: [testFile] });
    } catch { return false; }
  };

  const invoiceRef = () => {
    const initials = clientName.trim().split(/\s+/).filter(Boolean).map(w => w[0].toUpperCase()).join("");
    return `${initials || "INV"}-${invoiceNumber || "0001"}`;
  };

  const pdfFilename = () => `${invoiceRef()}.pdf`;

  const handleDownloadPDF = async () => {
    saveClient({ name: clientName, email: clientEmail, utr: clientUTR });
    const blob = await generatePDF();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = pdfFilename();
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = async () => {
    saveClient({ name: clientName, email: clientEmail, utr: clientUTR });

    if (canShareFiles()) {
      setSharing(true);
      try {
        const blob = await generatePDF();
        if (!blob) {
          window.print();
          return;
        }
        const file = new File([blob], pdfFilename(), { type: "application/pdf" });
        await navigator.share({ files: [file] });
      } catch (err) {
        if (err?.name !== "AbortError") {
          window.print();
        }
      } finally {
        setSharing(false);
      }
    } else {
      window.print();
    }
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const addItem = () => setItems([...items, { ...emptyItem }]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const tax = subtotal * (cisRate / 100);
  const total = subtotal - tax;

  return (
    <>
      {/* ============ PRINTABLE INVOICE (hidden on screen, shown on print) ============ */}
      <div className="print-invoice" ref={printRef}>
        <div className="print-invoice-inner">
          {/* Header */}
          <div className="print-header">
            <div className="print-header-left">
              <div className="print-company-name">{clientName || "—"}</div>
              <div className="print-company-detail">{clientEmail}</div>
              {clientUTR && <div className="print-company-detail">UTR: {clientUTR}</div>}
              {clientAddress && <div className="print-company-detail">{clientAddress}</div>}
            </div>
            <div className="print-header-right">
              <div className="print-invoice-title">INVOICE</div>
              <div className="print-invoice-num"># {invoiceRef()}</div>
              <div className="print-balance-amount">£{total.toFixed(2)}</div>
            </div>
          </div>

          {/* Invoice To */}
          <div className="print-addresses">
            <div className="print-bill-to">
              <div className="print-section-label">Invoice To</div>
              <div className="print-client-name">{companyName}</div>
              <div className="print-client-detail">{companyAddress}</div>
              <div className="print-client-detail">{companyEmail}</div>
              <div className="print-client-detail">VAT: {companyVAT}</div>
              <div className="print-client-detail">UTR: {companyUTR}</div>
            </div>
            <div className="print-dates">
              <div className="print-date-row">
                <span className="print-date-label">Invoice Date:</span>
                <span className="print-date-value">{formatDate(invoiceDate)}</span>
              </div>
              <div className="print-date-row">
                <span className="print-date-label">Due Date:</span>
                <span className="print-date-value">{dueDate ? formatDate(dueDate) : "On Receipt"}</span>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <table className="print-items-table">
            <thead>
              <tr>
                <th className="print-th-num">#</th>
                <th className="print-th-desc">Item & Description</th>
                <th className="print-th-qty">Qty</th>
                <th className="print-th-rate">Rate (£)</th>
                <th className="print-th-amount">Amount (£)</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td className="print-td-desc">{item.description || "—"}</td>
                  <td className="print-td-right">{item.quantity.toFixed(2)}</td>
                  <td className="print-td-right">£{item.unitPrice.toFixed(2)}</td>
                  <td className="print-td-right">£{(item.quantity * item.unitPrice).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="print-totals">
            <div className="print-notes-area">
              {notes && (
                <>
                  <div className="print-notes-label">Notes</div>
                  <div className="print-notes-text">{notes}</div>
                </>
              )}
              {(bankName || sortCode || accountNumber) && (
                <>
                  <div className="print-notes-label" style={{ marginTop: 12 }}>Bank Details</div>
                  {bankName && <div className="print-notes-text">Bank: {bankName}</div>}
                  {sortCode && <div className="print-notes-text">Sort Code: {sortCode}</div>}
                  {accountNumber && <div className="print-notes-text">Account: {accountNumber}</div>}
                </>
              )}
            </div>
            <div className="print-totals-box">
              <div className="print-total-row">
                <span>Sub Total</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
              <div className="print-total-row">
                <span>CIS Deduction ({cisRate}%)</span>
                <span>- £{tax.toFixed(2)}</span>
              </div>
              <div className="print-total-row print-total-bold">
                <span>Total</span>
                <span>£{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="print-footer">
            {companyName} — {companyAddress} — {companyPhone} — {companyEmail} — VAT: {companyVAT} — UTR: {companyUTR}
          </div>
        </div>
      </div>

      {/* ============ SCREEN EDITOR (hidden on print) ============ */}
      <div className="screen-only min-h-screen w-full relative overflow-hidden bg-black">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486308510493-aa64833637b4')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-blue-950/80 to-black/60" />

        <Navbar />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pb-10 text-white">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">
              Invoice<span className="text-yellow-400">.</span>
            </h1>
          </div>

          {/* Sticky bottom bar */}
          <div className="fixed bottom-0 left-0 right-0 z-50 px-6 py-3 bg-black/80 backdrop-blur-md border-t border-white/10 flex gap-3 justify-end">
            <Button
              onClick={handleDownloadPDF}
              disabled={sharing}
              className="hidden md:inline-flex bg-white/10 border border-white/20 text-white hover:bg-white/20 font-semibold"
            >
              Download PDF
            </Button>
            <Button
              onClick={() => handlePrint()}
              disabled={sharing}
              className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold"
            >
              {sharing ? "Generating..." : "Print / Share"}
            </Button>
          </div>

          {/* Invoice Details */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-md mb-6">
            <CardHeader>
              <CardTitle className="text-white">Invoice Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_110px] gap-4">
                <div>
                  <Label className="text-gray-300 mb-1 block">Invoice Number</Label>
                  <div className="h-9 w-full rounded-md border border-white/20 bg-white/10 px-3 py-1 text-sm text-white flex items-center">
                    {invoiceRef()}
                  </div>
                </div>
                <div>
                  <Label className="text-gray-300 mb-1 block">Invoice Date</Label>
                  <select
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="h-9 w-full rounded-md border bg-white/10 border-white/20 text-white px-3 py-1 text-sm appearance-none"
                  >
                    {weekOptions.map((w) => (
                      <option key={w.value} value={w.value} className="bg-gray-900">{w.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label className="text-gray-300 mb-1 block">Due Date</Label>
                  <Input type="text" value={dueDate} onChange={(e) => setDueDate(e.target.value)} placeholder="dd/mm/yyyy" className="h-9 bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
                </div>
                <div>
                  <Label className="text-gray-300 mb-1 block">CIS Rate (%)</Label>
                  <select
                    value={cisRate}
                    onChange={(e) => setCisRate(Number(e.target.value))}
                    className="h-9 w-full rounded-md border bg-white/10 border-white/20 text-white px-3 py-1 text-sm appearance-none"
                  >
                    <option value={0} className="bg-gray-900">0% Gross</option>
                    <option value={20} className="bg-gray-900">20% Gross</option>
                    <option value={30} className="bg-gray-900">30% Gross</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* From / To */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-white text-sm">From</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="relative">
                  <Label className="text-gray-300 mb-1 block">Name</Label>
                  <Input
                    value={clientName}
                    onChange={(e) => handleClientNameChange(e.target.value)}
                    onFocus={() => { if (clientName.trim()) handleClientNameChange(clientName); }}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                    className="bg-white/10 border-white/20 text-white"
                  />
                  {showSuggestions && (
                    <ul className="absolute z-50 mt-1 w-full rounded-md border border-white/20 bg-gray-900 shadow-lg max-h-40 overflow-auto">
                      {clientSuggestions.map((c, i) => (
                        <li
                          key={i}
                          onMouseDown={() => selectClient(c)}
                          className="px-3 py-2 text-sm text-white cursor-pointer hover:bg-white/10"
                        >
                          <div className="font-medium">{c.name}</div>
                          {c.address && <div className="text-gray-400 text-xs">{c.address}</div>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  <Label className="text-gray-300 mb-1 block">Email</Label>
                  <Input value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} className="bg-white/10 border-white/20 text-white" />
                </div>
                <div>
                  <Label className="text-gray-300 mb-1 block">UTR Number</Label>
                  <Input
                    type="number"
                    value={clientUTR}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setClientUTR(v);
                    }}
                    placeholder="10-digit UTR"
                    maxLength={10}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <Label className="text-gray-300 mb-1 block">Address (optional)</Label>
                  <textarea value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} rows={2} className="flex w-full rounded-md border bg-white/10 border-white/20 text-white px-3 py-2 text-sm placeholder:text-gray-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-white text-sm">Invoice To</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-2">
                <div className="text-white font-medium">{companyName}</div>
                <div className="text-gray-300 text-sm">{companyAddress}</div>
                <div className="text-gray-300 text-sm">{companyEmail}</div>
                <div className="text-gray-300 text-sm">VAT: {companyVAT}</div>
                <div className="text-gray-300 text-sm">UTR: {companyUTR}</div>
              </CardContent>
            </Card>
          </div>

          {/* Line Items */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-md mb-6">
            <CardHeader>
              <CardTitle className="text-white">Items</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              {/* Desktop table */}
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10">
                      <TableHead className="text-gray-300">Description</TableHead>
                      <TableHead className="text-gray-300 w-20">Qty</TableHead>
                      <TableHead className="text-gray-300 w-28">Rate (£)</TableHead>
                      <TableHead className="text-gray-300 w-24 text-right">Amount (£)</TableHead>
                      <TableHead className="w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item, i) => (
                      <TableRow key={i} className="border-white/10">
                        <TableCell>
                          <Input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} placeholder="Service or item" className="bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
                        </TableCell>
                        <TableCell>
                          <Input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, "quantity", Number(e.target.value))} className="bg-white/10 border-white/20 text-white" />
                        </TableCell>
                        <TableCell>
                          <Input type="number" min={0} step={0.01} value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", Number(e.target.value))} className="bg-white/10 border-white/20 text-white" />
                        </TableCell>
                        <TableCell className="text-right text-white font-medium">
                          {(item.quantity * item.unitPrice).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {items.length > 1 && (
                            <Button variant="ghost" size="sm" onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 hover:bg-white/10 px-2">
                              ✕
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile stacked cards */}
              <div className="md:hidden space-y-4">
                {items.map((item, i) => (
                  <div key={i} className="border border-white/10 rounded-xl p-4 bg-white/5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Item {i + 1}</span>
                      {items.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 hover:bg-white/10 px-2 h-6">
                          ✕
                        </Button>
                      )}
                    </div>
                    <div>
                      <Label className="text-gray-400 text-xs mb-1 block">Description</Label>
                      <Input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} placeholder="Service or item" className="bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-gray-400 text-xs mb-1 block">Qty</Label>
                        <Input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, "quantity", Number(e.target.value))} className="bg-white/10 border-white/20 text-white" />
                      </div>
                      <div>
                        <Label className="text-gray-400 text-xs mb-1 block">Rate (£)</Label>
                        <Input type="number" min={0} step={0.01} value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", Number(e.target.value))} className="bg-white/10 border-white/20 text-white" />
                      </div>
                    </div>
                    <div className="text-right text-yellow-400 font-medium text-sm">
                      Amount: £{(item.quantity * item.unitPrice).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start justify-between border-t border-white/10 pt-4">
                <Button onClick={addItem} className="bg-yellow-400 text-black hover:bg-yellow-500">
                  + Add Item
                </Button>

                <div className="flex flex-col items-end gap-1 text-sm">
                  <div className="text-gray-300">
                    Subtotal: <span className="text-white font-medium ml-2">£{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="text-gray-300">
                    CIS Deduction ({cisRate}%): <span className="text-white font-medium ml-2">- £{tax.toFixed(2)}</span>
                  </div>
                  <div className="text-xl mt-2 font-bold text-yellow-400">
                    Total: £{total.toFixed(2)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bank Details */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-md mb-6">
            <CardHeader>
              <CardTitle className="text-white">Bank Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-gray-300 mb-1 block">Bank</Label>
                <Input value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="e.g. Barclays" className="bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
              </div>
              <div>
                <Label className="text-gray-300 mb-1 block">Sort Code</Label>
                <Input value={sortCode} onChange={(e) => setSortCode(e.target.value)} placeholder="00-00-00" className="bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
              </div>
              <div>
                <Label className="text-gray-300 mb-1 block">Account</Label>
                <Input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} placeholder="12345678" className="bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-md mb-8">
            <CardHeader>
              <CardTitle className="text-white">Notes</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Payment terms, etc." className="flex w-full rounded-md border bg-white/10 border-white/20 text-white px-3 py-2 text-sm placeholder:text-gray-500" />
            </CardContent>
          </Card>

          <div className="pb-20" />
        </div>
      </div>
    </>
  );
}
