const dotenv = require('dotenv');
dotenv.config();

const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzePerformance = async (matches) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const matchSummary = matches.map((match, index) => `
      Match ${index + 1}:
      - Opponent: ${match.opponent}
      - Result: ${match.result}
      - Batting: ${match.batting.runs} runs off ${match.batting.balls} balls, 
        ${match.batting.fours} fours, ${match.batting.sixes} sixes
      - Bowling: ${match.bowling.wickets} wickets in ${match.bowling.overs} 
        overs, conceded ${match.bowling.runsConceded} runs
    `).join('\n');

    const prompt = `
      You are a professional cricket coach analyzing an amateur player's performance.
      
      Here are the player's recent matches:
      ${matchSummary}
      
      Please provide:
      1. Overall performance assessment (2-3 sentences)
      2. Batting strengths and areas to improve
      3. Bowling strengths and areas to improve
      4. One specific drill or tip to improve their weakest area
      
      Keep the tone encouraging but honest. Be specific with numbers from their stats.
      Keep response under 200 words.
    `;

    const result = await model.generateContent(prompt);
    return result.response.text();

  } catch (error) {
    console.error('Gemini error:', error);
    return 'Analysis unavailable at this time.';
  }
};

module.exports = { analyzePerformance };