document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('analyzeForm');
    const input = document.getElementById('reviewInput');
    const resultDiv = document.getElementById('result');
    const sentimentText = document.getElementById('sentimentText');

    // Expanded lexicon for movie reviews
    const positiveWords = [
        'amazing', 'great', 'excellent', 'love', 'awesome', 'fantastic', 'wonderful', 'brilliant', 
        'superb', 'outstanding', 'thrilling', 'perfect', 'masterpiece', 'gem', 'hilarious', 
        'captivating', 'incredible', 'phenomenal', 'best', 'mustsee', 'riveting', 'touching'
    ];
    const negativeWords = [
        'bad', 'terrible', 'awful', 'hate', 'boring', 'poor', 'disappointing', 'dreadful', 
        'horrible', 'worst', 'trash', 'cringe', 'predictable', 'overrated', 'sucks', 'mess', 
        'waste', 'bland', 'forgettable', 'cheesy', 'ridiculous', 'pointless'
    ];

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) {
            alert('Please enter a review!');
            return;
        }

        const sentiment = getSentiment(text, positiveWords, negativeWords);
        sentimentText.textContent = sentiment.label;
        resultDiv.className = `result ${sentiment.type}`;
        resultDiv.classList.remove('hidden');
    });
});

function preprocess(text) {
    return text.toLowerCase()
        .replace(/[^\w\s]/g, ' ')  // Keep spaces, remove punctuation
        .replace(/\s+/g, ' ')      // Normalize multiple spaces
        .trim();
}

function getSentiment(text, positiveWords, negativeWords) {
    const processed = preprocess(text);
    const words = processed.split(' ');

    let posCount = 0, negCount = 0;
    words.forEach(word => {
        if (positiveWords.includes(word)) posCount++;
        if (negativeWords.includes(word)) negCount++;
    });

    if (posCount > negCount) {
        return { label: 'Positive', type: 'positive', score: posCount - negCount };
    } else if (negCount > posCount) {
        return { label: 'Negative', type: 'negative', score: negCount - posCount };
    } else {
        return { label: 'Neutral', type: 'neutral', score: 0 };
    }
}
