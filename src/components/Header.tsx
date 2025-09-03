'use client'

import React from 'react';
import CardNav, { CardNavItem } from './CardNav';

export const Header = () => {
  const navItems: CardNavItem[] = [
    {
      label: "About",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Story", href: "#about", ariaLabel: "About our story" },
        { label: "Vision", href: "#about", ariaLabel: "Our vision" }
      ]
    },
    {
      label: "Gallery", 
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Portfolio", href: "#gallery", ariaLabel: "View portfolio" },
        { label: "Latest Work", href: "#gallery", ariaLabel: "Latest photography work" }
      ]
    },
    {
      label: "Contact",
      bgColor: "#271E37", 
      textColor: "#fff",
      links: [
        { label: "Get in Touch", href: "#contact", ariaLabel: "Contact us" },
        { label: "Collaborate", href: "#contact", ariaLabel: "Collaboration inquiries" }
      ]
    }
  ];

  return (
    <CardNav
      logo="/loxy-logo.svg"
      logoAlt="LOXY Logo"
      items={navItems}
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
    />
  );
};