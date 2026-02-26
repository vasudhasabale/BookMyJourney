/**
 * Maps destination names (as used in the app) to image paths in public/locations.
 * Image names in folder: andaman.jpg, goa.jpg, himachal.png, kerala.avif, ladak.jpg, rajasthan.jpg, sikkim.jpg
 */
const locationImageMap: Record<string, string> = {
  Rajasthan: "/locations/rajasthan.jpg",
  Kerala: "/locations/kerala.avif",
  Himachal: "/locations/himachal.png",
  Goa: "/locations/goa.jpg",
  Ladakh: "/locations/ladak.jpg",
  Sikkim: "/locations/sikkim.jpg",
  Andamans: "/locations/andaman.jpg",
};

export function getLocationImagePath(destinationName: string): string | null {
  return locationImageMap[destinationName] ?? null;
}
