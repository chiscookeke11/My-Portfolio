import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { services } from "../../data/services";

export default function Services() {
    const [searchParams] = useSearchParams();
    const [selectedService, setSelectedService] = useState<string>("");
    const [clientName, setClientName] = useState("");
    const [email, setEmail] = useState("");
    const [projectDetails, setProjectDetails] = useState("");
    const [isCreatingInvoice, setIsCreatingInvoice] = useState(false);
    const [paymentError, setPaymentError] = useState("");

    const paymentStatus = searchParams.get("payment");

    const handlePayment = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!selectedService) {
            setPaymentError("Please select a service.");
            return;
        }

        setPaymentError("");
        setIsCreatingInvoice(true);

        try {
            const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
            if (!apiBaseUrl) {
                throw new Error("Payment API is not configured. Please try again later.");
            }

            const response = await fetch(`${apiBaseUrl}/api/cryptomus/create-invoice`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: selectedService,
                    clientName: clientName.trim(),
                    email: email.trim(),
                    projectDetails: projectDetails.trim(),
                }),
            });

            const responseText = await response.text();

            let result;
            try {
                result = responseText ? JSON.parse(responseText) : {};
            } catch {
                throw new Error(
                    `Server returned an invalid response (${response.status}). Please try again.`
                );
            }

            if (!response.ok || !result.paymentUrl) {
                throw new Error(
                    result.error || `Unable to create invoice (${response.status}).`
                );
            }

            window.location.assign(result.paymentUrl);
        } catch (error) {
            const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
            setPaymentError(message);
            toast.error(message);
            setIsCreatingInvoice(false);
        }
    };

    return (
        <>
            <Helmet>
                <title>Services | Work With Chinedu</title>
                <meta name="description" content="Explore fixed-price software engineering, web development, AI/ML, RAG, AI agent, and technical consultation services. Pay securely in USDT." />
                <link rel="canonical" href="https://www.okekechinedu.xyz/services" />
                <meta property="og:title" content="Services | Work With Chinedu" />
                <meta property="og:description" content="Fixed-price software engineering and AI services, payable securely in USDT." />
                <meta property="og:url" content="https://www.okekechinedu.xyz/services" />
            </Helmet>

            <section className="w-full px-[5%] py-14 md:py-24">
                <div className="max-w-350 mx-auto flex flex-col gap-12">
                    <header className="max-w-3xl flex flex-col gap-4">
                        <p className="text-sm uppercase tracking-[0.2em] text-white/50">Services & pricing</p>
                        <h1 className="text-4xl md:text-6xl font-semibold">Let's build something useful.</h1>
                        <p className="text-white/65 leading-relaxed md:text-lg">
                            Choose a service package, review what's included, and pay its fixed price securely in USDT through Cryptomus.
                        </p>
                    </header>

                    {paymentStatus === "success" && (
                        <div role="status" className="border border-emerald-400/40 bg-emerald-400/10 rounded-xl p-5">
                            <h2 className="font-semibold text-emerald-300">You've returned from the payment page.</h2>
                            <p className="text-sm text-white/70 mt-1">Your payment is not considered confirmed until Cryptomus verifies it. I'll use the payment notification to confirm the order.</p>
                        </div>
                    )}
                    {paymentStatus === "cancelled" && (
                        <div role="status" className="border border-amber-300/30 bg-amber-300/10 rounded-xl p-5 text-white/80">
                            Payment was cancelled or not completed. You can try again whenever you're ready.
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {services.map((service) => (
                            <article key={service.id} className={`rounded-2xl border p-6 flex flex-col gap-5 transition-colors ${selectedService === service.id ? "border-white bg-white/[0.06]" : "border-white/15 bg-white/[0.02]"}`}>
                                <div className="flex items-start justify-between gap-4">
                                    <h2 className="text-xl font-semibold">{service.name}</h2>
                                    <span className="whitespace-nowrap text-lg font-semibold">{service.price} <span className="text-sm text-white/50">USDT</span></span>
                                </div>
                                <p className="text-sm text-white/60 leading-relaxed">{service.summary}</p>
                                <div className="flex-1">
                                    <p className="text-xs uppercase tracking-wider text-white/40 mb-3">What's included</p>
                                    <ul className="flex flex-col gap-2">
                                        {service.deliverables.map((item) => (
                                            <li key={item} className="text-sm text-white/75 flex gap-2">
                                                <span className="text-emerald-300">✓</span>{item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedService(service.id);
                                        setPaymentError("");
                                        document.getElementById("service-order-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
                                    }}
                                    className={`w-full rounded-lg px-4 py-3 font-semibold transition-colors ${selectedService === service.id ? "bg-white text-black" : "border border-white/25 text-white hover:bg-white hover:text-black"}`}
                                >
                                    {selectedService === service.id ? "Selected" : "Choose this service"}
                                </button>
                            </article>
                        ))}
                    </div>

                    <form id="service-order-form" onSubmit={handlePayment} className="scroll-mt-24 max-w-3xl w-full mx-auto border border-white/15 bg-white/[0.03] rounded-2xl p-6 md:p-8 flex flex-col gap-5">
                        <div>
                            <p className="text-sm uppercase tracking-[0.18em] text-white/45">Get started</p>
                            <h2 className="text-2xl md:text-3xl font-semibold mt-2">Service request & payment</h2>
                            <p className="text-sm text-white/60 mt-2">Share your details so I know who the order is for and what you want to build.</p>
                        </div>

                        <label className="flex flex-col gap-2 text-sm text-white/75">
                            Selected service
                            <select required value={selectedService} onChange={(event) => setSelectedService(event.target.value)} className="w-full rounded-lg border border-white/20 bg-[#151515] px-4 py-3 text-white outline-none focus:border-white/60">
                                <option value="">Choose a service</option>
                                {services.map((service) => <option key={service.id} value={service.id}>{service.name} — {service.price} USDT</option>)}
                            </select>
                        </label>

                        {selectedService && (
                            <div className="rounded-lg bg-white/[0.06] p-4 flex items-center justify-between gap-3">
                                <span className="text-sm text-white/65">Fixed package price</span>
                                <strong className="text-xl">{services.find((service) => service.id === selectedService)?.price} USDT</strong>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="flex flex-col gap-2 text-sm text-white/75">
                                Full name
                                <input required maxLength={100} autoComplete="name" value={clientName} onChange={(event) => setClientName(event.target.value)} placeholder="Your name" className="rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/60" />
                            </label>
                            <label className="flex flex-col gap-2 text-sm text-white/75">
                                Email address
                                <input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/60" />
                            </label>
                        </div>

                        <label className="flex flex-col gap-2 text-sm text-white/75">
                            Project details
                            <textarea required minLength={10} maxLength={2000} rows={5} value={projectDetails} onChange={(event) => setProjectDetails(event.target.value)} placeholder="Briefly describe what you need, your goals, and any important requirements." className="rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/60 resize-y" />
                        </label>

                        {paymentError && <p role="alert" className="text-sm text-red-400">{paymentError}</p>}

                        <button type="submit" disabled={isCreatingInvoice || !selectedService} className="w-full rounded-lg bg-white text-black font-semibold px-5 py-4 hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                            {isCreatingInvoice ? "Preparing secure payment..." : "Continue to Cryptomus"}
                        </button>
                        <p className="text-xs text-white/45 leading-relaxed">
                            Prices are fixed package prices in USDT. The payment is processed by Cryptomus. Work begins after payment confirmation and agreement on the project requirements. Anything outside the listed package will be discussed separately.
                        </p>
                    </form>
                </div>
            </section>
        </>
    );
}
