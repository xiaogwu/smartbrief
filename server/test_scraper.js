const { fetchAndExtractText } = require('./services/scraper');

async function test() {
  const url = 'https://example.com';
  console.log(`Testing scraper with URL: ${url}`);
  try {
    const text = await fetchAndExtractText(url);
    console.log('--- Extracted Text ---');
    console.log(text);
    console.log('----------------------');
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

test();
