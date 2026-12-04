export const alumniImageMap: Record<string, string> = {
  "Ahmed Hassan": "/Ahmed%20hassan.jpg",
  "Andrew Collins": "/Andrew%20Collins.jpg",
  "Amanda Lewis": "/Amanda%20Lewis.jpg",
  "Kevin Ramirez": "/Kevin%20Ramirez.jpg",
  "Rebecca Allen": "/rebecca.jpg",
  "Sophia Turner": "/Sophia%20Turner.jpg",
  "Jennifer Morales": "/Jennifer%20Morales.jpg",
  "Emily Parker": "/Emily%20Parker.jpeg",
  "Rachel Green": "/Rachel%20green.jpg",
};

export const heroAlumniImages = [
  alumniImageMap["Ahmed Hassan"],
  alumniImageMap["Andrew Collins"],
  alumniImageMap["Amanda Lewis"],
  alumniImageMap["Kevin Ramirez"],
  alumniImageMap["Rebecca Allen"],
  alumniImageMap["Sophia Turner"],
  alumniImageMap["Jennifer Morales"],
  alumniImageMap["Emily Parker"],
  alumniImageMap["Rachel Green"],
];

export const alumniAltTextMap: Record<string, string> = {
  "/Ahmed%20hassan.jpg": "Ahmed Hassan, Sky States DevOps Graduate",
  "/Andrew%20Collins.jpg": "Andrew Collins, Sky States Cybersecurity Graduate",
  "/Amanda%20Lewis.jpg": "Amanda Lewis, Sky States Data Science Graduate",
  "/Kevin%20Ramirez.jpg": "Kevin Ramirez, Sky States DevOps Graduate",
  "/rebecca.jpg": "Rebecca Allen, Sky States Data Analytics Graduate",
  "/Sophia%20Turner.jpg": "Sophia Turner, Sky States Data Science Graduate",
  "/Jennifer%20Morales.jpg": "Jennifer Morales, Sky States Cybersecurity Graduate",
  "/Emily%20Parker.jpeg": "Emily Parker, Sky States Data Science Graduate",
  "/Rachel%20green.jpg": "Rachel Green, Sky States DevOps Graduate",
};

export function getAlumniAltText(src: string) {
  return alumniAltTextMap[src] || "Sky States LLC Alumni Graduate";
}

export function getAlumniImageUrl(name: string, fallbackUrl?: string | null) {
  return fallbackUrl || alumniImageMap[name] || "";
}