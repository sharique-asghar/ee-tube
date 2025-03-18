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
