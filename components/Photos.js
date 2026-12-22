import Image from "next/image";

// Every photo has a descriptive file name + alt text (helps Google Images) and
// is resized / converted to WebP and lazy-loaded automatically by next/image.
// To swap a photo: replace the file in public/images (keep the name) and update its alt text here.
export const PHOTOS = {
  hotel: { src: "/images/hotel-building-exterior.jpg", w: 1262, h: 946, alt: "Hotel building exterior with a rooftop hotel sign" },
  room: { src: "/images/hotel-room-bed.jpg", w: 934, h: 621, alt: "Clean hotel room with a double bed and bedside lamps" },
  lobby: { src: "/images/hotel-lobby-reception.jpg", w: 934, h: 621, alt: "Hotel lobby with seating and a reception desk" },
  paperwork: { src: "/images/hotel-claim-paperwork.jpg", w: 932, h: 621, alt: "Checking hotel expenses with a calculator and notebook for a travel claim" },
};

// Fills its parent box (parent needs position + size). Used for the hero and room backgrounds.
export function FillPhoto({ name, sizes, eager = false, position = "center" }) {
  const p = PHOTOS[name];
  return (
    <Image
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      style={{ objectFit: "cover", objectPosition: position }}
      {...(eager ? { loading: "eager", fetchPriority: "high" } : {})}
    />
  );
}

export function Photo({ name, sizes = "(max-width: 760px) 92vw, 560px" }) {
  const p = PHOTOS[name];
  return <Image className="photo" src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={sizes} />;
}

// Photo on one side, content on the other (stacks on phones).
export function Split({ name, children }) {
  return (
    <div className="split">
      <Photo name={name} />
      <div>{children}</div>
    </div>
  );
}
