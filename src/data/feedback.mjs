// Feedback-Chat bei jedem Projekt (src/components/Feedback.astro). Nur du liest die Nachrichten, auf der Website erscheinen sie nie.
// Vorführ-Ordner: server.ps1 schreibt sie in "Smel Portfolio\Feedback\feedback.txt".
// Online braucht es einen Empfänger: address = Adresse, die ein POST mit JSON annimmt, provider = Name des Dienstes für die Datenschutzseite.
// key = Access Key von Web3Forms (darf öffentlich sein, schickt nur Mails an Smel). Solange address leer ist, fehlt der Chat online.
export const feedback = {
  address: 'https://api.web3forms.com/submit',
  key: '585f564c-3cba-4ece-8283-394ed052819f',
  provider: 'Web3Forms',
};
