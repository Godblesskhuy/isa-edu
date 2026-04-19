// Qpay Mongolia API Integration
// Docs: https://developer.qpay.mn/

const QPAY_API_URL = process.env.QPAY_API_URL || "https://api.qpay.mn/v1";
const QPAY_PARTNER_ID = process.env.QPAY_PARTNER_ID || "";
const QPAY_SECRET_KEY = process.env.QPAY_SECRET_KEY || "";
const QPAY_MERCHANT_ID = process.env.QPAY_MERCHANT_ID || "";

interface QpayInvoiceCreate {
  amount: number;
  invoice_id: string;
  invoice_description: string;
  callback_url: string;
  customer_email?: string;
  customer_name?: string;
}

interface QpayInvoiceResponse {
  response: {
    invoice_id: string;
    qr_image: string;
    qr_url: string;
    payment_url: string;
  };
}

export async function createQpayInvoice(params: QpayInvoiceCreate): Promise<{
  invoiceId: string;
  qrImage: string;
  qrUrl: string;
  paymentUrl: string;
}> {
  const auth = Buffer.from(`${QPAY_PARTNER_ID}:${QPAY_SECRET_KEY}`).toString("base64");

  const response = await fetch(`${QPAY_API_URL}/invoice`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: params.amount,
      invoice_id: params.invoice_id,
      invoice_description: params.invoice_description,
      callback_url: params.callback_url,
      ...(params.customer_email && { customer_email: params.customer_email }),
      ...(params.customer_name && { customer_name: params.customer_name }),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Qpay API error: ${response.status} - ${error}`);
  }

  const data: any = await response.json();
  return {
    invoiceId: data.response.invoice_id,
    qrImage: data.response.qr_image,
    qrUrl: data.response.qr_url,
    paymentUrl: data.response.payment_url,
  };
}

export async function checkQpayPayment(invoiceId: string): Promise<{
  status: "paid" | "pending" | "cancelled";
  paidAt?: string;
}> {
  const auth = Buffer.from(`${QPAY_PARTNER_ID}:${QPAY_SECRET_KEY}`).toString("base64");

  const response = await fetch(
    `${QPAY_API_URL}/invoice/${QPAY_PARTNER_ID}/${invoiceId}/status`,
    {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Qpay status check error: ${response.status}`);
  }

  const data: any = await response.json();
  return {
    status: data.response?.payment_status === "paid" ? "paid" : "pending",
    paidAt: data.response?.payment_date,
  };
}

export function verifyQpayWebhook(payload: any, signature: string): boolean {
  // Qpay webhook signature verification
  // In production, verify HMAC signature from Qpay
  return true;
}
