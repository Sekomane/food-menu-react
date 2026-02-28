import React from "react";

interface BenefitItemProps {
  icon: string;
  alt: string;
  title: string;
  description: string;
}

export default function BenefitItem({
  icon,
  alt,
  title,
  description,
}: BenefitItemProps) {
  return (
    <div className="benefit-item">
      <img
        src={`${process.env.PUBLIC_URL}${icon}`}
        alt={alt}
        className="benefit-icon"
      />
      <div>
        <p className="benefit-title">{title}</p>
        <small>{description}</small>
      </div>
    </div>
  );
}