import {
  FaBehance,
  FaDribbble,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaThreads,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { siteConfig } from "@/lib/site-config";

const iconMap = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  behance: FaBehance,
  github: FaGithub,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  pinterest: FaPinterestP,
  threads: FaThreads,
  x: FaXTwitter,
};

const labelMap = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  behance: "Behance",
  github: "GitHub",
  youtube: "YouTube",
  dribbble: "Dribbble",
  pinterest: "Pinterest",
  threads: "Threads",
  x: "X",
};

type SocialIconsProps = {
  className?: string;
  itemClassName?: string;
};

export function SocialIcons({ className = "", itemClassName = "" }: SocialIconsProps) {
  const entries = Object.entries(siteConfig.socialLinks).filter((entry): entry is [keyof typeof iconMap, string] =>
    Boolean(entry[1]),
  );

  if (!entries.length) {
    return null;
  }

  return (
    <div className={className}>
      {entries.map(([key, href]) => {
        const Icon = iconMap[key];
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={labelMap[key]}
            className={itemClassName}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
