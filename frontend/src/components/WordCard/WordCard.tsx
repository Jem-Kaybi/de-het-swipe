import './WordCard.css'

type WordCardProps = {
    word: string;
    onAnswer: (article: 'de' | 'het') => void;
    answerSelected: boolean;
}

function WordCard({ word, onAnswer, answerSelected }: WordCardProps){
    return(
        <>
        <h2> {word} </h2>
        <button 
            onClick={() => onAnswer('de')}
            disabled={answerSelected}
        >De</button>
        <button 
            onClick={() => onAnswer('het')}
            disabled={answerSelected}
        >Het</button>
        </>
    )
}

export default WordCard