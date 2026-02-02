'use client';

import { useState } from 'react';
import { CardTemplate, CardRarity, CardType } from '@/types/card';
import { Plus, Trash2, Image as ImageIcon, X } from 'lucide-react';

interface TemplateManagerProps {
    templates: CardTemplate[];
    onAddTemplate: (template: CardTemplate) => void;
    onDeleteTemplate: (id: string) => void;
    onUpdateTemplate: (template: CardTemplate) => void;
}

export default function TemplateManager({
    templates,
    onAddTemplate,
    onDeleteTemplate,
}: TemplateManagerProps) {
    const [isCreating, setIsCreating] = useState(false);
    const [newTemplate, setNewTemplate] = useState<Partial<CardTemplate>>({
        name: '',
        description: '',
        imageUrl: '',
    });

    const handleCreateTemplate = () => {
        if (!newTemplate.name || !newTemplate.imageUrl) {
            alert('Veuillez remplir le nom et l\'URL de l\'image');
            return;
        }

        const template: CardTemplate = {
            id: `template-${Date.now()}`,
            name: newTemplate.name,
            description: newTemplate.description || '',
            imageUrl: newTemplate.imageUrl,
            rarity: newTemplate.rarity,
            type: newTemplate.type,
        };

        onAddTemplate(template);
        setNewTemplate({ name: '', description: '', imageUrl: '' });
        setIsCreating(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Gestion des templates</h2>
                    <p className="text-sm text-gray-500 mt-1">Créez et gérez vos designs personnalisés</p>
                </div>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="btn-primary"
                >
                    {isCreating ? <X size={16} /> : <Plus size={16} />}
                    {isCreating ? 'Annuler' : 'Nouveau template'}
                </button>
            </div>

            {/* Create Form */}
            {isCreating && (
                <div className="card p-6 animate-fadeIn">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4">Nouveau template</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nom *
                            </label>
                            <input
                                type="text"
                                value={newTemplate.name}
                                onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                                className="input-field"
                                placeholder="Ex: Template Feu Classique"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                URL de l'image *
                            </label>
                            <input
                                type="text"
                                value={newTemplate.imageUrl}
                                onChange={(e) => setNewTemplate({ ...newTemplate, imageUrl: e.target.value })}
                                className="input-field"
                                placeholder="https://..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Type (optionnel)
                            </label>
                            <select
                                value={newTemplate.type || ''}
                                onChange={(e) => setNewTemplate({ ...newTemplate, type: e.target.value as CardType || undefined })}
                                className="input-field"
                            >
                                <option value="">Aucun type spécifique</option>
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Rareté (optionnel)
                            </label>
                            <select
                                value={newTemplate.rarity || ''}
                                onChange={(e) => setNewTemplate({ ...newTemplate, rarity: e.target.value as CardRarity || undefined })}
                                className="input-field"
                            >
                                <option value="">Aucune rareté spécifique</option>
                                <option value="Commune">Commune</option>
                                <option value="Peu commune">Peu commune</option>
                                <option value="Rare">Rare</option>
                                <option value="Rare Holo">Rare Holo</option>
                                <option value="Ultra Rare">Ultra Rare</option>
                                <option value="Secrète">Secrète</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                value={newTemplate.description}
                                onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
                                className="input-field"
                                rows={3}
                                placeholder="Description du template..."
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button onClick={handleCreateTemplate} className="btn-primary">
                            Créer le template
                        </button>
                        <button onClick={() => setIsCreating(false)} className="btn-secondary">
                            Annuler
                        </button>
                    </div>
                </div>
            )}

            {/* Templates Grid */}
            {templates.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.map((template) => (
                        <div key={template.id} className="card overflow-hidden group">
                            {/* Image */}
                            <div className="relative h-64 bg-gray-100">
                                {template.imageUrl ? (
                                    <img
                                        src={template.imageUrl}
                                        alt={template.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <ImageIcon size={48} className="text-gray-300" />
                                    </div>
                                )}

                                {/* Delete button */}
                                <button
                                    onClick={() => onDeleteTemplate(template.id)}
                                    className="absolute top-3 right-3 bg-white p-2 rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
                                {template.description && (
                                    <p className="text-sm text-gray-500 line-clamp-2 mb-3">{template.description}</p>
                                )}

                                <div className="flex gap-2 flex-wrap">
                                    {template.type && (
                                        <span className="badge bg-gray-100 text-gray-700 border-gray-200">
                                            {template.type}
                                        </span>
                                    )}
                                    {template.rarity && (
                                        <span className="badge bg-gray-100 text-gray-700 border-gray-200">
                                            {template.rarity}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Empty State */}
            {templates.length === 0 && !isCreating && (
                <div className="empty-state">
                    <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 font-medium">Aucun template créé</p>
                    <p className="text-sm text-gray-400 mt-1 mb-4">
                        Créez votre premier design personnalisé
                    </p>
                    <button onClick={() => setIsCreating(true)} className="btn-primary">
                        <Plus size={16} />
                        Créer un template
                    </button>
                </div>
            )}
        </div>
    );
}
