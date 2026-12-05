import {
  Box,
  Button,
  Card,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowBack, CalendarMonth, LocationOn } from "@mui/icons-material";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { EVENT_DATA, isEventPast } from "../components/EventGallery/eventData";

const formatDate = (date: Date, endDate?: Date) => {
  const start = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (!endDate) return start;

  return `${start} – ${endDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })}`;
};

export default function EventDetail() {
  const { eventId } = useParams();
  const event = EVENT_DATA.find((item) => item.id === eventId);

  if (!event) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "#fbfcfd" }}>
        <Navbar />
        <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
            Event not found
          </Typography>
          <Button component={Link} to="/events" startIcon={<ArrowBack />}>
            Back to events
          </Button>
        </Container>
      </Box>
    );
  }

  const hasEnded = isEventPast(event);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fbfcfd" }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
        <Button
          component={Link}
          to="/events"
          startIcon={<ArrowBack />}
          sx={{ mb: 3, color: "#111" }}
        >
          All events
        </Button>

        <Grid container spacing={{ xs: 3, md: 5 }} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src={event.image}
              alt={event.alt}
              sx={{
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                display: "block",
                borderRadius: 2,
                border: "1px solid #eaecf0",
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2.5}>
              <Chip
                label={hasEnded ? "Past event" : "Ongoing / Upcoming"}
                sx={{
                  alignSelf: "flex-start",
                  bgcolor: hasEnded ? "#eef1f4" : "#fff3e0",
                  color: hasEnded ? "#667085" : "#d97706",
                  fontWeight: 700,
                }}
              />
              <Typography variant="h3" component="h1" sx={{ fontSize: { xs: "2rem", md: "3rem" }, lineHeight: 1.08, fontWeight: 800 }}>
                {event.title}
              </Typography>
              <Typography sx={{ color: "#667085", lineHeight: 1.8 }}>
                {event.description ?? event.alt}
              </Typography>

              <Stack spacing={1.25}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <CalendarMonth fontSize="small" sx={{ color: "#f39200" }} />
                  <Typography>{formatDate(event.date, event.endDate)}</Typography>
                </Stack>
                {event.location && (
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <LocationOn fontSize="small" sx={{ color: "#f39200" }} />
                    <Typography>{event.location}</Typography>
                  </Stack>
                )}
              </Stack>

              {!hasEnded && event.registrationLink && (
                <Button
                  variant="contained"
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ alignSelf: "flex-start", bgcolor: "#f39200", "&:hover": { bgcolor: "#d97706" } }}
                >
                  Register now
                </Button>
              )}
            </Stack>
          </Grid>
        </Grid>

        {hasEnded && (
          <Box component="section" sx={{ mt: { xs: 5, md: 8 } }}>
            <Typography variant="h4" component="h2" sx={{ mb: 2.5, fontWeight: 800 }}>
              Event Gallery
            </Typography>

            {event.gallery?.length ? (
              <Grid container spacing={2}>
                {event.gallery.map((image, index) => (
                  <Grid key={image} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 2, border: "1px solid #eaecf0", overflow: "hidden" }}>
                      <CardMedia
                        component="img"
                        image={image}
                        alt={`${event.title} gallery image ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        sx={{ aspectRatio: "4 / 3", objectFit: "cover" }}
                      />
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography sx={{ color: "#667085" }}>
                Photos for this event will be available soon.
              </Typography>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}
