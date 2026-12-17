import { createHash, randomUUID } from "node:crypto";
import { services } from "../../src/services";

function setCors(req: any, res: any) {
    const allowedOrigins = (process.env.FRONTEND_URL || "https://www.okekechinedu.xyz")
        .split(",").map((origin) => origin.trim()).filter(Boolean);
    const origin = req.headers.origin;

    if (origin && allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
        res.setHeader("Vary", "Origin");
    }
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function createSignature(payload: Record<string, unknown>, apiKey: string) {
    const encodedBody = Buffer.from(JSON.stringify(payload)).toString("base64");
    return createHash("md5").update(encodedBody + apiKey).digest("hex");
}

export default async function handler(req: any, res: any) {
    setCors(req, res);

    if (req.method === "OPTIONS") return res.status(204).end();
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST, OPTIONS");
        return res.status(405).json({ error: "Method not allowed" });
    }

    const merchant = process.env.CRYPTOMUS_MERCHANT_UUID;
    const apiKey = process.env.CRYPTOMUS_PAYMENT_API_KEY;
    const siteUrl = process.env.FRONTEND_URL || "https://www.okekechinedu.xyz";
    const backendUrl = process.env.BACKEND_URL;

    if (!merchant || !apiKey || !backendUrl) {
        console.error("Cryptomus backend environment variables are missing.");
        return res.status(500).json({ error: "Payment service is not configured yet." });
    }

    const { serviceId, clientName, email, projectDetails } = req.body ?? {};
    const service = services.find((item) => item.id === serviceId);

    if (!service) return res.status(400).json({ error: "Please select a valid service." });

    if (
        typeof clientName !== "string" || clientName.trim().length < 2 || clientName.trim().length > 100 ||
        typeof email !== "string" || email.trim().length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof projectDetails !== "string" || projectDetails.trim().length < 10 || projectDetails.trim().length > 2000
    ) {
        return res.status(400).json({ error: "Enter a valid name, email address, and project description." });
    }

    const orderId = `service_${Date.now()}_${randomUUID()}`;
    const orderDetails = {
        serviceId: service.id,
        serviceName: service.name,
        clientName: clientName.trim(),
        email: email.trim(),
        projectDetails: projectDetails.trim(),
    };

    const payload = {
        amount: String(service.price),
        currency: "USDT",
        order_id: orderId,
        url_return: `${siteUrl}/services?payment=cancelled`,
        url_success: `${siteUrl}/services?payment=success`,
        url_callback: `${backendUrl.replace(/\/$/, "")}/api/cryptomus/webhook`,
        lifetime: 3600,
        additional_data: JSON.stringify(orderDetails),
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

        return res.status(200).json({ paymentUrl: result.result.url, orderId });
    } catch (error) {
        console.error("Cryptomus request failed:", error);
        return res.status(502).json({ error: "Unable to connect to the payment provider." });
    }
}
