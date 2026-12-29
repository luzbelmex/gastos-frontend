export const formatAmount = (amount: number | null) =>
  typeof amount === 'number'
    ? amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })
    : 'Sin cantidad'
