import React from 'react';

const OptionButton = ({ 
  option, 
  isSelected, 
  isCorrect, 
  isIncorrect, 
  isDisabled, 
  onClick 
}) => {
  const getButtonClass = () => {
    let baseClass = 'option-button';
    
    if (isDisabled) {
      baseClass += ' disabled';
    }
    
    if (isSelected) {
      baseClass += isCorrect ? ' selected-correct' : ' selected-incorrect';
    }
    
    if (isCorrect && isDisabled) {
      baseClass += ' correct-answer';
    }
    
    if (isIncorrect && isDisabled) {
      baseClass += ' incorrect-answer';
    }
    
    return baseClass;
  };

  const getButtonText = () => {
    if (isCorrect && isDisabled) {
      return `✓ ${option}`;
    }
    if (isIncorrect && isDisabled) {
      return `✗ ${option}`;
    }
    return option;
  };

  return (
    <button
      className={getButtonClass()}
      onClick={onClick}
      disabled={isDisabled}
      type="button"
    >
      {getButtonText()}
    </button>
  );
};

export default OptionButton;
