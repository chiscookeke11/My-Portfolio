import { createHash, randomUUID } from "node:crypto";

const SITE_URL = process.env.SITE_URL || "https://www.okekechinedu.xyz";

function createSignature(payload: Record<string, unknown>, apiKey: string) {
    const encodedBody = Buffer.from(JSON.stringify(payload)).toString("base64");
    return createHash("md5").update(encodedBody + apiKey).digest("hex");
}

export default async function handler(req: any, res: any) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method not allowed" });
    }

    const merchant = process.env.CRYPTOMUS_MERCHANT_UUID;
    const apiKey = process.env.CRYPTOMUS_PAYMENT_API_KEY;

    if (!merchant || !apiKey) {
        console.error("Cryptomus environment variables are missing.");
        return res.status(500).json({ error: "Payment service is not configured yet." });
    }

    const amount = String(req.body?.amount ?? "").trim();
    const numericAmount = Number(amount);

    if (
        !/^\d+(\.\d{1,2})?$/.test(amount) ||
        !Number.isFinite(numericAmount) ||
        numericAmount < 1 ||
        numericAmount > 500
    ) {
        return res.status(400).json({ error: "Choose an amount between 1 and 500 USDT." });
    }

    const orderId = `coffee_${Date.now()}_${randomUUID()}`;
    const payload = {
        amount,
        currency: "USDT",
        order_id: orderId,
        url_return: `${SITE_URL}/knowledge-hub?support=cancelled`,
        url_success: `${SITE_URL}/knowledge-hub?support=success`,
        url_callback: `${SITE_URL}/api/cryptomus/webhook`,
        lifetime: 3600,
        additional_data: "Knowledge Hub coffee support",
    };

    try {
        const cryptomusResponse = await fetch("https://api.cryptomus.com/v1/payment", {
            method: "POST",
            headers: {
                merchant,
                sign: createSignature(payload, apiKey),
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const result = await cryptomusResponse.json();

        if (!cryptomusResponse.ok || result.state !== 0 || !result.result?.url) {
            console.error("Cryptomus invoice creation failed:", result);
            return res.status(502).json({ error: "Cryptomus could not create the payment invoice." });
        }

        return res.status(200).json({ paymentUrl: result.result.url });
    } catch (error) {
        console.error("Cryptomus request failed:", error);
        return res.status(502).json({ error: "Unable to connect to the payment provider." });
    }
}
