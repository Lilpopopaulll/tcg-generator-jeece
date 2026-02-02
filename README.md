# 🎴 TCG Generator Pro

Application Next.js moderne pour créer, gérer et générer vos propres cartes de TCG Pokemon-like.

## ✨ Fonctionnalités

### 🎯 Gestion des Cartes
- **Tableau complet** : Visualisez toutes vos cartes avec filtres par type, rareté et recherche
- **CRUD complet** : Créez, modifiez et supprimez des cartes
- **Import Excel** : Importez vos cartes depuis un fichier Excel (.xlsx)
- **Export Excel** : Exportez vos cartes pour les sauvegarder ou les partager

### 🎨 Templates Personnalisés
- **Créez des templates** : Uploadez vos propres designs de cartes
- **Association intelligente** : Associez les templates aux types et raretés
- **Prévisualisation** : Voyez vos templates avant de les appliquer

### ⚡ Générateur de Cartes
- **Sélection multiple** : Choisissez les cartes à générer
- **Application de templates** : Appliquez vos templates personnalisés
- **Aperçu avant téléchargement** : Visualisez vos cartes avant de les télécharger
- **Téléchargement** : Téléchargez une carte ou toutes les cartes sélectionnées en PNG

## 🚀 Installation

```bash
# Cloner le repository
git clone <votre-repo>

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📊 Format du Fichier Excel

Pour importer des cartes depuis Excel, votre fichier doit contenir les colonnes suivantes :

| Colonne | Description | Exemple | Obligatoire |
|---------|-------------|---------|-------------|
| **Nom** | Nom de la carte | "Dracaufeu" | ✅ Oui |
| **Description** | Description/Talent | "Capable de cracher des flammes..." | ❌ Non |
| **Type** | Type de la carte | "Feu", "Eau", "Plante"... | ✅ Oui |
| **PV** | Points de vie | 120 | ✅ Oui |
| **Rareté** | Rareté de la carte | "Commune", "Rare", "Ultra Rare"... | ✅ Oui |
| **Attaques** | Liste des attaques (voir format ci-dessous) | "Lance-Flammes\|Feu,Feu\|90\|Défausse une énergie" | ❌ Non |
| **Exclus** | Carte exclusive | "Oui" ou "Non" | ❌ Non |
| **Bonus** | Bonus de la carte | "+10 dégâts contre Eau" | ❌ Non |

### Format des Attaques

Les attaques doivent être formatées comme suit : `Nom|Coût|Dégâts|Description`

- Plusieurs attaques sont séparées par `;`
- Le coût est une liste de types séparés par `,`

**Exemple** :
```
Lance-Flammes|Feu,Feu|90|Défausse une énergie;Griffe|Incolore|30|
```

### Types Disponibles
- Feu
- Eau
- Plante
- Électrique
- Psy
- Combat
- Obscurité
- Métal
- Fée
- Dragon
- Normal
- Incolore

### Raretés Disponibles
- Commune
- Peu commune
- Rare
- Rare Holo
- Ultra Rare
- Secrète

## 📖 Guide d'Utilisation

### 1️⃣ Page Principale (Générateur)

1. **Importer des cartes** : Cliquez sur "Importer Excel" pour charger vos cartes
2. **Gérer les templates** : Cliquez sur l'onglet "Gestion des Templates"
   - Créez un nouveau template avec une URL d'image
   - Associez-le à un type et/ou une rareté (optionnel)
3. **Générer des cartes** :
   - Sélectionnez un template (optionnel)
   - Cochez les cartes à générer
   - Cliquez sur "Aperçu" pour voir le résultat
   - Téléchargez vos cartes individuellement ou en lot

### 2️⃣ Page Tableau des Cartes

1. **Créer une carte** : Cliquez sur "Nouvelle Carte"
   - Remplissez les informations de base
   - Ajoutez des attaques avec le bouton "+ Ajouter une attaque"
   - Sauvegardez
2. **Filtrer et rechercher** :
   - Utilisez les filtres par type et rareté
   - Recherchez par nom ou description
3. **Modifier/Supprimer** :
   - Cliquez sur une carte pour la modifier
   - Utilisez l'icône poubelle pour supprimer
4. **Exporter** : Cliquez sur "Exporter Excel" pour sauvegarder

## 🎨 Personnalisation

### Créer vos propres Templates

1. Créez un design de carte (avec Photoshop, Figma, etc.)
2. Uploadez l'image sur un service d'hébergement (Imgur, Cloudinary, etc.)
3. Dans l'application, allez dans "Gestion des Templates"
4. Créez un nouveau template avec l'URL de votre image
5. Associez-le à un type/rareté si souhaité

**Conseil** : Pour de meilleurs résultats, utilisez des images de ratio 5:7 (comme les vraies cartes Pokemon)

## 🛠️ Technologies Utilisées

- **Next.js 15** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Styling
- **xlsx** - Import/Export Excel
- **html2canvas** - Génération d'images
- **Lucide React** - Icônes

## 📝 Structure du Projet

```
tcg-generator-jeece/
├── app/
│   ├── page.tsx           # Page principale (Générateur)
│   ├── cards/
│   │   └── page.tsx       # Page tableau des cartes
│   ├── layout.tsx         # Layout global
│   └── globals.css        # Styles globaux
├── components/
│   ├── Card.tsx           # Composant carte Pokemon
│   ├── CardsTable.tsx     # Tableau de gestion
│   ├── TemplateManager.tsx # Gestion des templates
│   └── CardGenerator.tsx  # Générateur de cartes
├── lib/
│   └── excel.ts           # Utilitaires Excel
└── types/
    └── card.ts            # Types TypeScript
```

## 🐛 Troubleshooting

### Les cartes ne se téléchargent pas
- Vérifiez que vous êtes en mode "Aperçu"
- Assurez-vous d'avoir sélectionné au moins une carte

### L'import Excel ne fonctionne pas
- Vérifiez que votre fichier respecte le format décrit ci-dessus
- Les colonnes doivent être exactement nommées (respectez la casse)

### Les templates ne s'appliquent pas
- Les templates s'appliquent uniquement aux cartes correspondant à leur type/rareté
- Utilisez un template sans type/rareté pour l'appliquer à toutes les cartes

## 📄 Licence

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

Créé avec ❤️ pour les fans de TCG
