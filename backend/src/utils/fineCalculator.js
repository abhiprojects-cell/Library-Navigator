import { FINE_PER_DAY } from "../config/library.config.js";

export const calculateFine = (returnDate) => {
  const today = new Date();

  if (today <= returnDate) {
    return {
      overdueDays: 0,
      fine: 0,
      isOverdue: false,
    };
  }

  const diffTime = today - returnDate;
  const overdueDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return {
    overdueDays,
    fine: overdueDays * FINE_PER_DAY,
    isOverdue: true,
  };
};
