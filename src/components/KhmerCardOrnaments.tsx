import React from 'react';

const floralLeftUrl = import.meta.env.BASE_URL + 'elements/card-floral-left.png';
const floralRightUrl = import.meta.env.BASE_URL + 'elements/card-floral-right.png';

interface KhmerCardOrnamentsProps {
  side?: 'both' | 'left' | 'right';
}

/** Decorative Khmer floral corner scrollwork matching the photo gallery frame. */
export const KhmerCardOrnaments: React.FC<KhmerCardOrnamentsProps> = ({ side = 'both' }) => (
  <>
    {(side === 'both' || side === 'left') && (
      <img
        src={floralLeftUrl}
        alt=""
        width={320}
        height={836}
        decoding="async"
        aria-hidden="true"
        className="khmer-ornate-ornament khmer-ornate-ornament-left"
      />
    )}
    {(side === 'both' || side === 'right') && (
      <img
        src={floralRightUrl}
        alt=""
        width={320}
        height={836}
        decoding="async"
        aria-hidden="true"
        className="khmer-ornate-ornament khmer-ornate-ornament-right"
      />
    )}
  </>
);
