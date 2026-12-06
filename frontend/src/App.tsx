import { useState } from 'react'
import './App.css'
import WordCard from './components/WordCard/WordCard'
import {words} from './data/words'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const currentWord = words[currentIndex]
  const [score, setScore] = useState(0)
  const sessionComplete = feedback !== '' && words.length -1 <= currentIndex

  function handleNextWord(){
    setCurrentIndex(currentIndex + 1)
    setFeedback('')
  }

  function handleAnswer(article: 'de'| 'het') {
    if (article === currentWord.article){
      setFeedback("Correct!")
      setScore(previousScore => previousScore + 1)
    } else{
      setFeedback("Incorrect!")
    }
  }

  function showButton(){
      return currentIndex >= words.length - 1 || feedback === '';
  }

  return (
      <section id="center">
        <div>
          <h1>De or Het?</h1>
          <WordCard
              word={currentWord.word}
              onAnswer={handleAnswer}
              answerSelected={feedback !== ''}
          />
          <p>{feedback}</p>
          <button onClick={handleNextWord} disabled={showButton()}>Next</button>

          <p>Score: {score}</p>

          {sessionComplete && <p>Session complete!</p>}
        </div>
      </section>
  )
} 

export default App
