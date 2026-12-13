// Registration and compliance details, shown on /governance and in /governance.md for AI tools.
export const legalForm = "Section 8 not-for-profit company (Companies Act, 2013)";
export const incorporated = "March 2025, Registrar of Companies, Kanpur";

// Update the status column as registrations come through.
export const registrations: { name: string; allows: string; status: string; pending: boolean }[] = [
  { name: "12A", allows: "Income tax exemption for the Foundation", status: "Applied for, not yet granted", pending: true },
  { name: "80G", allows: "Tax deduction for donors", status: "Applied for, not yet granted", pending: true },
  {
    name: "CSR-1",
    allows: "Receiving CSR funds from companies",
    status: "Applied for. CSR also asks for a three-year record, so we expect to qualify in 2028.",
    pending: true,
  },
  { name: "FCRA", allows: "Receiving foreign contributions", status: "Not registered. We accept gifts from Indian citizens only.", pending: false },
];

export const documentsOnRequest = [
  "Certificate of incorporation and Section 8 licence",
  "PAN and other registration papers",
  "12A and 80G certificates, once granted",
];
