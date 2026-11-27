export const BOOKING_STATUSES = {
  new: {
    label: "Новая",
    className: "border-accent/50 bg-accent/10 text-accent",
  },
  confirmed: {
    label: "Подтверждена",
    className: "border-accent-dim/60 bg-accent-dim/10 text-accent-dim",
  },
  issued: {
    label: "Выдана",
    className: "border-sky-400/50 bg-sky-400/10 text-sky-300",
  },
  returned: { label: "Возвращена", className: "border-line text-ink-muted" },
  cancelled: {
    label: "Отменена",
    className: "border-red-400/40 bg-red-400/10 text-red-400",
  },
};


export const ACTIVE_STATUSES = ["new", "confirmed", "issued"];

export const STATUS_ACTIONS = {
  new: [
    { status: "confirmed", label: "Подтвердить" },
    { status: "cancelled", label: "Отменить", danger: true },
  ],
  confirmed: [
    { status: "issued", label: "Выдать" },
    { status: "cancelled", label: "Отменить", danger: true },
  ],
  issued: [{ status: "returned", label: "Принять возврат" }],
  returned: [],
  cancelled: [],
};

export const STATUS_NOTICES = {
  confirmed: "Заказ подтверждён",
  issued: "Оборудование выдано",
  returned: "Возврат оформлен",
  cancelled: "Заказ отменён",
};
