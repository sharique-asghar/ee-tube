export const capitalize = (str) => {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const trimAndRemoveExtraSpace = (str) => {
  return str.trim().replace(/\s+/g, " "); // Trim and reduce multiple spaces to a single one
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
