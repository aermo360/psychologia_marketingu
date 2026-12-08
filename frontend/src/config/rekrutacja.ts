// Jedno źródło prawdy o bieżącej rekrutacji. Przy nowej edycji zmieniasz tylko ten plik.
// Źródło: oferta w IRK PWr (Tura 1), sprawdzone 2026-12-08.
export const EDITION = "2026/2027";
export const IRK_URL =
	"https://irk.usos.pwr.edu.pl/pl/offer/PDS_2026_2027_ZIMOWA/programme/PDS-PKMP-000P-NNPW2/?from=field:PKM";
export const RECRUITMENT_START = "2026-12-01";
export const RECRUITMENT_END = "2027-02-15"; // włącznie, do 23:59
export const RECRUITMENT_END_LABEL = "15 lutego 2027";

/** Czy rekrutacja trwa w chwili buildu (baner znika przy pierwszym buildzie po terminie). */
export function isRecruitmentOpen(now = new Date()): boolean {
	return now <= new Date(`${RECRUITMENT_END}T23:59:59+01:00`);
}
