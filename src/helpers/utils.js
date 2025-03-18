export const capitalize = (str) => {
  return str
    .split(/([^a-zA-Z]+)/) // Split by non-letter characters (keep the non-letters as separate parts)
    .map((part) => {
      if (/[a-zA-Z]/.test(part)) {
        // Check if the part contains letters
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      }
      return part; // Leave non-letter parts as is
    })
    .join("");
};

export const trimAndRemoveExtraSpace = (str) => {
  return str.trim().replace(/\s+/g, " ");
};

// Function to decode HTML entities like &quot; back to actual characters
export const decodeHTML = (html) => {
  var txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

export const formatString = (str) => {
  return capitalize(trimAndRemoveExtraSpace(decodeHTML(str)));
};

export const formatDateTime = (date) => {
  const currentDate = new Date();
  const publishDate = new Date(date);

  const timeDifference = currentDate - publishDate;

  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) {
    return `${years} year${years > 1 ? "s" : ""} ago`;
  }
  if (months > 0) {
    return `${months} month${months > 1 ? "s" : ""} ago`;
  }
  if (days > 0) {
    return `${days} day${days > 1 ? "s" : ""} ago`;
  }
  if (hours > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  }
  if (minutes > 0) {
    return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  }
  return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
};
