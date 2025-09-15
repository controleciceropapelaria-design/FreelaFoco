const express = require('express');
const cors = require('cors');
const mercadopago = require('mercadopago');

const app = express();
app.use(cors());
app.use(express.json());

// Mercado Pago SDK v3+
const mp = new mercadopago.MercadoPagoConfig({
  accessToken: 'TEST-7776032340265263-091510-2894974cc13b4165d85651214e869b8c-352681640'
});

console.log('Preference:', preference);
console.log('Response:', response);

app.post('/api/checkout', async (req, res) => {
  const { planType, userEmail } = req.body;
  const price = planType === 'pro-mensal' ? 39.99 : 383.90;
  const preference = {
    items: [
      {
        title: 'Plano Pro FreelaFoco',
        quantity: 1,
        unit_price: price,
      },
    ],
    payer: { email: userEmail },
    payment_methods: {
      excluded_payment_types: [], // permite Pix e Cartão
    },
    back_urls: {
      success: 'http://localhost:3000/sucesso',
      failure: 'http://localhost:3000/erro',
      pending: 'http://localhost:3000/pendente',
    },
    auto_return: 'approved',
  };
  try {
    const response = await mp.preference.create({ body: preference });
    res.json({ init_point: response.id ? response.sandbox_init_point : response.init_point });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(4000, () => {
  console.log('Mercado Pago backend rodando na porta 4000');
});