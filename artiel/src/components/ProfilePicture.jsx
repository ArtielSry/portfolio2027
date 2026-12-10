export default function ProfilePicture({
  src,
  responsiveSrc,
  alt = "Retrato de Soraya Artiel",
  className = "",
}) {
  const desktopSrc = src || "/portfolio2027/assets/public/artiel-pic-profile.png";
  const mobileSrc =
    responsiveSrc ||
    src ||
    "/portfolio2027/assets/public/artiel-soraya-web-designer-responsive.webp";

  return (
    <div className={`section-profile-picture ${className}`.trim()}>
      <div className="bg">
        <img
          className={`index-profile-picture ${className ? `${className}__img` : ""}`.trim()}
          src={desktopSrc}
          alt={alt}
        />
        <img
          className={`index-profile-picture-responsive ${className ? `${className}__img-responsive` : ""}`.trim()}
          src={mobileSrc}
          alt={alt}
        />
      </div>
    </div>
  );
}