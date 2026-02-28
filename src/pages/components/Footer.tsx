import React, { useState } from "react";
import BenefitItem from "./BenefitItem";

export default function Footer() {
  const benefits = [
    {
      id: 1,
      icon: "/fresh.png",
      alt: "Fresh",
      title: "FRESH",
      description: "Plays grand no anomalies",
    },
    {
      id: 2,
      icon: "/vitamin.png",
      alt: "Vitamin",
      title: "VITAMIN",
      description: "Nispen non procers",
    },
    {
      id: 3,
      icon: "/amic.png",
      alt: "Organic",
      title: "ORGANIC",
      description: "Towegales weruris",
    },
  ];

  const openingHours = [
    { day: "Monday", time: "8:00 to 17:00" },
    { day: "Tuesday", time: "8:00 to 17:00" },
    { day: "Wednesday", time: "8:00 to 19:00" },
    { day: "Thursday", time: "08:00 to 13:00" },
  ];

  const [showHours, setShowHours] = useState(true);

  return (
    <footer className="footer">
      <div className="footer-left">
        <img
          src={`${process.env.PUBLIC_URL}/BCO.10d80141-d81e-44d1-bdc4-056e1f015eb0.png`}
          alt="Restaurant Logo"
          className="footer-main-img"
        />
      </div>
      <div className="footer-benefits">
        <h4 className="footer-heading">OUR MENU BENEFIT</h4>

        <div className="benefit-list">
          {benefits.map((item) => (
            <BenefitItem
              key={item.id}
              icon={item.icon}
              alt={item.alt}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
      <div className="footer-hours">
        <h4
          className="footer-heading"
          onClick={() => setShowHours(!showHours)}
          style={{ cursor: "pointer" }}
        >
          OPENING HOURS {showHours ? "▲" : "▼"}
        </h4>

        {showHours && (
          <ul>
            {openingHours.map((item) => (
              <li key={item.day}>
                <span>{item.day}</span> {item.time}
              </li>
            ))}
          </ul>
        )}
      </div>

    </footer>
  );
}