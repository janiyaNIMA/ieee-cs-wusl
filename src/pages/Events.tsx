import IconButton from "@mui/material/IconButton";
import EventCard from "../components/EventGallery/EventCard";
import { EVENT_DATA, isEventPast } from "../components/EventGallery/eventData";
import Navbar from "../components/Navbar";
import styles from "./Events.module.scss";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

function Events() {
  const ongoingEvents = EVENT_DATA.filter((event) => !isEventPast(event));
  const previousEvents = EVENT_DATA.filter((event) => isEventPast(event));

  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollPrev(track.scrollLeft > 6);
    setCanScrollNext(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 6,
    );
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

  const handleScrollClick = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const scrollOffset = track.clientWidth > 800 ? 820 : track.clientWidth;
    track.scrollBy({
      left: direction === "next" ? scrollOffset : -scrollOffset,
      behavior: "smooth",
    });
  };

  return (
    <div className={styles.page}>
      <Navbar />

      <main id="main-content" className={styles.main}>

        { /* 1. Ongoing Events Section */ }

        <section id="ongoing-events" className={styles.gallerySection}>
          <header className={styles.header}>
            <h1 className={styles.title}>
              <span>Ongoing</span>
              <span className={styles.accent}>Event.</span>
            </h1>
          </header>

          <section className={styles.section} aria-labelledby="ongoing-events">
            {ongoingEvents.length > 0 ? (
              <div
                className={`${styles.grid} ${styles.ongoingGrid}`}
                ref={trackRef}
              >
                {ongoingEvents.map((event) => (
                  <div className={styles.eventItem} key={event.id}>
                    <EventCard event={event} />
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.emptyState}>
                Currently, there are no ongoing events.
              </p>
            )}
          </section>
          
          {/* 4. Gallery Controls */}

          {ongoingEvents.length > 0 && (
          <div className={styles.controlsRow}>
            <div className={styles.buttonGroup}>
              <IconButton
                size="small"
                onClick={() => handleScrollClick("prev")}
                disabled={!canScrollPrev}
                aria-label="Scroll to previous events"
                className={styles.navArrowBtn}
              >
                <ChevronLeft size={20} />
              </IconButton>

              <IconButton
                size="small"
                onClick={() => handleScrollClick("next")}
                disabled={!canScrollNext}
                aria-label="Scroll to next events"
                className={styles.navArrowBtn}
              >
                <ChevronRight size={20} />
              </IconButton>
            </div>
          </div>
        )}
        </section>

        { /* 2. Previous Events Section */ }

        <section className={styles.section} aria-labelledby="previous-events">
          <div className={styles.sectionHeader}>
            <h2 id="previous-events" className={styles.sectionTitle}>
              Previous Events
            </h2>
            <span className={styles.count}>{previousEvents.length} Events</span>
          </div>

          <div className={styles.grid}>
            {previousEvents.map((event) => (
              <div className={styles.eventItem} key={event.id}>
                <EventCard event={event} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Events;
