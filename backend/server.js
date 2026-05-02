import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Middleware
app.use(cors());
app.use(express.json());



app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    const response = await fetch(`${AI_SERVICE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, history }),
    });

    if (!response.ok) {
      throw new Error(`AI service responded with status: ${response.status}`);
    }

    const data = await response.json();
    res.json({ reply: data.reply });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      reply: "I'm having trouble connecting right now. Please try again or contact us at 308-865-8441." 
    });
  }
});


app.get('/api/map-data', (req, res) => {
  const buildings = [
    { id: 1, name: 'Bruner Hall of Science', coords: [40.7001, -99.0825] },
    { id: 2, name: 'Student Union', coords: [40.6997, -99.0815] },
    { id: 3, name: 'Neff Hall', coords: [40.6993, -99.0820] },
    { id: 4, name: 'Otto Olsen Library', coords: [40.7005, -99.0810] },
    { id: 5, name: 'West Center', coords: [40.6990, -99.0830] },
    { id: 6, name: 'Health & Sports Center', coords: [40.7010, -99.0835] },
    { id: 7, name: 'Copeland Hall', coords: [40.6985, -99.0810] },
    { id: 8, name: 'Memorial Stadium', coords: [40.7015, -99.0800] },
    { id: 9, name: 'Armstrong Hall', coords: [40.6980, -99.0825] },
    { id: 10, name: 'Casey Commons', coords: [40.6995, -99.0805] },
  ];
  res.json({ buildings });
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});