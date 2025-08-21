import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/v1/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/v1/payment_intents", (req, res) => {
  const { amount, currency, description } = req.body;
  res.json({
    id: "pi_" + Date.now(),
    amount,
    currency,
    description,
    status: "created"
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});