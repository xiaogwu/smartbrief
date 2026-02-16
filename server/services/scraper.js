const axios = require('axios');
const cheerio = require('cheerio');
const https = require('https');

const agent = new https.Agent({
  rejectUnauthorized: false
});

async function fetchAndExtractText(url) {
  try {
    const response = await axios.get(url, {
      httpsAgent: agent,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    const html = response.data;
    const $ = cheerio.load(html);

    // Remove script, style, and iframe elements
    $('script').remove();
    $('style').remove();
    $('iframe').remove();
    $('nav').remove();
    $('footer').remove();
    $('header').remove();

    // Extract text from paragraph tags
    let text = '';
    $('p').each((i, el) => {
      text += $(el).text() + ' ';
    });

    // If p tags are scarce, try body text but it might be messy
    if (text.length < 100) {
      text = $('body').text();
    }

    // Clean up whitespace
    return text.replace(/\s+/g, ' ').trim();

  } catch (error) {
    console.error(`Error fetching URL: ${error.message}`);
    throw new Error('Failed to fetch content from URL');
  }
}

module.exports = { fetchAndExtractText };
