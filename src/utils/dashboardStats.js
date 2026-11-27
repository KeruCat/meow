export function getEquipmentSummary(equipment) {
  const totalUnits = equipment.reduce((sum, item) => sum + item.total, 0);
  const availableUnits = equipment.reduce(
    (sum, item) => sum + item.available,
    0,
  );
  const busyUnits = totalUnits - availableUnits;
  const busyPercent =
    totalUnits === 0 ? 0 : Math.round((busyUnits / totalUnits) * 100);
  const soldOut = equipment.filter((item) => item.available === 0).length;

  return {
    positions: equipment.length,
    totalUnits,
    availableUnits,
    busyUnits,
    busyPercent,
    soldOut,
  };
}

export function getTopLoaded(equipment, count = 5) {
  return equipment
    .filter((item) => item.total > 0)
    .map((item) => {
      const busy = item.total - item.available;
      return {
        id: item.id,
        name: item.name,
        busy,
        total: item.total,
        busyPercent: Math.round((busy / item.total) * 100),
      };
    })
    .sort((a, b) => b.busyPercent - a.busyPercent || b.busy - a.busy)
    .slice(0, count);
}

export function getLowStock(equipment, threshold = 0.5, count = 5) {
  return equipment
    .filter(
      (item) => item.total > 0 && item.available / item.total <= threshold,
    )
    .sort((a, b) => a.available / a.total - b.available / b.total)
    .slice(0, count);
}
