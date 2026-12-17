import { useEffect, useMemo, useState } from "react";
import KnowledgeCard from "../../components/website-components/KnowledgeCard";
import { supabase } from "../../utils/supabase";
import { Knowledge_content_Preview } from "../../types/types";
import KnowledgeCardSkeleton from "../../components/website-components/KnowledgeCardSkeleton";
import { categoryOptions } from "../../data/form_data";
import { Helmet } from "react-helmet-async";

const presetAmounts = ["2", "5", "10", "20"];

export default function KnowledgeHub() {
    const [content, setContent] = useState<null | Knowledge_content_Preview[]>(null);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedAmount, setSelectedAmount] = useState("5");
    const [customAmount, setCustomAmount] = useState("");
    const [useCustomAmount, setUseCustomAmount] = useState(false);
    const [isCreatingInvoice, setIsCreatingInvoice] = useState(false);
    const [paymentError, setPaymentError] = useState("");
    const [isCoffeeModalOpen, setIsCoffeeModalOpen] = useState(false);

    const getKnowledgeContent = async () => {
        const { data, error } = await supabase
            .from("knowledge_hub")
            .select("image_url, title, id, category, tagline")
            .eq("status", "Published");

        if (error) {
            console.error("Failed to fetch data:", error);
            setContent([]);
            return;
        }

        setContent(data);
    };

    useEffect(() => {
        getKnowledgeContent();
    }, []);

    const filteredContent = useMemo(() => {
        if (!content) return [];
        if (selectedCategory === "All") return content;

        return content.filter((article) => article.category === selectedCategory);
    }, [content, selectedCategory]);

    const handleCoffeeSupport = async () => {
        const amount = useCustomAmount ? customAmount.trim() : selectedAmount;
        const numericAmount = Number(amount);

        if (!amount || !Number.isFinite(numericAmount) || numericAmount < 1 || numericAmount > 500) {
            setPaymentError("Please enter an amount between 1 and 500 USDT.");
            return;
        }

        if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
            setPaymentError("Please use a valid amount with no more than two decimal places.");
            return;
        }

        setPaymentError("");
        setIsCreatingInvoice(true);

        try {
            const response = await fetch("/api/cryptomus/create-invoice", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount }),
            });

            const result = await response.json();

            if (!response.ok || !result.paymentUrl) {
                throw new Error(result.error || "Unable to start the payment. Please try again.");
            }

            window.location.assign(result.paymentUrl);
        } catch (error) {
            setPaymentError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
            setIsCreatingInvoice(false);
        }
    };

    return (
        <>
            <Helmet>
                <title>Knowledge Hub | Chinedu Okeke</title>
                <meta
                    name="description"
                    content="Explore insights, articles, and practical knowledge on AI Engineering, Machine Learning, Data Protection, Software Engineering, and emerging technologies."
                />
                <meta name="author" content="Chinedu Emmanuel Okeke" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <link rel="canonical" href="https://www.okekechinedu.xyz/knowledge-hub" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Chinedu Emmanuel Okeke" />
                <meta property="og:title" content="Knowledge Hub | Chinedu Okeke" />
                <meta
                    property="og:description"
                    content="Explore insights, articles, and practical knowledge on AI Engineering, Machine Learning, Data Protection, Software Engineering, and emerging technologies."
                />
                <meta property="og:url" content="https://www.okekechinedu.xyz/knowledge-hub" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@Chisco_js" />
                <meta name="twitter:creator" content="@Chisco_js" />
                <meta name="twitter:title" content="Knowledge Hub | Chinedu Okeke" />
                <meta
                    name="twitter:description"
                    content="Explore insights, articles, and practical knowledge on AI Engineering, Machine Learning, Data Protection, Software Engineering, and emerging technologies."
                />
            </Helmet>

            <div className="w-full px-[4%] flex flex-col items-start gap-20 md:gap-28 py-2 md:py-20">
                <div className="w-full max-w-375 mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                    <h2 className="text-4xl md:text-7xl">Knowledge Hub</h2>

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="bg-white text-black w-fit ml-auto px-1 md:px-4 py-2 cursor-pointer outline-none"
                    >
                        <option value="All">All Categories</option>
                        {categoryOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="w-full px-4 md:px-0 max-w-375 mx-auto grid grid-cols-1 md:grid-cols-3 gap-7 gap-y-10 place-items-center justify-center">
                    {content === null ? (
                        Array.from({ length: 6 }).map((_, index) => (
                            <KnowledgeCardSkeleton key={index} />
                        ))
                    ) : filteredContent.length > 0 ? (
                        filteredContent.map((article) => (
                            <KnowledgeCard data={article} key={article.id} />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500">
                            No articles available in this category.
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => {
                        setPaymentError("");
                        setIsCoffeeModalOpen(true);
                    }}
                    className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3 font-semibold shadow-xl hover:bg-white/90 transition-colors"
                    aria-haspopup="dialog"
                    aria-expanded={isCoffeeModalOpen}
                >
                    <span aria-hidden="true">☕</span>
                    Buy me a coffee
                </button>

                {isCoffeeModalOpen && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget && !isCreatingInvoice) {
                                setIsCoffeeModalOpen(false);
                            }
                        }}
                    >
                        <section
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="coffee-modal-title"
                            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#101010] p-6 md:p-8 shadow-2xl"
                        >
                            <button
                                type="button"
                                onClick={() => setIsCoffeeModalOpen(false)}
                                disabled={isCreatingInvoice}
                                aria-label="Close coffee support dialog"
                                className="absolute right-5 top-5 text-white/60 hover:text-white text-2xl disabled:opacity-40"
                            >
                                ×
                            </button>

                            <div className="flex flex-col items-center text-center gap-4 pt-2">
                                <div className="text-3xl" aria-hidden="true">☕</div>
                                <div className="flex flex-col gap-2">
                                    <h2 id="coffee-modal-title" className="text-2xl md:text-3xl font-semibold">
                                        Enjoying what I share?
                                    </h2>
                                    <p className="text-white/70 leading-relaxed">
                                        If any of my articles or resources have been helpful, you can support my work with a coffee. Every contribution is appreciated.
                                    </p>
                                </div>

                                <div className="w-full flex flex-col gap-4 mt-2">
                                    <p className="text-sm text-white/60">Choose an amount to contribute</p>
                                    <div className="grid grid-cols-4 gap-2">
                                        {presetAmounts.map((amount) => (
                                            <button
                                                key={amount}
                                                type="button"
                                                onClick={() => {
                                                    setUseCustomAmount(false);
                                                    setSelectedAmount(amount);
                                                    setPaymentError("");
                                                }}
                                                aria-pressed={!useCustomAmount && selectedAmount === amount}
                                                className={`rounded-lg border px-2 py-3 text-sm md:text-base transition-colors ${
                                                    !useCustomAmount && selectedAmount === amount
                                                        ? "bg-white text-black border-white"
                                                        : "border-white/20 text-white hover:border-white/60"
                                                }`}
                                            >
                                                {amount} USDT
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setUseCustomAmount(true);
                                            setPaymentError("");
                                        }}
                                        aria-pressed={useCustomAmount}
                                        className={`text-sm underline underline-offset-4 self-center ${
                                            useCustomAmount ? "text-white" : "text-white/60 hover:text-white"
                                        }`}
                                    >
                                        Enter a custom amount
                                    </button>

                                    {useCustomAmount && (
                                        <label className="flex flex-col items-start gap-2 text-sm text-white/70">
                                            Custom amount (USDT)
                                            <input
                                                type="number"
                                                min="1"
                                                max="500"
                                                step="0.01"
                                                value={customAmount}
                                                onChange={(event) => setCustomAmount(event.target.value)}
                                                placeholder="e.g. 7.50"
                                                className="w-full rounded-lg bg-black border border-white/20 px-4 py-3 text-white outline-none focus:border-white/60"
                                            />
                                        </label>
                                    )}

                                    {paymentError && (
                                        <p role="alert" className="text-sm text-red-400">{paymentError}</p>
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleCoffeeSupport}
                                        disabled={isCreatingInvoice}
                                        className="w-full rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-white/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {isCreatingInvoice ? "Preparing payment..." : "☕ Continue to payment"}
                                    </button>
                                    <p className="text-xs text-white/45 leading-relaxed">
                                        Payments are processed by Cryptomus in USDT. Contributions are optional and any amount is appreciated.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </>
    );
}
