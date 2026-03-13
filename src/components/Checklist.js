import React, { useState } from 'react';
import { FaPlus, FaTrash, FaCheck } from 'react-icons/fa';
import './Checklist.css';

const Checklist = ({ items, onAddItem, onToggleItem, onDeleteItem }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    if (inputValue.trim()) {
      onAddItem(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  };

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;

  return (
    <div className="checklist-container">
      <div className="checklist-header">
        <h3>Travel Checklist</h3>
        <div className="progress">
          {totalCount > 0 && (
            <span>{completedCount}/{totalCount} completed</span>
          )}
        </div>
      </div>

      {totalCount > 0 && (
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </div>
      )}

      <div className="checklist-input-group">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add checklist item..."
          className="checklist-input"
        />
        <button onClick={handleAddItem} className="add-item-btn">
          <FaPlus />
        </button>
      </div>

      <div className="checklist-items">
        {items.length === 0 ? (
          <p className="empty-message">No checklist items yet. Add one to get started!</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className={`checklist-item ${item.completed ? 'completed' : ''}`}>
              <button
                className="checkbox-btn"
                onClick={() => onToggleItem(item.id)}
                title={item.completed ? 'Mark as incomplete' : 'Mark as complete'}
              >
                {item.completed && <FaCheck />}
              </button>
              <span className="item-text">{item.text}</span>
              <button
                className="delete-item-btn"
                onClick={() => onDeleteItem(item.id)}
                title="Delete item"
              >
                <FaTrash />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Checklist;
