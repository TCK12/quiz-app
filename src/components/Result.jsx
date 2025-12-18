import React from 'react'

const Result = ({ score, numQuestion, resetQuiz, reviewQuiz }) => {
  return (
    <div>
        <h2>kết quả</h2>
        <p className='result'>
            Bạn đã trả lời đúng {score} / {numQuestion} câu 👏👏👏
        </p>
        <div className="resultButtonsContainer">
            <button className="result-button" onClick={reviewQuiz}>Xem lại</button>
            <button className="result-button" onClick={resetQuiz}>Làm lại</button>
        </div>
    </div>
  )
}

export default Result
