// Format as YYYY-MM-DD in local time (toISOString would shift the day in timezones ahead of UTC)
export const formatLocalDate = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
};

// Turn a failed API request into a message for the user
export const getErrorMessage = (error: unknown) => {
  const status =
    typeof error === "object" && error !== null && "status" in error
      ? error.status
      : undefined;

  if (status === 401) {
    return "Please sign in to continue.";
  }
  if (status === 400) {
    return "This slot has already started.";
  }
  if (status === 409) {
    return "This slot is already booked.";
  }
  if (status === 403) {
    return "Only admins can do this.";
  }

  return "Something went wrong. Please try again.";
};
