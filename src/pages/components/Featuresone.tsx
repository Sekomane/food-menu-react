import React, { useState } from "react";

interface FeatureHighlight {
  title: string;
  description: string;
  leftImage: string;
  rightImage: string;
}

export default function Featuresone() {
  const featureData: FeatureHighlight = {
    title: "Orange Benefit",
    description: "Just reogine seeds and summer in golden sunshine.",
    leftImage: "/orange-image.jpg",
    rightImage: "/orange-juice.png",
  };

  const [expanded, setExpanded] = useState(false);

  return (
    <section className="orange-section">
      <div className="orange-grid three-column-layout">
        
        <div className="orange-item left-image">
          <img
            src={`${process.env.PUBLIC_URL}${featureData.leftImage}`}
            alt="Oranges"
            className="juice-image"
          />
        </div>

        <div className="content">
          <h1 className="image-header">{featureData.title}</h1>

          <p className="title">
            {expanded
              ? featureData.description +
                " Fresh, organic, and rich in vitamins for daily health."
              : featureData.description}
          </p>

          <button
            className="btn-primary"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "SHOW LESS" : "LEARN MORE"}
          </button>
        </div>

        <div className="orange-item right-image">
          <img
            src={`${process.env.PUBLIC_URL}${featureData.rightImage}`}
            alt="Orange Juice"
            className="juice-image"
          />
        </div>

      </div>
    </section>
  );
}