const { analyzeText } = require('./services/openai');

process.env.MOCK_AI = 'true';

async function test() {
  console.log('Testing OpenAI service with MOCK_AI=true');
  try {
    const result = await analyzeText('This is a test text.');
    console.log('--- Analysis Result ---');
    console.log(JSON.stringify(result, null, 2));
    console.log('-----------------------');

    if (result.summary && result.keywords && result.sentiment) {
      console.log('Test PASSED: Result contains summary, keywords, and sentiment.');
    } else {
      console.error('Test FAILED: Missing fields in result.');
    }
  } catch (error) {
    console.error('Test FAILED:', error.message);
  }
}

test();
