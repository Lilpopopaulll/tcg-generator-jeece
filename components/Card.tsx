'use client';

import { Card as CardType, CardType as Type } from '@/types/card';

interface CardProps {
    card: CardType;
    template?: string;
    onClick?: () => void;
}

const typeColors: Record<Type, string> = {
    Feu: 'type-fire',
    Eau: 'type-water',
    Plante: 'type-grass',
    Électrique: 'type-electric',
    Psy: 'type-psychic',
    Combat: 'type-fighting',
    Obscurité: 'type-darkness',
    Métal: 'type-metal',
    Fée: 'type-fairy',
    Dragon: 'type-dragon',
    Normal: 'type-normal',
    Incolore: 'type-colorless',
};

export default function Card({ card, template, onClick }: CardProps) {
    const typeClass = typeColors[card.type] || typeColors.Normal;

    return (
        <div
            onClick={onClick}
            className="relative w-80 h-[440px] bg-white rounded-xl overflow-hidden border-2 border-gray-200 shadow-sm cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-300"
            style={{
                backgroundImage: template ? `url(${template})` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Card Content */}
            <div className="relative h-full p-5 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">{card.name}</h2>
                        <span className={`badge ${typeClass}`}>{card.type}</span>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{card.hp}</div>
                        <div className="text-xs text-gray-500 font-medium">PV</div>
                    </div>
                </div>

                {/* Card Image Placeholder */}
                <div className="flex-1 bg-gray-50 rounded-lg mb-4 flex items-center justify-center border border-gray-200 overflow-hidden">
                    {card.imageUrl ? (
                        <img src={card.imageUrl} alt={card.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-6xl opacity-20">🎴</div>
                    )}
                </div>

                {/* Description */}
                {card.description && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-3 border border-gray-200">
                        <p className="text-xs text-gray-700 leading-relaxed">{card.description}</p>
                    </div>
                )}

                {/* Attacks */}
                <div className="space-y-2 mb-3">
                    {card.attacks.map((attack) => (
                        <div key={attack.id} className="bg-white rounded-lg p-3 border border-gray-200">
                            <div className="flex justify-between items-start mb-1">
                                <div className="flex items-center gap-2">
                                    <div className="flex gap-1">
                                        {attack.cost.map((cost, idx) => (
                                            <div
                                                key={idx}
                                                className={`w-4 h-4 rounded-full badge ${typeColors[cost]} text-[0px]`}
                                                title={cost}
                                            >
                                                •
                                            </div>
                                        ))}
                                    </div>
                                    <span className="font-semibold text-sm text-gray-900">{attack.name}</span>
                                </div>
                                <span className="font-bold text-sm text-gray-900">{attack.damage}</span>
                            </div>
                            {attack.description && (
                                <p className="text-xs text-gray-600 mt-1">{attack.description}</p>
                            )}
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs">
                    <div className="flex gap-2 flex-wrap">
                        <span className="badge bg-gray-100 text-gray-700 border border-gray-200">
                            {card.rarity}
                        </span>
                        {card.isExclusive && (
                            <span className="badge bg-amber-50 text-amber-700 border border-amber-200">
                                ⭐ Exclusif
                            </span>
                        )}
                    </div>
                    {card.bonus && (
                        <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {card.bonus}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
