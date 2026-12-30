// Feedback-Chat bei jedem Projekt (src/components/Feedback.astro). Nur du liest die Nachrichten, auf der Website erscheinen sie nie.
// Vorführ-Ordner: server.ps1 schreibt sie in "Smel Portfolio\Feedback\feedback.txt".
// Online braucht es einen Empfänger: address = Adresse, die ein POST mit JSON annimmt, provider = Name des Dienstes für die Datenschutzseite.
// Solange address leer ist, fehlt der Chat online (so gewollt seit 30.12.2026).
export const feedback = {
  address: '',
  provider: '',
};
