import { createHash, timingSafeEqual } from "node:crypto";

function createWebhookSignature(payload: Record<string, unknown>, apiKey: string) {
    const encodedBody = Buffer.from(JSON.stringify(payload)).toString("base64");
    return createHash("md5").update(encodedBody + apiKey).digest("hex");
}

export default async function handler(req: any, res: any) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method not allowed" });
    }

    const apiKey = process.env.CRYPTOMUS_PAYMENT_API_KEY;
    if (!apiKey) {
        console.error("Cryptomus payment API key is not configured.");
        return res.status(500).json({ error: "Webhook is not configured." });
    }

    let body: any;
    try {
        body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    } catch {
        return res.status(400).json({ error: "Invalid JSON payload." });
    }

    if (!body || typeof body !== "object" || typeof body.sign !== "string") {
        return res.status(400).json({ error: "Invalid webhook payload." });
    }

    const { sign, ...payload } = body;
    const expectedSign = createWebhookSignature(payload, apiKey);
    const received = Buffer.from(sign, "hex");
    const expected = Buffer.from(expectedSign, "hex");

    if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
        console.warn("Rejected Cryptomus webhook with an invalid signature.");
        return res.status(401).json({ error: "Invalid webhook signature." });
    }

    if (payload.status === "paid" || payload.status === "paid_over") {
        console.info("Cryptomus service payment confirmed.", {
            orderId: payload.order_id,
            amount: payload.amount,
            currency: payload.currency,
            paymentAmount: payload.payment_amount,
            txid: payload.txid,
            additionalData: payload.additional_data,
        });
    } else {
        console.info("Cryptomus service payment update.", {
            orderId: payload.order_id,
            status: payload.status,
        });
    }

    // Acknowledge only after signature verification. Persisting orders requires
    // a database destination; this endpoint currently records verified events in logs.
    return res.status(200).json({ message: "Webhook received." });
}
