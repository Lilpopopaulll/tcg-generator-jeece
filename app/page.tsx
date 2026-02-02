'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card as CardType, CardTemplate } from '@/types/card';
import TemplateManager from '@/components/TemplateManager';
import CardGenerator from '@/components/CardGenerator';
import { Upload, Table2, Layers, BarChart3, Star } from 'lucide-react';
import { parseExcelToCards } from '@/lib/excel';

export default function Home() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [templates, setTemplates] = useState<CardTemplate[]>([]);
  const [activeTab, setActiveTab] = useState<'generator' | 'templates'>('generator');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const importedCards = await parseExcelToCards(file);
      setCards(prev => [...prev, ...importedCards]);
      alert(`${importedCards.length} carte(s) importée(s) avec succès !`);
    } catch (error) {
      alert('Erreur lors de l\'import du fichier Excel');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <Layers className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">TCG Generator</h1>
                <p className="text-xs text-gray-500">Créez vos cartes personnalisées</p>
              </div>
            </div>

            <nav className="flex items-center gap-3">
              <Link href="/cards" className="btn-secondary">
                <Table2 size={16} />
                <span>Tableau</span>
              </Link>

              <label className="btn-primary cursor-pointer">
                <Upload size={16} />
                <span>Importer</span>
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <BarChart3 size={20} className="text-gray-700" />
              </div>
              <span className="text-2xl font-semibold text-gray-900">{cards.length}</span>
            </div>
            <p className="text-sm font-medium text-gray-600">Total des cartes</p>
            <p className="text-xs text-gray-500 mt-1">Cartes dans votre collection</p>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Layers size={20} className="text-gray-700" />
              </div>
              <span className="text-2xl font-semibold text-gray-900">{templates.length}</span>
            </div>
            <p className="text-sm font-medium text-gray-600">Templates</p>
            <p className="text-xs text-gray-500 mt-1">Designs personnalisés</p>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Star size={20} className="text-gray-700" />
              </div>
              <span className="text-2xl font-semibold text-gray-900">
                {cards.filter(c => c.isExclusive).length}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-600">Cartes exclusives</p>
            <p className="text-xs text-gray-500 mt-1">Éditions limitées</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('generator')}
              className={`tab ${activeTab === 'generator' ? 'tab-active' : ''}`}
            >
              Générateur de cartes
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`tab ${activeTab === 'templates' ? 'tab-active' : ''}`}
            >
              Gestion des templates
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fadeIn">
          {activeTab === 'generator' && (
            <CardGenerator cards={cards} templates={templates} />
          )}
          {activeTab === 'templates' && (
            <TemplateManager
              templates={templates}
              onAddTemplate={(template) => setTemplates(prev => [...prev, template])}
              onDeleteTemplate={(id) => setTemplates(prev => prev.filter(t => t.id !== id))}
              onUpdateTemplate={(template) =>
                setTemplates(prev => prev.map(t => t.id === template.id ? template : t))
              }
            />
          )}
        </div>
      </main>
    </div>
  );
}
