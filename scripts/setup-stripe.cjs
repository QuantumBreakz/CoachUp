const Stripe = require('stripe');
const fs = require('fs');
const path = require('path');

// Basic env parser
const envFilePath = path.join(__dirname, '../.env');
const envContent = fs.readFileSync(envFilePath, 'utf8');
const envLines = envContent.split('\n');
const env = {};
envLines.forEach(line => {
  const trimmedLine = line.trim();
  if (trimmedLine && !trimmedLine.startsWith('#')) {
    const splitIdx = trimmedLine.indexOf('=');
    if (splitIdx > 0) {
      const key = trimmedLine.slice(0, splitIdx).trim();
      const value = trimmedLine.slice(splitIdx + 1).trim();
      env[key] = value;
    }
  }
});

const stripe = Stripe(env.VITE_STRIPE_SECRET_KEY);

const plans = [
  { name: 'Basic', amount: 5900, interval: 'month' },
  { name: 'Standard', amount: 8900, interval: 'month' },
  { name: 'Premium', amount: 12900, interval: 'month' }
];

async function createPrices() {
  console.log("Starting Stripe price creation for POC...");
  
  if (!env.VITE_STRIPE_SECRET_KEY) {
    console.error("Error: VITE_STRIPE_SECRET_KEY not found in .env");
    return;
  }

  const results = {};

  for (const plan of plans) {
    try {
      const product = await stripe.products.create({
        name: `CoachUp ${plan.name}`,
      });

      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: plan.amount,
        currency: 'usd',
        recurring: { interval: plan.interval },
      });

      console.log(`- Created ${plan.name}: ${price.id}`);
      results[plan.name.toUpperCase()] = price.id;
    } catch (error) {
      console.error(`Error creating ${plan.name}:`, error.message);
    }
  }

  // Update .env with new Price IDs
  let updatedEnv = envContent;
  if (results.BASIC) updatedEnv = updatedEnv.replace(/VITE_STRIPE_PRICE_BASIC=.*/, `VITE_STRIPE_PRICE_BASIC=${results.BASIC}`);
  if (results.STANDARD) updatedEnv = updatedEnv.replace(/VITE_STRIPE_PRICE_STANDARD=.*/, `VITE_STRIPE_PRICE_STANDARD=${results.STANDARD}`);
  if (results.PREMIUM) updatedEnv = updatedEnv.replace(/VITE_STRIPE_PRICE_PREMIUM=.*/, `VITE_STRIPE_PRICE_PREMIUM=${results.PREMIUM}`);

  fs.writeFileSync(envFilePath, updatedEnv);
  console.log("Successfully updated .env with real Price IDs!");
}

createPrices();
