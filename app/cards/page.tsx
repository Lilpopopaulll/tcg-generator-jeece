'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card as CardType, Attack, CardType as Type } from '@/types/card';
import CardsTable from '@/components/CardsTable';
import { ArrowLeft, Plus, Save, X } from 'lucide-react';

export default function CardsPage() {
    const [cards, setCards] = useState<CardType[]>([]);
    const [isCreating, setIsCreating] = useState(false);
    const [editingCard, setEditingCard] = useState<CardType | null>(null);
    const [formData, setFormData] = useState<Partial<CardType>>({
        name: '',
        description: '',
        attacks: [],
        rarity: 'Commune',
        type: 'Normal',
        hp: 100,
        isExclusive: false,
        bonus: '',
    });

    const handleCreateOrUpdate = () => {
        if (!formData.name) {
            alert('Le nom de la carte est obligatoire');
            return;
        }

        if (editingCard) {
            setCards(prev => prev.map(c => c.id === editingCard.id ? { ...editingCard, ...formData } : c));
            setEditingCard(null);
        } else {
            const newCard: CardType = {
                id: `card-${Date.now()}`,
                name: formData.name!,
                description: formData.description || '',
                attacks: formData.attacks || [],
                rarity: formData.rarity || 'Commune',
                type: formData.type || 'Normal',
                hp: formData.hp || 100,
                isExclusive: formData.isExclusive || false,
                bonus: formData.bonus || '',
            };
            setCards(prev => [...prev, newCard]);
        }

        setFormData({
            name: '',
            description: '',
            attacks: [],
            rarity: 'Commune',
            type: 'Normal',
            hp: 100,
            isExclusive: false,
            bonus: '',
        });
        setIsCreating(false);
    };

    const handleAddAttack = () => {
        const newAttack: Attack = {
            id: `attack-${Date.now()}`,
            name: 'Nouvelle Attaque',
            cost: [],
            damage: '0',
            description: '',
        };
        setFormData(prev => ({
            ...prev,
            attacks: [...(prev.attacks || []), newAttack],
        }));
    };

    const handleUpdateAttack = (index: number, field: keyof Attack, value: any) => {
        setFormData(prev => ({
            ...prev,
            attacks: prev.attacks?.map((attack, i) =>
                i === index ? { ...attack, [field]: value } : attack
            ),
        }));
    };

    const handleDeleteAttack = (index: number) => {
        setFormData(prev => ({
            ...prev,
            attacks: prev.attacks?.filter((_, i) => i !== index),
        }));
    };

    const handleEdit = (card: CardType) => {
        setEditingCard(card);
        setFormData(card);
        setIsCreating(true);
    };

    const handleCancel = () => {
        setIsCreating(false);
        setEditingCard(null);
        setFormData({
            name: '',
            description: '',
            attacks: [],
            rarity: 'Commune',
            type: 'Normal',
            hp: 100,
            isExclusive: false,
            bonus: '',
        });
    };

    return (
        <div className="min-h-screen bg-[#fafafa]">
            {/* Header */}
            <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
                <div className="w-full px-6 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                            <ArrowLeft size={20} />
                            <span className="font-medium">Retour</span>
                        </Link>

                        <h1 className="text-xl font-semibold text-gray-900">
                            Gestion des cartes
                        </h1>

                        <button
                            onClick={() => setIsCreating(!isCreating)}
                            className={isCreating ? "btn-secondary" : "btn-primary"}
                        >
                            {isCreating ? <X size={16} /> : <Plus size={16} />}
                            {isCreating ? 'Annuler' : 'Nouvelle carte'}
                        </button>
                    </div>
                </div>
            </header>

            <main className="w-full px-6 py-8">
                {/* Create/Edit Form */}
                {isCreating && (
                    <div className="card p-6 mb-8 animate-fadeIn">
                        <h2 className="text-lg font-semibold text-gray-900 mb-6">
                            {editingCard ? 'Modifier la carte' : 'Créer une nouvelle carte'}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input-field"
                                    placeholder="Nom de la carte"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                                <select
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Type })}
                                    className="input-field"
                                >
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
                                <label className="block text-sm font-medium text-gray-700 mb-2">PV</label>
                                <input
                                    type="number"
                                    value={formData.hp}
                                    onChange={(e) => setFormData({ ...formData, hp: parseInt(e.target.value) })}
                                    className="input-field"
                                    min="10"
                                    max="999"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Rareté</label>
                                <select
                                    value={formData.rarity}
                                    onChange={(e) => setFormData({ ...formData, rarity: e.target.value as any })}
                                    className="input-field"
                                >
                                    <option value="Commune">Commune</option>
                                    <option value="Peu commune">Peu commune</option>
                                    <option value="Rare">Rare</option>
                                    <option value="Rare Holo">Rare Holo</option>
                                    <option value="Ultra Rare">Ultra Rare</option>
                                    <option value="Secrète">Secrète</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="input-field"
                                    rows={3}
                                    placeholder="Description de la carte..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Bonus</label>
                                <input
                                    type="text"
                                    value={formData.bonus}
                                    onChange={(e) => setFormData({ ...formData, bonus: e.target.value })}
                                    className="input-field"
                                    placeholder="Ex: +10 dégâts"
                                />
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="exclusive"
                                    checked={formData.isExclusive}
                                    onChange={(e) => setFormData({ ...formData, isExclusive: e.target.checked })}
                                    className="w-4 h-4 rounded border-gray-300"
                                />
                                <label htmlFor="exclusive" className="text-sm font-medium text-gray-700">
                                    Carte Exclusive
                                </label>
                            </div>
                        </div>

                        {/* Attacks */}
                        <div className="border-t border-gray-200 pt-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-semibold text-gray-900">Attaques</h3>
                                <button onClick={handleAddAttack} className="btn-secondary text-sm">
                                    <Plus size={14} />
                                    Ajouter
                                </button>
                            </div>

                            <div className="space-y-4">
                                {formData.attacks?.map((attack, index) => (
                                    <div key={attack.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1.5">Nom</label>
                                                <input
                                                    type="text"
                                                    value={attack.name}
                                                    onChange={(e) => handleUpdateAttack(index, 'name', e.target.value)}
                                                    className="input-field"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1.5">Dégâts</label>
                                                <input
                                                    type="text"
                                                    value={attack.damage}
                                                    onChange={(e) => handleUpdateAttack(index, 'damage', e.target.value)}
                                                    className="input-field"
                                                    placeholder="Ex: 50, 30+, 100×"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-xs font-medium text-gray-700 mb-1.5">Description</label>
                                                <textarea
                                                    value={attack.description}
                                                    onChange={(e) => handleUpdateAttack(index, 'description', e.target.value)}
                                                    className="input-field"
                                                    rows={2}
                                                />
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteAttack(index)}
                                            className="text-sm text-red-600 hover:text-red-700 font-medium"
                                        >
                                            Supprimer
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                            <button onClick={handleCreateOrUpdate} className="btn-primary">
                                <Save size={16} />
                                {editingCard ? 'Enregistrer' : 'Créer'}
                            </button>
                            <button onClick={handleCancel} className="btn-secondary">
                                Annuler
                            </button>
                        </div>
                    </div>
                )}

                {/* Cards Table */}
                <CardsTable
                    cards={cards}
                    onDeleteCard={(id) => setCards(prev => prev.filter(c => c.id !== id))}
                    onEditCard={handleEdit}
                />
            </main>
        </div>
    );
}
