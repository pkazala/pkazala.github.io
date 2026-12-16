// Copy and photos for the "About me" section on the homepage.
//
// The sentence is built from plain text and keywords. Each keyword shows a
// photo when hovered (or tapped on touch screens).
//
// To swap a placeholder for a real photo, add `photo` to that keyword:
//   photo: { src: "https://<r2-host>/about/presenting.webp", alt: "Piotr presenting at ..." }
// Any image URL works (R2, or a file in /public). Portrait images (4:5) fit best.
// Keywords without `photo` show a tinted placeholder card.

export type AboutKeyword = {
  id: string;
  label: string;
  /** Tint for the keyword underline and placeholder card. */
  tint: string;
  photo?: { src: string; alt: string };
};

export type AboutSegment = string | AboutKeyword;

export const aboutSentence: AboutSegment[] = [
  "I love ",
  { id: "presenting", label: "presenting", tint: "#f97316" },
  ", ",
  { id: "hosting", label: "hosting events", tint: "#8b5cf6" },
  ", ",
  { id: "designing", label: "designing", tint: "#0ea5e9" },
  ", ",
  { id: "competing", label: "competing", tint: "#ef4444" },
  " and ",
  { id: "photography", label: "taking photos", tint: "#10b981" },
  ".",
];
