const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');
const { fetchAndExtractText } = require('./services/scraper');
const { analyzeText } = require('./services/openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Rate limiting middleware
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    error: "Too many requests, please try again later."
  }
});

app.use(cors());
app.use(express.json());

// Apply rate limiter to /api/analyze route
app.use('/api/analyze', apiLimiter);

app.get('/', (req, res) => {
  res.send('SmartBrief API is running');
});

app.post('/api/analyze', async (req, res) => {
  try {
    const { url, text } = req.body;

    if (!url && !text) {
      return res.status(400).json({ error: 'Please provide either a URL or text.' });
    }

    let contentToAnalyze = text;

    if (url) {
      try {
        console.log(`Fetching content from URL: ${url}`);
        contentToAnalyze = await fetchAndExtractText(url);
      } catch (error) {
        return res.status(400).json({ error: 'Failed to fetch content from the provided URL.' });
      }
    }

    if (!contentToAnalyze || contentToAnalyze.trim().length === 0) {
      return res.status(400).json({ error: 'Extracted content is empty.' });
    }

    console.log('Analyzing content...');
    const analysis = await analyzeText(contentToAnalyze);
    res.json(analysis);

  } catch (error) {
    console.error('Error in /api/analyze:', error);
    res.status(500).json({ error: 'Internal server error during analysis.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
