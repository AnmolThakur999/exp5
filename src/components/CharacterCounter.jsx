import { useState, useEffect } from 'react'

function CharacterCounter() {
  // State Management (Required: useState)
  const [text, setText] = useState('')
  const maxLimit = 200
  
  // Load from localStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('characterCounterDraft')
    if (savedDraft) {
      setText(savedDraft)
    }
  }, [])

  // Save to localStorage whenever text changes
  useEffect(() => {
    localStorage.setItem('characterCounterDraft', text)
  }, [text])

  // Calculate character count
  const characterCount = text.length

  // Calculate word count (bonus feature)
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length

  // Calculate remaining characters
  const remainingCharacters = maxLimit - characterCount

  // Determine limit status
  const isLimitExceeded = characterCount > maxLimit
  const isNearingLimit = characterCount > maxLimit * 0.8 && characterCount <= maxLimit // 80% threshold

  // Calculate progress percentage
  const progressPercentage = Math.min((characterCount / maxLimit) * 100, 100)

  // Event Handler (Required: onChange)
  const handleTextChange = (e) => {
    const newText = e.target.value
    // Prevent typing beyond limit (optional approach - allow but warn)
    setText(newText)
  }

  // Reset handler (Bonus feature)
  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear all text?')) {
      setText('')
      localStorage.removeItem('characterCounterDraft')
    }
  }

  // Save draft handler
  const handleSaveDraft = () => {
    localStorage.setItem('characterCounterDraft', text)
    alert('Draft saved successfully!')
  }

  return (
    <div className="character-counter-container">
      {/* Title */}
      <h1 className="title">📝 Live Character Counter</h1>

      {/* Textarea Input */}
      <div className="input-wrapper">
        <label htmlFor="textarea" className="label">
          Type your text here:
        </label>
        <textarea
          id="textarea"
          className={`textarea ${
            isLimitExceeded ? 'error' : isNearingLimit ? 'warning' : ''
          }`}
          value={text}
          onChange={handleTextChange}
          placeholder="Start typing... (Max 200 characters)"
          maxLength={isLimitExceeded ? characterCount : undefined}
        />
      </div>

      {/* Statistics Section */}
      <div className="stats-section">
        {/* Character Count */}
        <div className="stat-item">
          <span className="stat-label">Characters:</span>
          <span className={`stat-value ${isLimitExceeded ? 'error-text' : ''}`}>
            {characterCount}
          </span>
        </div>

        {/* Word Count (Bonus) */}
        <div className="stat-item">
          <span className="stat-label">Words:</span>
          <span className="stat-value">{wordCount}</span>
        </div>

        {/* Remaining Characters (Bonus) */}
        <div className="stat-item">
          <span className="stat-label">Remaining:</span>
          <span
            className={`stat-value ${
              isLimitExceeded ? 'error-text' : isNearingLimit ? 'warning-text' : ''
            }`}
          >
            {remainingCharacters}
          </span>
        </div>
      </div>

      {/* Progress Indicator (Bonus) */}
      <div className="progress-section">
        <div className="progress-label">
          <span>Progress: {Math.round(progressPercentage)}%</span>
          <span className="limit-text">{maxLimit} Characters Max</span>
        </div>
        <div className="progress-bar-container">
          <div
            className={`progress-bar ${
              isLimitExceeded ? 'error' : isNearingLimit ? 'warning' : 'success'
            }`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Conditional Rendering: Validation Messages (Required) */}
      <div className="validation-section">
        {isLimitExceeded && (
          <div className="error-message">
            ❌ Character limit exceeded! You have {Math.abs(remainingCharacters)} extra characters.
          </div>
        )}
        {isNearingLimit && !isLimitExceeded && (
          <div className="warning-message">
            ⚠️ Warning: You are nearing the character limit ({characterCount}/{maxLimit})
          </div>
        )}
        {!isLimitExceeded && !isNearingLimit && characterCount > 0 && (
          <div className="success-message">
            ✅ Good! You have {remainingCharacters} characters remaining.
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="button-container">
        <button
          className="btn btn-save"
          onClick={handleSaveDraft}
          disabled={text === ''}
        >
          💾 Save Draft
        </button>
        <button
          className="btn btn-reset"
          onClick={handleReset}
          disabled={text === ''}
        >
          🔄 Clear All
        </button>
      </div>

      {/* Info Box */}
      <div className="info-box">
        <p>
          <strong>💡 Tip:</strong> Your text is automatically saved to your browser's
          local storage. Close and reopen the app to see your draft preserved!
        </p>
      </div>
    </div>
  )
}

export default CharacterCounter
