import React from "react";

interface OrangeCardProps {
  image: string;
  alt: string;
  title: string;
  subtitle: string;
}

export default function OrangeCard({
  image,
  alt,
  title,
  subtitle,
}: OrangeCardProps) {
  return (
    <div className="orange-item">
      <img
        src={`${process.env.PUBLIC_URL}${image}`}
        alt={alt}
        className="juice-img"
      />
      <p className="title">{title}</p>
      <small className="subtitle">{subtitle}</small>
    </div>
  );
}