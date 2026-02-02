'use client';

import { useState, useRef } from 'react';
import { Card as CardType, CardTemplate } from '@/types/card';
import Card from './Card';
import { Download, Eye, CheckSquare, Square } from 'lucide-react';
import html2canvas from 'html2canvas';

interface CardGeneratorProps {
    cards: CardType[];
    templates: CardTemplate[];
}

export default function CardGenerator({ cards, templates }: CardGeneratorProps) {
    const [selectedCards, setSelectedCards] = useState<string[]>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<string>('');
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    const getTemplateForCard = (card: CardType): string | undefined => {
        if (!selectedTemplate) return undefined;

        const template = templates.find(t => t.id === selectedTemplate);
        if (!template) return undefined;

        if (template.type && template.type !== card.type) return undefined;
        if (template.rarity && template.rarity !== card.rarity) return undefined;

        return template.imageUrl;
    };

    const handleCardSelection = (cardId: string) => {
        setSelectedCards(prev =>
            prev.includes(cardId)
                ? prev.filter(id => id !== cardId)
                : [...prev, cardId]
        );
    };

    const handleSelectAll = () => {
        if (selectedCards.length === cards.length) {
            setSelectedCards([]);
        } else {
            setSelectedCards(cards.map(c => c.id));
        }
    };

    const downloadCard = async (cardId: string) => {
        const element = cardRefs.current[cardId];
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                backgroundColor: null,
                scale: 2,
            });

            const link = document.createElement('a');
            link.download = `carte-${cardId}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (error) {
            console.error('Erreur lors du téléchargement:', error);
            alert('Erreur lors du téléchargement de la carte');
        }
    };

    const downloadAllSelected = async () => {
        for (const cardId of selectedCards) {
            await downloadCard(cardId);
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    };

    const selectedCardObjects = cards.filter(c => selectedCards.includes(c.id));

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Générateur de cartes</h2>
                    <p className="text-sm text-gray-500 mt-1">Sélectionnez et téléchargez vos cartes</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setIsPreviewMode(!isPreviewMode)}
                        className="btn-secondary"
                    >
                        <Eye size={16} />
                        {isPreviewMode ? 'Sélection' : 'Aperçu'}
                    </button>
                    {selectedCards.length > 0 && (
                        <button
                            onClick={downloadAllSelected}
                            className="btn-primary"
                        >
                            <Download size={16} />
                            Télécharger ({selectedCards.length})
                        </button>
                    )}
                </div>
            </div>

            {/* Template Selection */}
            <div className="card p-6">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Template (optionnel)
                </label>
                <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="input-field max-w-md"
                >
                    <option value="">Design par défaut</option>
                    {templates.map(template => (
                        <option key={template.id} value={template.id}>
                            {template.name}
                            {template.type && ` - ${template.type}`}
                            {template.rarity && ` - ${template.rarity}`}
                        </option>
                    ))}
                </select>
                {selectedTemplate && (
                    <p className="text-xs text-gray-500 mt-2">
                        Le template s'applique uniquement aux cartes correspondantes
                    </p>
                )}
            </div>

            {/* Card Selection */}
            {!isPreviewMode && (
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-gray-900">
                            Sélectionner les cartes
                        </h3>
                        <button
                            onClick={handleSelectAll}
                            className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                        >
                            {selectedCards.length === cards.length ? 'Tout désélectionner' : 'Tout sélectionner'}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {cards.map(card => (
                            <div
                                key={card.id}
                                onClick={() => handleCardSelection(card.id)}
                                className={`cursor-pointer p-3 rounded-lg border-2 transition-all ${selectedCards.includes(card.id)
                                        ? 'border-black bg-gray-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-start gap-2">
                                    {selectedCards.includes(card.id) ? (
                                        <CheckSquare size={18} className="text-black shrink-0 mt-0.5" />
                                    ) : (
                                        <Square size={18} className="text-gray-400 shrink-0 mt-0.5" />
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-gray-900 text-sm truncate">{card.name}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{card.type} • {card.rarity}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Preview Mode */}
            {isPreviewMode && selectedCardObjects.length > 0 && (
                <div className="space-y-6">
                    <div className="card p-4">
                        <p className="text-sm text-gray-600">
                            Aperçu de {selectedCardObjects.length} carte{selectedCardObjects.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {selectedCardObjects.map(card => (
                            <div key={card.id} className="space-y-3">
                                <div ref={el => { cardRefs.current[card.id] = el; }}>
                                    <Card
                                        card={card}
                                        template={getTemplateForCard(card)}
                                    />
                                </div>
                                <button
                                    onClick={() => downloadCard(card.id)}
                                    className="w-full btn-secondary justify-center"
                                >
                                    <Download size={16} />
                                    Télécharger
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty States */}
            {cards.length === 0 && (
                <div className="empty-state">
                    <p className="text-gray-500 font-medium">Aucune carte disponible</p>
                    <p className="text-sm text-gray-400 mt-1">Importez ou créez des cartes pour commencer</p>
                </div>
            )}

            {isPreviewMode && selectedCards.length === 0 && cards.length > 0 && (
                <div className="empty-state">
                    <p className="text-gray-500 font-medium">Aucune carte sélectionnée</p>
                    <button
                        onClick={() => setIsPreviewMode(false)}
                        className="btn-primary mt-4"
                    >
                        Sélectionner des cartes
                    </button>
                </div>
            )}

            {/* Hidden cards for download */}
            <div className="hidden">
                {selectedCardObjects.map(card => (
                    <div key={`hidden-${card.id}`} ref={el => { cardRefs.current[card.id] = el; }}>
                        <Card
                            card={card}
                            template={getTemplateForCard(card)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
