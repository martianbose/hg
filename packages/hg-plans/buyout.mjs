export function calculateBuyout({ deviceMsrp, downPayment = 0, termMonths = 12, monthsPaid = 0, apr = 0, buyoutDiscountRate = 0 }) {
  if (termMonths <= 0) throw new Error("termMonths must be positive");
  const financedPrincipal = Math.max(0, deviceMsrp - downPayment);
  const monthlyRate = apr / 12;
  const monthlyInstallment = monthlyRate === 0 ? financedPrincipal / termMonths : (financedPrincipal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths));
  const clampedPaid = Math.min(Math.max(0, monthsPaid), termMonths);
  const remainingMonths = termMonths - clampedPaid;
  const remainingPrincipal = monthlyRate === 0 ? financedPrincipal * (remainingMonths / termMonths) : remainingMonths === 0 ? 0 : (monthlyInstallment * (1 - Math.pow(1 + monthlyRate, -remainingMonths))) / monthlyRate;
  const buyoutPayoff = remainingPrincipal * (1 - buyoutDiscountRate);
  const totalIfKeptOnPlan = downPayment + monthlyInstallment * termMonths;
  const totalIfBoughtOutNow = downPayment + monthlyInstallment * clampedPaid + buyoutPayoff;
  const round2 = (n) => Math.round(n * 100) / 100;
  return { monthlyInstallment: round2(monthlyInstallment), remainingMonths, remainingPrincipal: round2(remainingPrincipal), buyoutPayoff: round2(buyoutPayoff), totalIfKeptOnPlan: round2(totalIfKeptOnPlan), totalIfBoughtOutNow: round2(totalIfBoughtOutNow), netSavingsVsPlan: round2(totalIfKeptOnPlan - totalIfBoughtOutNow) };
}
