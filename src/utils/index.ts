export const classNames = (...classes: string[]) => {
  return classes.filter(Boolean).join(' ');
};

export const convertEpochToHHMM = (epochSeconds: number) => {
  const epochMilliseconds = epochSeconds * 1000;
  const dateObject = new Date(epochMilliseconds);

  const hours = dateObject.getHours();
  const minutes = dateObject.getMinutes();

  const formattedHours = hours < 10 ? '0' + hours : hours;
  const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

  return `${formattedHours}:${formattedMinutes}`;
};
