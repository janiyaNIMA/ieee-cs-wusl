import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import { ArrowUpRight } from "lucide-react";
import type { EventItem } from "./eventData";
import { isEventPast } from "./eventData";
import styles from "./EventGallery.module.scss";

interface EventCardProps {
  event: EventItem;
  onClick?: (event: EventItem) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  const isPastEvent = isEventPast(event);

  const handleClick = () => {
    if (onClick) {
      onClick(event);
    } else if (event.link) {
      window.location.href = event.link;
    }
  };

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const displayDate = event.endDate
    ? `${formatDate(event.date)} – ${formatDate(event.endDate)}`
    : formatDate(event.date);

  return (
    <Card
      component="article"
      elevation={0}
      className={styles.eventCard}
      onClick={handleClick}
      tabIndex={0}
      role="group"
      aria-label={`${event.title} - ${event.category}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      sx={{
        bgcolor: "#ffffff",
        borderRadius: "8px",
        border: "1px solid #eaecf0",
        boxShadow: "none",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        height: "100%",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          borderColor: "#F39200",
          boxShadow: "0 8px 24px rgba(17, 17, 17, 0.06)",
        },
      }}
    >
      {/* Consistent Image Container */}
      <Box
        className={styles.imageContainer}
        sx={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          aspectRatio: "16 / 9",
        }}
      >
        <CardMedia
          component="img"
          image={event.image}
          alt={event.alt || event.title}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>

      {/* Card Content & Details */}
      <CardContent
        sx={{
          p: { xs: "12px 14px", sm: "16px 18px" },
          "&:last-child": { pb: { xs: "12px", sm: "16px" } },
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
        }}
      >
        {/* Metadata: Category & Date */}
        <Box sx={{ mb: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              mb: 0.75,
            }}
          >
            <Typography
              variant="caption"
              component="span"
              sx={{
                color: "#F39200",
                fontWeight: 700,
                fontSize: { xs: "0.7rem", sm: "0.75rem" },
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {event.category}
            </Typography>
            <Typography
              variant="caption"
              component="span"
              sx={{
                color: "#555555",
                fontSize: { xs: "0.75rem", sm: "0.8rem" },
                fontWeight: 500,
              }}
            >
              {displayDate}
            </Typography>
          </Box>

          {/* Event Title */}
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontSize: { xs: "0.98rem", sm: "1.1rem" },
              fontWeight: 700,
              color: "#111111",
              lineHeight: 1.3,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {event.title}
          </Typography>
        </Box>

        {/* Action Row with circular arrow */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            mt: "auto",
            pt: 0.5,
          }}
        >
          <CardActionButton event={event} variant="icon" />
          {!isPastEvent && <CardActionButton event={event} variant="text" />}
        </Box>
      </CardContent>
    </Card>
  );
};

interface CardActionButtonProps {
  event: EventItem;
  variant: "icon" | "text";
}

const CardActionButton: React.FC<CardActionButtonProps> = ({ event, variant }) => {
  if (!event.link) return null;
  if (variant === "text" && !event.registrationLink) return null;

  const handleInteraction = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  if (variant === "icon") {
    return (
      <IconButton
        component="a"
        href={event.link}
        size="small"
        aria-label={`Learn more about ${event.title}`}
        className={styles.cardActionBtn}
        onClick={handleInteraction}
        onKeyDown={handleInteraction}
        sx={{
          width: { xs: 32, sm: 36 },
          height: { xs: 32, sm: 36 },
          borderRadius: "50%",
          border: "1px solid #e2e8f0",
          bgcolor: "#f8fafc",
          color: "#111111",
          transition: "all 0.2s ease",
          "&:hover": {
            bgcolor: "#F39200",
            borderColor: "#F39200",
            color: "#ffffff",
            transform: "translate(2px, -2px)",
          },
        }}
      >
        <ArrowUpRight size={16} />
      </IconButton>
    );
  }

  return (
    <Box
      component="a"
      href={event.registrationLink ?? event.link}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.registerBtn}
      aria-label={`Register for ${event.title}`}
      onClick={handleInteraction}
      onKeyDown={handleInteraction}
      sx={{
        ml: "8px",
        px: "12px",
        py: "6px",
        fontSize: "0.85rem",
        fontWeight: 600,
        color: "#ffffff",
        bgcolor: "#F39200",
        borderRadius: "4px",
        textDecoration: "none",
        transition: "background-color 0.2s ease, transform 0.2s ease",
        "&:hover": {
          bgcolor: "#e07b00",
          transform: "translateY(-2px)",
        },
      }}
    >
      Register
    </Box>
  );
};

export default EventCard;
