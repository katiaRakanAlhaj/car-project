import React from "react";
const FooterLink = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-x-2"
  >
    {icon}
    <span className="text-[#FAFAFA]">{label}</span>
  </a>
);
export default FooterLink;
