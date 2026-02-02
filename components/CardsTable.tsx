'use client';

import { useState } from 'react';
import { Card, CardRarity, CardType } from '@/types/card';
import { exportCardsToExcel } from '@/lib/excel';
import { Trash2, Download, Search } from 'lucide-react';

interface CardsTableProps {
    cards: Card[];
    onDeleteCard: (id: string) => void;
    onEditCard: (card: Card) => void;
}

export default function CardsTable({ cards, onDeleteCard, onEditCard }: CardsTableProps) {
    const [filterType, setFilterType] = useState<CardType | 'Tous'>('Tous');
    const [filterRarity, setFilterRarity] = useState<CardRarity | 'Tous'>('Tous');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCards = cards.filter(card => {
        const matchesType = filterType === 'Tous' || card.type === filterType;
        const matchesRarity = filterRarity === 'Tous' || card.rarity === filterRarity;
        const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            card.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesType && matchesRarity && matchesSearch;
    });

    const handleExport = () => {
        exportCardsToExcel(filteredCards);
    };

    const typeColors: Record<CardType, string> = {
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

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="card p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Filtres et recherche</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>

                    <div>
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value as CardType | 'Tous')}
                            className="input-field"
                        >
                            <option value="Tous">Tous les types</option>
                            <option value="Feu">Feu</option>
                            <option value="Eau">Eau</option>
                            <option value="Plante">Plante</option>
                            <option value="Électrique">Électrique</option>
                            <option value="Psy">Psy</option>
                            <option value="Combat">Combat</option>
                            <option value="Obscurité">Obscurité</option>
                            <option value="Métal">Métal</option>
                            <option value="Fée">Fée</option>
                            <option value="Dragon">Dragon</option>
                            <option value="Normal">Normal</option>
                            <option value="Incolore">Incolore</option>
                        </select>
                    </div>

                    <div>
                        <select
                            value={filterRarity}
                            onChange={(e) => setFilterRarity(e.target.value as CardRarity | 'Tous')}
                            className="input-field"
                        >
                            <option value="Tous">Toutes les raretés</option>
                            <option value="Commune">Commune</option>
                            <option value="Peu commune">Peu commune</option>
                            <option value="Rare">Rare</option>
                            <option value="Rare Holo">Rare Holo</option>
                            <option value="Ultra Rare">Ultra Rare</option>
                            <option value="Secrète">Secrète</option>
                        </select>
                    </div>

                    <button
                        onClick={handleExport}
                        className="btn-secondary justify-center"
                    >
                        <Download size={16} />
                        Exporter
                    </button>
                </div>

                <div className="mt-4 text-sm text-gray-600">
                    {filteredCards.length} carte{filteredCards.length !== 1 ? 's' : ''}
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th className="table-header">Nom</th>
                                <th className="table-header">Type</th>
                                <th className="table-header">PV</th>
                                <th className="table-header">Rareté</th>
                                <th className="table-header">Attaques</th>
                                <th className="table-header">Statut</th>
                                <th className="table-header"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCards.map(card => (
                                <tr
                                    key={card.id}
                                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                                    onClick={() => onEditCard(card)}
                                >
                                    <td className="table-cell">
                                        <div>
                                            <div className="font-medium text-gray-900">{card.name}</div>
                                            {card.description && (
                                                <div className="text-xs text-gray-500 line-clamp-1 mt-0.5">{card.description}</div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="table-cell">
                                        <span className={`badge ${typeColors[card.type]}`}>
                                            {card.type}
                                        </span>
                                    </td>
                                    <td className="table-cell">
                                        <span className="font-semibold text-gray-900">{card.hp}</span>
                                    </td>
                                    <td className="table-cell">
                                        <span className="text-sm text-gray-600">{card.rarity}</span>
                                    </td>
                                    <td className="table-cell">
                                        <div className="space-y-1">
                                            {card.attacks.slice(0, 2).map(attack => (
                                                <div key={attack.id} className="text-xs text-gray-600">
                                                    <span className="font-medium text-gray-900">{attack.name}</span>
                                                    {attack.damage && (
                                                        <span className="ml-2 text-gray-500">{attack.damage}</span>
                                                    )}
                                                </div>
                                            ))}
                                            {card.attacks.length > 2 && (
                                                <div className="text-xs text-gray-400">+{card.attacks.length - 2} autre(s)</div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="table-cell">
                                        <div className="flex gap-1.5">
                                            {card.isExclusive && (
                                                <span className="badge bg-amber-50 text-amber-700 border-amber-200">Exclusif</span>
                                            )}
                                            {card.bonus && (
                                                <span className="badge bg-emerald-50 text-emerald-700 border-emerald-200">Bonus</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="table-cell">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onDeleteCard(card.id);
                                            }}
                                            className="text-gray-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredCards.length === 0 && (
                        <div className="empty-state">
                            <p className="text-gray-500 font-medium">Aucune carte trouvée</p>
                            <p className="text-sm text-gray-400 mt-1">Essayez de modifier vos filtres</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
