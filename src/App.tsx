import { useState } from 'react';
import QuestionText from './QuestionText';
import Heart from './Heart';
import type { Mood } from './Heart';
import DialogueBox from './DialogueBox';
import ActionButtons from './ActionButtons';
import DatePlanner from './DatePlanner';
import './index.css';

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  // Détermine l'humeur et le texte en fonction du nombre de refus
  const getMoodAndDialogue = (): { mood: Mood, text: string } => {
    if (noCount === 0) return { mood: "happy", text: "J'ai llllllpréparé un truc super ! Ça te dit ?" };
    if (noCount === 1) return { mood: "perplexe", text: "Euh... je crois que tu as glissé sur le mauvais bouton." };
    if (noCount === 2) return { mood: "incomprehension", text: "Attends, tu es sérieuse là ?" };
    if (noCount === 3) return { mood: "aigri", text: "Bon, ça commence à être vexant..." };
    if (noCount === 4) return { mood: "enerve", text: "ARRÊTE DE CLIQUER SUR NON !" };
    return { mood: "sarcastique", text: "Haha. Très drôle. Tu comptes cliquer sur Oui un jour ?" };
  };

  const currentStatus = getMoodAndDialogue();

  return (
    <div className="app-container">
      {accepted ? (
       <DatePlanner  />
      ) : (
        <div className="proposal-container">
          <QuestionText />
          <Heart mood={currentStatus.mood} />
          <DialogueBox text={currentStatus.text} />
          <ActionButtons 
            onYesClick={() => setAccepted(true)} 
            onNoClick={() => setNoCount(noCount + 1)} 
            noCount={noCount} 
          />
        </div>
      )}
    </div>
  );
}