import { useCallback, useEffect, useRef, useState } from "react";
import { IconButton } from "@mui/material";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion, type Variants } from "motion/react";
import profImage from "../../assets/members/Prof. V.G.T.N. Vidanagama.png";
import hashanImage from "../../assets/members/Hashan Maduwantha.png";
import kavinduImage from "../../assets/members/Kavindu Ranasinghe.png";
import lakshikaImage from "../../assets/members/Lakshika Palagewaththa.png";
import punsaraniImage from "../../assets/members/Punsarani.png";
import ravinduImage from "../../assets/members/Ravindu Induwara.png";
import sanuraImage from "../../assets/members/Sanura Sandaruwan.png";
import shalaniImage from "../../assets/members/Shalani Malsha.png";
import shehanImage from "../../assets/members/Shehan Silva.png";
import tharinduImage from "../../assets/members/Tharindu Munasinghe.png";
import udanImage from "../../assets/members/Udan Dinujaya.png";
import wanigasekaraImage from "../../assets/members/W.A.D.S.Wanigasekara .png";
import senathImage from "../../assets/members/senath chandira.png";
import MemberCard from "./MemberCard";
import styles from "./TeamSection.module.scss";

interface TeamMember {
  name: string;
  title: string;
  image: string;
}

const members: TeamMember[] = [
  { name: "Prof. V.G.T.N. Vidanagama", title: "Chapter Advisor", image: profImage },
  { name: "Hashan Maduwantha", title: "Chair", image: hashanImage },
  { name: "Kavindu Ranasinghe", title: "Vice Chair", image: kavinduImage },
  { name: "Lakshika Palagewaththa", title: "Secretary", image: lakshikaImage },
  { name: "Punsarani", title: "Treasurer", image: punsaraniImage },
  { name: "Ravindu Induwara", title: "Committee Member", image: ravinduImage },
  { name: "Sanura Sandaruwan", title: "Committee Member", image: sanuraImage },
  { name: "Shalani Malsha", title: "Committee Member", image: shalaniImage },
  { name: "Shehan Silva", title: "Committee Member", image: shehanImage },
  { name: "Tharindu Munasinghe", title: "Committee Member", image: tharinduImage },
  { name: "Udan Dinujaya", title: "Committee Member", image: udanImage },
  { name: "W.A.D.S. Wanigasekara", title: "Committee Member", image: wanigasekaraImage },
  { name: "Senath Chandira", title: "Committee Member", image: senathImage },
];

export default function TeamSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  const updateScrollBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollPrev(track.scrollLeft > 6);
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 6);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    const track = trackRef.current;
    if (!track) return;

    track.addEventListener("scroll", updateScrollBounds, { passive: true });
    window.addEventListener("resize", updateScrollBounds);

    return () => {
      track.removeEventListener("scroll", updateScrollBounds);
      window.removeEventListener("resize", updateScrollBounds);
    };
  }, [updateScrollBounds]);

  const handleScroll = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction === "next" ? track.clientWidth * 0.75 : -track.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  const cardVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="team" className={styles.teamSection} aria-label="Our team">
      <div className={styles.container}>
        <header className={styles.headerRow}>
          <h2 className={styles.title}>
            <span className={styles.titleLine}>Our team</span>
            <span className={styles.titleLine}>Members<span className={styles.accentDot}>.</span></span>
          </h2>
        </header>

        <div ref={trackRef} className={styles.track}>
          {members.map((member) => (
            <MemberCard
              key={member.name}
              name={member.name}
              title={member.title}
              image={member.image}
              variants={cardVariants}
            />
          ))}
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.buttonGroup}>
            <IconButton
              size="small"
              onClick={() => handleScroll("prev")}
              disabled={!canScrollPrev}
              aria-label="Scroll to previous team members"
              className={styles.navArrowBtn}
            >
              <ChevronLeft size={20} />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => handleScroll("next")}
              disabled={!canScrollNext}
              aria-label="Scroll to next team members"
              className={styles.navArrowBtn}
            >
              <ChevronRight size={20} />
            </IconButton>
          </div>
        </div>
      </div>
    </section>
  );
}
