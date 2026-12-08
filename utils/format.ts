export const formatDistance = (metres: number) =>
  metres < 1000 ? `${metres} m` : `${(metres / 1000).toFixed(2)} km`
