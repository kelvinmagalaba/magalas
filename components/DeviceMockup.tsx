import React from "react";

interface DeviceMockupProps {
  image: string;
  alt: string;
  label: string;
}

/**
 * Clean square-corner desktop & phone mockup frame displaying real project UI
 * photography — zero drop shadows or extra gradients per Brand Tokens.
 */
export default function DeviceMockup({ image, alt, label }: DeviceMockupProps) {
  return (
    <div className="dmock" aria-label={`${alt} device preview`}>
      <div className="dmock__desktop">
        <div className="dmock__chrome" aria-hidden="true">
          <span />
          <span />
          <span />
          <em>{label}</em>
        </div>
        <div className="dmock__screen">
          <img src={image} alt={alt} loading="eager" />
        </div>
      </div>

      <div className="dmock__phone" aria-hidden="true">
        <div className="dmock__notch" />
        <div className="dmock__phone-screen">
          <img src={image} alt="" loading="eager" />
        </div>
      </div>
    </div>
  );
}
