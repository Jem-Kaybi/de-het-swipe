export type Word = {
  word: string;
  article: 'de' | 'het';
};

export const words: Word[] = [
    {word: "boek", article: "het"},
    {word: "tafel", article: "de"},
    {word: "huis", article: "het"},
    {word: "stoel", article: "de"},
    {word: "kat", article: "de"},
];