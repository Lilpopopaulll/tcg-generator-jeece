export type CardType = 
  | 'Feu' 
  | 'Eau' 
  | 'Plante' 
  | 'Électrique' 
  | 'Psy' 
  | 'Combat' 
  | 'Obscurité' 
  | 'Métal' 
  | 'Fée' 
  | 'Dragon' 
  | 'Normal'
  | 'Incolore';

export type CardRarity = 
  | 'Commune' 
  | 'Peu commune' 
  | 'Rare' 
  | 'Rare Holo' 
  | 'Ultra Rare' 
  | 'Secrète';

export interface Attack {
  id: string;
  name: string;
  cost: CardType[];
  damage: string;
  description: string;
}

export interface Card {
  id: string;
  name: string;
  description: string;
  attacks: Attack[];
  rarity: CardRarity;
  type: CardType;
  hp: number;
  isExclusive: boolean;
  bonus: string;
  templateId?: string;
  imageUrl?: string;
}

export interface CardTemplate {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  rarity?: CardRarity;
  type?: CardType;
  previewUrl?: string;
}
