export function maskAccount(account: string): string {
  if (!account || account.length < 9) return account;
  const start = account.slice(0, 5);
  const end = account.slice(-4);
  return `${start} * * * * ${end}`;
}
