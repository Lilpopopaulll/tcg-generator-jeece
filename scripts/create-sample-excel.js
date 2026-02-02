const XLSX = require('xlsx');

const sampleCards = [
    {
        Nom: 'Dracaufeu',
        Description: 'Pokémon légendaire capable de cracher des flammes à plus de 1000°C',
        Type: 'Feu',
        PV: 180,
        Rareté: 'Ultra Rare',
        Attaques: 'Lance-Flammes|Feu,Feu|120|Défausse une énergie Feu;Explosion Infernale|Feu,Feu,Feu|200|Ce Pokémon subit 50 dégâts',
        Exclus: 'Oui',
        Bonus: '+20 contre Plante'
    },
    {
        Nom: 'Tortank',
        Description: 'Maître de l\'eau avec ses canons dorsaux',
        Type: 'Eau',
        PV: 170,
        Rareté: 'Rare Holo',
        Attaques: 'Hydrocanon|Eau,Eau|100|;Surf|Eau,Incolore|60|',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Florizarre',
        Description: 'Pokémon massif avec une fleur géante sur le dos',
        Type: 'Plante',
        PV: 160,
        Rareté: 'Rare',
        Attaques: 'Fouet Lianes|Plante,Incolore|80|;Vampigraine|Plante|40|Soigne 20 PV',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Pikachu',
        Description: 'La souris électrique la plus célèbre du monde',
        Type: 'Électrique',
        PV: 60,
        Rareté: 'Commune',
        Attaques: 'Éclair|Électrique|30|Lance une pièce. Si c\'est face, la Défense du Pokémon Adverse -20;Tonnerre|Électrique,Électrique|60|',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Raichu',
        Description: 'Évolution de Pikachu aux pouvoirs électriques décuplés',
        Type: 'Électrique',
        PV: 90,
        Rareté: 'Peu commune',
        Attaques: 'Queue de Fer|Incolore,Incolore|40|;Fatal-Foudre|Électrique,Électrique,Incolore|90|Ce Pokémon subit 30 dégâts',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Mewtwo',
        Description: 'Pokémon psychique créé par manipulation génétique',
        Type: 'Psy',
        PV: 120,
        Rareté: 'Secrète',
        Attaques: 'Ball\'Ombre|Psy,Incolore|50|;Psyko|Psy,Psy,Incolore|120|',
        Exclus: 'Oui',
        Bonus: 'Immunisé aux effets'
    },
    {
        Nom: 'Lucario',
        Description: 'Expert du combat avec une aura spéciale',
        Type: 'Combat',
        PV: 110,
        Rareté: 'Rare',
        Attaques: 'Poing Météore|Combat,Combat|80|;Close Combat|Combat,Combat,Incolore|120|Ce Pokémon subit 30 dégâts',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Ténéfix',
        Description: 'Pokémon des ténèbres aux yeux perçants',
        Type: 'Obscurité',
        PV: 70,
        Rareté: 'Commune',
        Attaques: 'Griffe|Obscurité|30|;Morsure|Obscurité,Incolore|50|',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Métaloss',
        Description: 'Pokemon de métal au puissant cerveau',
        Type: 'Métal',
        PV: 140,
        Rareté: 'Rare Holo',
        Attaques: 'Poing Météore|Métal,Métal|90|;Marteau de Glace|Métal,Métal,Incolore|130|',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Gardevoir',
        Description: 'Pokémon fée protecteur et gracieux',
        Type: 'Fée',
        PV: 110,
        Rareté: 'Rare',
        Attaques: 'Psyko|Fée,Fée|70|;Pouvoir Lunaire|Fée,Fée,Incolore|110|',
        Exclus: 'Non',
        Bonus: ''
    },
    {
        Nom: 'Rayquaza',
        Description: 'Dragon légendaire gardien du ciel',
        Type: 'Dragon',
        PV: 200,
        Rareté: 'Ultra Rare',
        Attaques: 'Dracochoc|Dragon,Dragon,Incolore|150|Ce Pokémon ne peut pas attaquer au tour suivant;Dragon Ascendant|Dragon,Dragon,Incolore,Incolore|240|Défausse 2 énergies',
        Exclus: 'Oui',
        Bonus: '+30 contre Dragon'
    },
    {
        Nom: 'Évoli',
        Description: 'Pokémon aux multiples évolutions possibles',
        Type: 'Normal',
        PV: 50,
        Rareté: 'Commune',
        Attaques: 'Charge|Incolore|20|;Adaptation|Normal,Incolore|40|',
        Exclus: 'Non',
        Bonus: ''
    }
];

// Create workbook and worksheet
const ws = XLSX.utils.json_to_sheet(sampleCards);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Cartes');

// Save to file
XLSX.writeFile(wb, 'public/exemple-cartes.xlsx');

console.log('✅ Fichier exemple-cartes.xlsx créé avec succès !');
