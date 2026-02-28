import React from "react";
import OrangeCard from "./OrangeCard";

export default function Features() {

  const featureItems = [
    {
      id: 1,
      image: "/BCO.93ee0ff3-a199-40a6-b3c5-3b7cb4ecf1a1.png",
      alt: "Oranges",
      title: "ARCU VOLUT FAT VITAE",
      subtitle: "Phestiers 1geart",
    },
    {
      id: 2,
      image: "/BCO.2987c3b6-dc41-4b38-80d4-db22641f86f7.png",
      alt: "Orange Price",
      title: "$19,99, 90,99E",
      subtitle: "Orviste past bronps",
    },
    {
      id: 3,
      image: "/BCO.17bf05e2-3f74-4476-83d4-4430b95f7084.png",
      alt: "Mixed Berries",
      title: "SFIELY TUN DENARD",
      subtitle: "Ongand suniers",
    },
  ];

  return (
    <>
      <section className="orange-section-two">
        <div className="orange-grid horizontal-layout">
          {featureItems.map((item) => (
            <OrangeCard
              key={item.id}
              image={item.image}
              alt={item.alt}
              title={item.title}
              subtitle={item.subtitle}
            />
          ))}
        </div>
      </section>

      <section className="seeds-section horizontal-layout">
        <h3>Just imagine seeds and summer in gell sunshine.</h3>

        <div className="benef">
          <img
            src={`${process.env.PUBLIC_URL}/BCO.1e6a1d15-a5a8-4d5e-9f06-076088fc0dd5.png`}
            alt="Orange Juice"
            className="juice-img"
          />
        </div>

        <div className="benefit-card">
          <h4>EBEE WOUS BENEFIT.</h4>
          <p>With a low, illustrative sense materials experience</p>
          <button
            className="btn-primary"
            onClick={() => alert("More details coming soon!")}
          >
            LEARN MORE
          </button>
        </div>
      </section>
    </>
  );
}