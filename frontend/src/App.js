import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import './App.css';

function App() {
  const [word, setWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameStatus, setGameStatus] = useState('loading'); // 'loading', 'playing', 'won', 'lost'
  const [showHint, setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [score, setScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('');
  const [currentDifficulty, setCurrentDifficulty] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentHint, setCurrentHint] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [hintCount, setHintCount] = useState(3); // 3 hints per session
  
  const maxWrongGuesses = 6; // 6 clover leaves
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Categories for react-select
  const categoryOptions = [
    { value: 'Teknoloji', label: 'Teknoloji' },
    { value: 'Hayvanlar', label: 'Hayvanlar' },
    { value: 'Ülkeler', label: 'Ülkeler' },
    { value: 'Yemek ve Tatlılar', label: 'Yemek & Tatlılar' },
    { value: 'Sporlar', label: 'Sporlar' },
    { value: 'Film ve Dizi', label: 'Film & Dizi' }
  ];

  // API base URL
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  // Load scores from localStorage on component mount
  useEffect(() => {
    const savedTotalScore = localStorage.getItem('totalScore') || 0;
    setTotalScore(parseInt(savedTotalScore));
    
    // Check if hints were used in this session
    const hintsUsedInSession = sessionStorage.getItem('hintsUsedInSession') || '0';
    const usedHints = parseInt(hintsUsedInSession);
    setHintCount(Math.max(0, 3 - usedHints));
  }, []);

  // Load initial word
  useEffect(() => {
    loadNewWord();
  }, []);

  const loadNewWord = async () => {
    try {
      setLoading(true);
      
      // Hide hint display and reset hint usage for new word
      setShowHint(false);
      setHintUsed(false); // Reset hint usage for new word
      
      // Build query parameters
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory.value) {
        params.append('category', selectedCategory.value);
        console.log('Loading word for category:', selectedCategory.value);
      }
      
      const response = await fetch(`${API_BASE_URL}/word?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setWord(data.word);
        setCurrentCategory(data.category);
        setCurrentDifficulty(data.difficulty_level);
        setCurrentHint(data.hint || 'Bu kelime hakkında ipucu bulunmuyor.');
        setGameStatus('playing');
        console.log('Loaded word:', data.word, 'from category:', data.category);
      } else {
        // Fallback to default word if API fails
        setWord('WORDSOFWORLD');
        setCurrentCategory('Technology');
        setCurrentDifficulty(2);
        setCurrentHint('Bu projenin adı!');
        setGameStatus('playing');
      }
    } catch (error) {
      console.error('Error loading word:', error);
      // Fallback to default word
      setWord('WORDSOFWORLD');
      setCurrentCategory('Technology');
      setCurrentDifficulty(2);
      setCurrentHint('Bu projenin adı!');
      setGameStatus('playing');
    } finally {
      setLoading(false);
    }
  };

  // Check if game is won
  useEffect(() => {
    if (word && gameStatus === 'playing') {
      const isWon = word.split('').every(letter => guessedLetters.includes(letter));
      if (isWon) {
        setGameStatus('won');
        handleGameWon();
      }
    }
  }, [guessedLetters, word, gameStatus]);

  // Check if game is lost
  useEffect(() => {
    if (wrongGuesses >= maxWrongGuesses && gameStatus === 'playing') {
      setGameStatus('lost');
    }
  }, [wrongGuesses, gameStatus]);

  // Clear hint when game ends
  useEffect(() => {
    if (gameStatus === 'won' || gameStatus === 'lost') {
      setShowHint(false);
    }
  }, [gameStatus]);

  const handleLetterClick = (letter) => {
    if (gameStatus !== 'playing' || guessedLetters.includes(letter)) {
      return;
    }

    const newGuessedLetters = [...guessedLetters, letter];
    setGuessedLetters(newGuessedLetters);

    if (!word.includes(letter)) {
      setWrongGuesses(wrongGuesses + 1);
    }
  };

  const handleHintClick = () => {
    if (hintCount > 0 && gameStatus === 'playing' && !hintUsed) {
      setShowHint(true);
      setHintUsed(true);
      
      // Update hint count
      const newHintCount = hintCount - 1;
      setHintCount(newHintCount);
      
      // Save to sessionStorage that hint was used
      const usedHints = parseInt(sessionStorage.getItem('hintsUsedInSession') || '0') + 1;
      sessionStorage.setItem('hintsUsedInSession', usedHints.toString());
      
      // Hide hint after 5 seconds
      setTimeout(() => {
        setShowHint(false);
      }, 5000);
    }
  };



  const handleGameWon = () => {
    const currentScore = 100;
    const newTotalScore = totalScore + currentScore;
    setScore(currentScore);
    setTotalScore(newTotalScore);
    
    // Save to localStorage
    localStorage.setItem('totalScore', newTotalScore.toString());
    
    // Check achievements
    checkAchievements(newTotalScore);
    
    // Show score modal
    setShowScoreModal(true);
  };

  const checkAchievements = (newTotalScore) => {
    const newAchievements = [];
    
    // Daily achievements
    const today = new Date().toDateString();
    const dailyScores = JSON.parse(localStorage.getItem('dailyScores') || '{}');
    const todayScore = dailyScores[today] || 0;
    
    if (newTotalScore > todayScore) {
      dailyScores[today] = newTotalScore;
      localStorage.setItem('dailyScores', JSON.stringify(dailyScores));
      
      if (newTotalScore >= 100) {
        newAchievements.push('Günün En İyi Skoru!');
      }
      if (newTotalScore >= 500) {
        newAchievements.push('🔥 Günün Süper Skoru!');
      }
    }
    
    // Weekly achievements
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekKey = weekStart.toDateString();
    const weeklyScores = JSON.parse(localStorage.getItem('weeklyScores') || '{}');
    const weekScore = weeklyScores[weekKey] || 0;
    
    if (newTotalScore > weekScore) {
      weeklyScores[weekKey] = newTotalScore;
      localStorage.setItem('weeklyScores', JSON.stringify(weeklyScores));
      
      if (newTotalScore >= 300) {
        newAchievements.push('⭐ Haftanın En İyi Skoru!');
      }
      if (newTotalScore >= 1000) {
        newAchievements.push('🏆 Haftanın Şampiyonu!');
      }
    }
    
    // Milestone achievements
    if (newTotalScore >= 100 && newTotalScore < 200) {
      newAchievements.push('🎉 İlk 100 Puan!');
    } else if (newTotalScore >= 500 && newTotalScore < 600) {
      newAchievements.push('🚀 500 Puan Başarısı!');
    } else if (newTotalScore >= 1000 && newTotalScore < 1100) {
      newAchievements.push('💎 1000 Puan Ustası!');
    }
    
    setAchievements(newAchievements);
  };

  const resetGame = () => {
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameStatus('playing');
    setShowHint(false);
    setScore(0);
    setAchievements([]);
    setShowScoreModal(false);
    // Keep the selected category and load new word from same category
    if (selectedCategory) {
      loadNewWordWithCategory(selectedCategory);
    } else {
      loadNewWord();
    }
  };

  const startNewGame = () => {
    // Category selection is handled by react-select
    setGameStatus('playing'); // Start game immediately after category selection
    loadNewWord();
  };

  const handleCategorySelect = (selectedOption) => {
    console.log('Category selected:', selectedOption);
    setSelectedCategory(selectedOption);
    
    // Reset game state when category changes (but keep hint usage)
    setGuessedLetters([]);
    setWrongGuesses(0);
    setShowHint(false);
    setHintUsed(false); // Reset hint usage for new word
    setScore(0);
    setAchievements([]);
    setShowScoreModal(false);
    setGameStatus('playing');
    
    // Load new word with the selected category
    loadNewWordWithCategory(selectedOption);
  };

  const loadNewWordWithCategory = async (categoryOption) => {
    try {
      setLoading(true);
      
      // Hide hint display and reset hint usage for new word
      setShowHint(false);
      setHintUsed(false); // Reset hint usage for new word
      
      // Build query parameters
      const params = new URLSearchParams();
      if (categoryOption && categoryOption.value) {
        params.append('category', categoryOption.value);
        console.log('Loading word for category:', categoryOption.value);
      }
      
      const response = await fetch(`${API_BASE_URL}/word?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setWord(data.word);
        setCurrentCategory(data.category);
        setCurrentDifficulty(data.difficulty_level);
        setCurrentHint(data.hint || 'Bu kelime hakkında ipucu bulunmuyor.');
        setGameStatus('playing');
        console.log('Loaded word:', data.word, 'from category:', data.category);
      } else {
        // Fallback to default word if API fails
        setWord('WORDSOFWORLD');
        setCurrentCategory('Technology');
        setCurrentDifficulty(2);
        setCurrentHint('Bu projenin adı!');
        setGameStatus('playing');
      }
    } catch (error) {
      console.error('Error loading word:', error);
      // Fallback to default word
      setWord('WORDSOFWORLD');
      setCurrentCategory('Technology');
      setCurrentDifficulty(2);
      setCurrentHint('Bu projenin adı!');
      setGameStatus('playing');
    } finally {
      setLoading(false);
    }
  };

  const displayWord = word ? word.split('').map(letter => 
    guessedLetters.includes(letter) ? letter : '_'
  ).join(' ') : '';

  const renderCloverLeaves = () => {
    const leaves = [];
    for (let i = 0; i < maxWrongGuesses; i++) {
      const isVisible = i >= wrongGuesses;
      const angle = (i * 60) - 30; // Start from -30 degrees for better positioning
      const radius = 35; // Increased radius for better spacing
      
      leaves.push(
        <div 
          key={i} 
          className={`clover-leaf ${isVisible ? 'visible' : 'hidden'}`}
          style={{
            transform: `rotate(${angle}deg)`,
            left: `${50 + Math.cos(angle * Math.PI / 180) * radius}%`, 
            top: `${50 + Math.sin(angle * Math.PI / 180) * radius}%`
          }}
        >
          <div className="leaf-shape"></div>
        </div>
      );
    }
    return leaves;
  };

  const renderHeaderClover = () => {
    const leaves = [];
    for (let i = 0; i < 4; i++) {
      leaves.push(
        <div 
          key={i} 
          className="header-clover-leaf"
          style={{
            transform: `rotate(${i * 90}deg)`,
            left: `${50 + Math.cos(i * Math.PI / 2) * 20}%`,
            top: `${50 + Math.sin(i * Math.PI / 2) * 20}%`
          }}
        >
          <div className="header-leaf-shape"></div>
        </div>
      );
    }
    return leaves;
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading-screen">
          <h2>Yükleniyor...</h2>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-clover-container">
          {renderHeaderClover()}
        </div>
        <div className="header-content">
          <h1>
            <span className="words-of">Words OF World</span>
          </h1>
          <p>Kelime Tahmin Oyunu</p>
        </div>
        <div className="score-display">
          <div className="total-score">Toplam: {totalScore}</div>
        </div>
      </header>

      <main className="game-container">
        {/* Clover Display with Hint Button */}
        <div className="clover-section">
          <div className="clover-container">
            {renderCloverLeaves()}
          </div>
          
          {/* Hint Button */}
          <button 
            className={`hint-button ${hintCount === 0 || hintUsed ? 'used' : ''}`}
            onClick={handleHintClick}
            disabled={hintCount === 0 || gameStatus !== 'playing' || hintUsed}
            title={hintCount === 0 ? 'İpucu hakkı bitti' : hintUsed ? 'Bu kelime için ipucu kullanıldı' : `${hintCount} ipucu hakkı kaldı`}
          >
            💡 {hintCount > 0 && `(${hintCount})`}
          </button>
        </div>
        {/* Category Selector */}
        <div className="category-selector">
          <div className="category-label">Kategori:</div>
          <Select
            options={categoryOptions}
            value={selectedCategory}
            onChange={handleCategorySelect}
            placeholder="Seçiniz"
            isSearchable
            isClearable
            className="category-select"
            styles={{
              option: (provided, state) => ({
                ...provided,
                backgroundColor: '#ffffff',
                color: '#000000',
                fontWeight: 700,
                fontSize: '14px',
                padding: '15px 20px',
                opacity: 1,
                textShadow: 'none',
                cursor: 'pointer',
                borderBottom: '2px solid #f0f0f0',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }),
              menu: (provided) => ({
                ...provided,
                backgroundColor: '#ffffff',
                border: '3px solid #e0e0e0',
                borderRadius: '15px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)',
                overflow: 'hidden',
                marginTop: '8px'
              }),
              menuList: (provided) => ({
                ...provided,
                backgroundColor: '#ffffff',
                padding: 0
              })
            }}
          />
        </div>

        {/* Word Display */}
        <div className="word-display">
          <h2>{displayWord}</h2>
          {currentCategory && (
            <p className="category-info">Kategori: {currentCategory} | Zorluk: {currentDifficulty}/10</p>
          )}
        </div>

        {/* Game Status */}
        {gameStatus === 'won' && (
          <div className="game-status won">
            <h3>Tebrikler! Kazandınız!</h3>
            <p>Bu kelime için {score} puan kazandınız!</p>
            <button onClick={resetGame}>Yeni Oyun</button>
          </div>
        )}

        {gameStatus === 'lost' && (
          <div className="game-status lost">
            <h3>Kaybettiniz!</h3>
            <p>Doğru kelime: {word}</p>
            <button onClick={resetGame}>Yeni Oyun</button>
          </div>
        )}

        {/* Hint Display */}
        {showHint && (
          <div className="hint-display">
            <p>{currentHint}</p>
          </div>
        )}

        {/* Letter Buttons */}
        <div className="letter-buttons">
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => handleLetterClick(letter)}
              disabled={guessedLetters.includes(letter) || gameStatus !== 'playing'}
              className={`letter-btn ${
                guessedLetters.includes(letter) 
                  ? word.includes(letter) 
                    ? 'correct' 
                    : 'incorrect'
                  : ''
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Game Info */}
        <div className="game-info">
          <p>Kalan Hak: {maxWrongGuesses - wrongGuesses}</p>
          <p>Doğru Tahminler: {guessedLetters.filter(letter => word.includes(letter)).length}</p>
          <p>Yanlış Tahminler: {wrongGuesses}</p>
          <p>İpucu: {hintCount > 0 ? (hintUsed ? 'Bu kelime için kullanıldı' : `${hintCount} hakkı kaldı`) : 'Hakkı bitti'}</p>
          <p>-Her kelime farklı bir kategoriye ait olup, zorluk seviyesi değişmektedir.</p>
          <p>-İpucu kullanımı 3 adetle sınırlıdır.Her kelime için 1 ipucu kullanabilirsiniz.</p>
          <p>-İ yerine I, Ş yerine S, Ö yerine O,Ü yerine U ,Ğ yerine G kullanabilirsiniz.</p>
        </div>
      </main>

      {/* Category Selector Modal */}
      {/* This modal is no longer needed as category selection is handled by react-select */}

      {/* Score Modal */}
      {showScoreModal && (
        <div className="score-modal-overlay">
          <div className="score-modal">
            <h2>🎉 Tebrikler!</h2>
            <div className="score-details">
              <p className="score-earned">+{score} Puan Kazandınız!</p>
              <p className="total-score-display">Toplam Skor: {totalScore}</p>
            </div>
            {achievements.length > 0 && (
              <div className="achievements">
                <h3>🏆 Başarılar:</h3>
                {achievements.map((achievement, index) => (
                  <p key={index} className="achievement">{achievement}</p>
                ))}
              </div>
            )}
            <button onClick={resetGame} 
            className="continue-btn ">
              Devam Et
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
