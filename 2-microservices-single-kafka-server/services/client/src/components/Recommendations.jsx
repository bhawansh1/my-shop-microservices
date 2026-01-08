"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { Loader2, Sparkles } from 'lucide-react';

const Recommendations = ({ cart }) => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reasoning, setReasoning] = useState("");

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                // Pointing to product-service port 8004
                const res = await axios.post('http://localhost:8004/recommend', { cart });
                setRecommendations(res.data.recommendations);
                setReasoning(res.data.reasoning);
            } catch (error) {
                console.error("Failed to fetch recommendations", error);
            } finally {
                setLoading(false);
            }
        };

        if (cart.length > 0) {
            fetchRecommendations();
        }
    }, [cart]);

    if (loading) {
        return (
            <div className="mt-8 border-t border-border pt-8 animate-pulse">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" /> AI Recommendations
                </h3>
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
            </div>
        );
    }

    if (recommendations.length === 0) return null;

    return (
        <div className="mt-12 border-t border-border pt-8">
            <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    AI Curated For You
                </h3>
            </div>

            {reasoning && (
                <p className="text-sm text-muted-foreground mb-6 italic border-l-2 border-primary pl-4">
                    "{reasoning}"
                </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((item) => (
                    <div key={item.id} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 group">
                        <div className="relative h-40 overflow-hidden">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-4">
                            <h4 className="font-bold text-foreground truncate">{item.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1 mb-3">{item.category}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-primary font-bold">${item.price.toFixed(2)}</span>
                                <button className="text-xs bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1 rounded-full transition-colors">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Recommendations;
