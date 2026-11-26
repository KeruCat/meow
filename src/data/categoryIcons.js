import { Speaker, Lightbulb, Theater, Armchair, Video, Mic, Tent, Package } from "lucide-react";

export const categoryIcons = {
  Speaker,
  Lightbulb,
  Theater,
  Armchair,
  Video,
  Mic,
  Tent,
  Package
};

export const iconNames = Object.keys(categoryIcons);

export function getIcon(name) {
  return categoryIcons[name] ?? Package;
}