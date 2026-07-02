const prefixes = ["Prime","Elite","Royal","Capital","Nova","Quantum","Titan","Best","Advanced","Alpha","Treasury"];
const middles = ["Pip","Lot","Point","Profit","Invest","Spread","Leverage","Liquidity","Tick","Market"];
const suffixes = ["Group","FX","Markets","Holdings","Solutions","Global","Limited","Financials", "Trading","International","HUB"];

const comments = [
  "Trusted by absolutely nobody.",
  "Withdrawals are a philosophical concept.",
  "Give us your ID number.",
  "Regulated by vibes.",
  "Customer support hours are outside of your timezone.",
  "Deposits processed instantly. Withdrawals: maybe.",
  "Built in a basement with ambition.",
  "Spreads wider than our business model.",
  "Your funds are in a better place now.",
  "Risk management is handled by optimism.",
  "Execution speed depends on lunar cycles.",
  "Trading conditions may change depending on mood.",
  "We believe in transparency. We just don’t show it."
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generate() {
  const name = `${pick(prefixes)}${pick(middles)}${pick(suffixes)}`;
  const comment = pick(comments);

  document.getElementById("result").innerHTML = `
    <h2>${name}</h2>
    <p>${comment}</p>
  `;
}