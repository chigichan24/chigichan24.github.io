import { useLanguage } from "../contexts/LanguageContext";
import "./Presentation.css";

type PresentationItemProps = {
  imageUrl: string;
  titleKey: string;
  contentUrlKey: string;
  youtubeUrlKey?: string;
};

function PresentationItem({ imageUrl, titleKey, contentUrlKey, youtubeUrlKey }: PresentationItemProps) {
  const { t } = useLanguage();
  
  return (
    <div className="presentation-item">
      <div className="presentation-image-container">
        <img src={imageUrl} alt={t(`${titleKey}`)} />
        <div className="presentation-links">
          <a href={t(`${contentUrlKey}`)} target="_blank" rel="noopener noreferrer">
            <img src="/link_icon.svg" alt="external content link" />
          </a>
          {youtubeUrlKey && (
            <a href={t(`${youtubeUrlKey}`)} target="_blank" rel="noopener noreferrer">
              <img src="/video_icon.svg" alt="YouTube" />
            </a>
          )}
        </div>
      </div>
      <h4 className="presentation-title">{t(`${titleKey}`)}</h4>
    </div>
  );
}

export function Presentations() {
  const presentations = [
    {
      imageUrl: "/presentations/kotlinfest2026.jpg",
      titleKey: "about.presentation.kotlin_fest_2026.title",
      contentUrlKey: "about.presentation.kotlin_fest_2026.speakerdeck",
      youtubeUrlKey: "about.presentation.kotlin_fest_2026.youtube"
    },
    {
      imageUrl: "/presentations/kotlinleeds2026.jpg",
      titleKey: "about.presentation.kotlinleeds2026.title",
      contentUrlKey: "about.presentation.kotlinleeds2026.speakerdeck",
      youtubeUrlKey: "about.presentation.kotlinleeds2026.youtube"
    },
    {
      imageUrl: "/presentations/droidkaigi2026_session.jpg",
      titleKey: "about.presentation.droidkaigi2026_session.title",
      contentUrlKey: "about.presentation.droidkaigi2026_session.speakerdeck",
      youtubeUrlKey: "about.presentation.droidkaigi2026_session.youtube"
    },
    {
      imageUrl: "/presentations/droidkaigi2026_poster.jpg",
      titleKey: "about.presentation.droidkaigi2026_poster.title",
      contentUrlKey: "about.presentation.droidkaigi2026_poster.speakerdeck"
    },
    {
      imageUrl: "/presentations/hatoko.png",
      titleKey: "about.presentation.hatoko2026.title",
      contentUrlKey: "about.presentation.hatoko2026.url"
    },
    {
      imageUrl: "/presentations/xpbc.jpg",
      titleKey: "about.presentation.xpbc2026.title",
      contentUrlKey: "about.presentation.xpbc2026.url"
    },
    {
      imageUrl: "/presentations/crune.jpg",
      titleKey: "about.presentation.crune2026.title",
      contentUrlKey: "about.presentation.crune2026.url"
    },
    {
      imageUrl: "/presentations/duff.jpg",
      titleKey: "about.presentation.duff2026.title",
      contentUrlKey: "about.presentation.duff2026.url"
    },
    {
      imageUrl: "/presentations/upgrade_kotlin.jpg",
      titleKey: "about.presentation.kotlin_upgrade.title",
      contentUrlKey: "about.presentation.kotlin_upgrade.speakerdeck"
    },
    {
      imageUrl: "/presentations/flutterkaigi2025.jpg",
      titleKey: "about.presentation.flutterkaigi2025.title",
      contentUrlKey: "about.presentation.flutterkaigi2025.speakerdeck",
      youtubeUrlKey: "about.presentation.flutterkaigi2025.youtube"
    },
    {
      imageUrl: "/presentations/kotlinfest2025.jpg",
      titleKey: "about.presentation.kotlin_fest_2025.title",
      contentUrlKey: "about.presentation.kotlin_fest_2025.speakerdeck",
      youtubeUrlKey: "about.presentation.kotlin_fest_2025.youtube"
    },
    {
      imageUrl: "/presentations/ai_agent_test.jpg",
      titleKey: "about.presentation.ai_agent_test.title",
      contentUrlKey: "about.presentation.ai_agent_test.speakerdeck",
      youtubeUrlKey: "about.presentation.ai_agent_test.youtube"
    },
    {
      imageUrl: "/presentations/droidkaigicollect_20.jpg",
      titleKey: "about.presentation.droidkaigi_collect_20.title",
      contentUrlKey: "about.presentation.droidkaigi_collect_20.speakerdeck"
    },
    {
      imageUrl: "/presentations/androidtestnight2024.jpg",
      titleKey: "about.presentation.androidtestnight2024.title",
      contentUrlKey: "about.presentation.androidtestnight2024.speakerdeck"
    },
    {
      imageUrl: "/presentations/flutterkaigi2024.jpg",
      titleKey: "about.presentation.flutterkaigi2024.title",
      contentUrlKey: "about.presentation.flutterkaigi2024.speakerdeck",
      youtubeUrlKey: "about.presentation.flutterkaigi2024.youtube"
    },
    {
      imageUrl: "/presentations/documentsprovider2024.jpg",
      titleKey: "about.presentation.documentsprovider2024.title",
      contentUrlKey: "about.presentation.documentsprovider2024.speakerdeck"
    },
    {
      imageUrl: "/presentations/predictiveback2023.jpg",
      titleKey: "about.presentation.predictiveback2023.title",
      contentUrlKey: "about.presentation.predictiveback2023.speakerdeck"
    },
    {
      imageUrl: "/presentations/droidkaigi2022.jpg",
      titleKey: "about.presentation.droidkaigi2022.title",
      contentUrlKey: "about.presentation.droidkaigi2022.speakerdeck",
      youtubeUrlKey: "about.presentation.droidkaigi2022.youtube"
    },
    {
      imageUrl: "/presentations/droidkaigi2021.jpg",
      titleKey: "about.presentation.droidkaigi2021.title",
      contentUrlKey: "about.presentation.droidkaigi2021.speakerdeck",
      youtubeUrlKey: "about.presentation.droidkaigi2021.youtube"
    },
    {
      imageUrl: "/presentations/droidkaigi2020.jpg",
      titleKey: "about.presentation.droidkaigi2020.title",
      contentUrlKey: "about.presentation.droidkaigi2020.speakerdeck"
    }
  ];

  return (
    <div className="presentations-grid">
      {presentations.map((presentation, index) => (
        <PresentationItem
          key={index}
          imageUrl={presentation.imageUrl}
          titleKey={presentation.titleKey}
          contentUrlKey={presentation.contentUrlKey}
          youtubeUrlKey={presentation.youtubeUrlKey}
        />
      ))}
    </div>
  );
} 
