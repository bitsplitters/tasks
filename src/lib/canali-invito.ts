// I canali degli indirizzi d'invito (/invite/<canale>/) e delle pagine di arrivo dopo l'installazione
// (/added/<canale>/): un elenco solo, perché aperture e installazioni si confrontano canale per canale nel contatore
// delle visite (spec 2026-12-22-installazioni-per-canale-design.md, nel repo team-tasks-manager). Un canale nuovo è una
// riga qui sotto; chi c'è già non si toglie, perché i suoi link restano scritti dove sono stati pubblicati.
export const CANALI = [
  'reddit', // commenti e post su Reddit
  'youtube', // descrizioni dei video di TTM su YouTube
  'creator', // video su Discord fatti da altri
  'press', // podcast e testate
  'devto', // articoli su dev.to
  'jam', // game jam e hackathon
  'template', // la descrizione del canale #tasks nei modelli di server di TTM
  'github', // il repository pubblico delle ricette dei webhook (bitsplitters/ttm-webhook-recipes)
  'accede', // il tutorial di Accede Productions su YouTube
];

// Il nome di /invite/, senza canale: i pulsanti del sito e tutto il resto.
export const SITO = 'site';
// Il ritorno con uno `state` che non è nell'elenco: qualcuno ha cambiato l'indirizzo a mano.
export const ALTRO = 'other';

// Dove Discord rimanda dopo l'installazione. Deve essere, identico, fra i «Redirects» dell'app ufficiale nel Developer
// Portal: se manca, Discord rifiuta l'invito. Quindi un indirizzo nuovo si aggiunge prima là e si pubblica dopo.
export const RITORNO = 'https://tasks.bitsplitters.app/added/';
