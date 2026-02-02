import * as XLSX from 'xlsx';
import { Card, Attack, CardType, CardRarity } from '@/types/card';

export const parseExcelToCards = (file: File): Promise<Card[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet);

                const cards: Card[] = jsonData.map((row: any, index: number) => {
                    // Parse attacks from comma-separated string
                    const attacksRaw = row.attaques || row.Attaques || '';
                    const attacks: Attack[] = attacksRaw
                        .split(';')
                        .filter((a: string) => a.trim())
                        .map((attack: string, attackIndex: number) => {
                            const parts = attack.split('|');
                            return {
                                id: `attack-${index}-${attackIndex}`,
                                name: parts[0]?.trim() || 'Attaque',
                                cost: parts[1]?.split(',').map((t: string) => t.trim() as CardType) || [],
                                damage: parts[2]?.trim() || '0',
                                description: parts[3]?.trim() || '',
                            };
                        });

                    return {
                        id: `card-${index}-${Date.now()}`,
                        name: row.nom || row.Nom || 'Carte sans nom',
                        description: row.description || row.Description || '',
                        attacks,
                        rarity: (row.rareté || row.Rareté || 'Commune') as CardRarity,
                        type: (row.type || row.Type || 'Normal') as CardType,
                        hp: parseInt(row.pv || row.PV || row.hp || row.HP || '100'),
                        isExclusive: Boolean(row.exclus || row.Exclus || row.exclusif || row.Exclusif),
                        bonus: row.bonus || row.Bonus || '',
                    };
                });

                resolve(cards);
            } catch (error) {
                reject(new Error('Erreur lors de la lecture du fichier Excel'));
            }
        };

        reader.onerror = () => reject(new Error('Erreur lors de la lecture du fichier'));
        reader.readAsBinaryString(file);
    });
};

export const exportCardsToExcel = (cards: Card[], filename: string = 'cartes_tcg.xlsx') => {
    const data = cards.map(card => ({
        Nom: card.name,
        Description: card.description,
        Attaques: card.attacks.map(a =>
            `${a.name}|${a.cost.join(',')}|${a.damage}|${a.description}`
        ).join(';'),
        Rareté: card.rarity,
        Type: card.type,
        PV: card.hp,
        Exclus: card.isExclusive ? 'Oui' : 'Non',
        Bonus: card.bonus,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Cartes');
    XLSX.writeFile(workbook, filename);
};
