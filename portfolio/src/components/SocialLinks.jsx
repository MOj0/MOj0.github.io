import "../scss/social.scss";
import githubIcon from "../assets/github.svg";

const SocialLinks = () => {
  const GITHUB_LINK = "https://github.com/MOj0";

  return (
    <div className="social_links">
      <ul>
        <li>
          <a className="social-icon" target="_blank" rel="noopener noreferrer" href={GITHUB_LINK}>
            <img src={githubIcon} alt="GitHub" className="github-icon" />
          </a>
        </li>
      </ul>
    </div>
  );
};

export default SocialLinks;
