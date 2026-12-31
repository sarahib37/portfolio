
import Link from "next/link";
import {
  FaGithub,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

interface SocialsProps {
  className?: string;
  containerStyles?: string;
  iconStyles?: string;
}

const socials = [
  {
    icon: <FaGithub />,
    path: "https://github.com/sarahib37",
  },
  {
    icon: <FaLinkedinIn />,
    path: "https://www.linkedin.com/in/sarah-igwebenson-a41173360",
  },
];

const Socials = ({
  className,
  containerStyles = "flex items-center gap-4",
  iconStyles = "text-xl text-muted-foreground transition-colors hover:text-primary",
}: SocialsProps) => {
  return (
    <div className={`${containerStyles} ${className ?? ""}`}>
      {socials.map((social) => (
        <Link
          key={social.path}
          href={social.path}
          target="_blank"
          rel="noopener noreferrer"
          className={iconStyles}
          aria-label={`Visit ${social.path.includes("github") ? "GitHub" : social.path.includes("linkedin") ? "LinkedIn" : "X"}`}
        >
          {social.icon}
        </Link>
      ))}
    </div>
  );
};

export default Socials;