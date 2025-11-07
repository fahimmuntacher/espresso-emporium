import React from "react";
import badge1 from "../../../assets/badges/item1.png";
import badge2 from "../../../assets/badges/item2.png";
import badge3 from "../../../assets/badges/item3.png";
import badge4 from "../../../assets/badges/item4.png";
import "../../../index.css";

const badges = [
  {
    icon: badge1,
    title: "Awesome Aroma",
    description:
      "You will definitely be a fan of the design & aroma of your coffee",
  },
  {
    icon: badge2,
    title: "High Quality",
    description: "We served the coffee to you maintaining the best quality",
  },
  {
    icon: badge3,
    title: "Pure Grades",
    description: "The coffee is made of the green coffee beans   you will love",
  },
  {
    icon: badge4,
    title: "Proper Roasting",
    description:
      "Your coffee is brewed by first roasting the green coffee beans",
  },
];

badges.map((badge) => {
  console.log(badge);
});

const Badges = () => {
  return (
    <div className="bg-[#ECEAE3]">
      <div className="max-w-7xl mx-auto py-8 flex items-center gap-10">
        {badges.map((badge) => (
          <div className="space-y-2.5">
            <img src={badge.icon} alt="" />
            <h1 className="rancho-regular text-primary text-3xl">
              {badge.title}
            </h1>
            <p className="text-primary">{badge.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;
