// Turn a failed API request into a message for the user
export const getErrorMessage = (error: unknown) => {
  const status =
    typeof error === "object" && error !== null && "status" in error
      ? error.status
      : undefined;

  if (status === 401) {
    return "Please sign in to continue.";
  }
  if (status === 403) {
    return "Only admins can do this.";
  }

  return "Something went wrong. Please try again.";
};
