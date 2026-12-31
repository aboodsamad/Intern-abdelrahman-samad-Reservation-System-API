export const atBeirut = (day, time) =>
  new Date(
    Temporal.ZonedDateTime.from(`${day}T${time}[Asia/Beirut]`)
      .epochMilliseconds,
  );

export const toTime = (date) =>
  date.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Beirut",
    hour: "2-digit",
    minute: "2-digit",
  });

export const toDay = (date) => {
  return date.toLocaleDateString("en-CA", {
    timeZone: "Asia/Beirut",
  });
};
 