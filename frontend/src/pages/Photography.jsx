import { useCallback, useEffect, useState } from "react";
import { Box, Button, Card, CircularProgress, Link, Typography } from "@mui/material";
import PageHeader from "../components/PageHeader";

const API_URL = "https://0mm3sz7j87.execute-api.us-east-1.amazonaws.com/Prod/get-s3-photos";

const Photography = () => {
    const [photos, setPhotos] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [rotation, setRotation] = useState(0);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch(API_URL)
            .then((res) => res.json())
            .then((data) => setPhotos(data))
            .catch((err) => {
                console.error("Error fetching photos:", err);
                setError(true);
            });
    }, []);

    // Move by `step` photos (wrapping around) and reset the rotation.
    const showPhoto = useCallback((step) => {
        setRotation(0);
        setCurrentIndex((prev) => (prev + step + photos.length) % photos.length);
    }, [photos.length]);

    const nextPhoto = () => showPhoto(1);
    const prevPhoto = () => showPhoto(-1);

    const rotatePhoto = () => {
        setRotation((prev) => prev + 90);
    };

    // Arrow keys move between photos.
    useEffect(() => {
        const onKey = (e) => {
            if (!photos.length) return;
            if (e.key === "ArrowRight") showPhoto(1);
            if (e.key === "ArrowLeft") showPhoto(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [photos.length, showPhoto]);

    // Preload the neighbouring photos so Back / Forward show them instantly.
    useEffect(() => {
        if (photos.length < 2) return;
        [currentIndex + 1, currentIndex - 1].forEach((i) => {
            const img = new Image();
            img.decoding = "async";
            img.src = photos[(i + photos.length) % photos.length].url;
        });
    }, [photos, currentIndex]);

    const photo = photos[currentIndex];

    return (
        <Box>
            <PageHeader
                eyebrow="Photography"
                title="Photo viewer"
                subtitle="A selection of my photos. Use the buttons or your arrow keys to browse."
            />
            <Card sx={{ padding: { xs: 2, md: 3 } }}>
                <Box
                    sx={{
                        height: { xs: 360, md: 520 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#f1f5f9",
                        borderRadius: 2,
                        overflow: "hidden",
                    }}
                >
                    {error && <Typography color="text.secondary">Photos couldn't be loaded right now.</Typography>}
                    {!error && !photo && <CircularProgress size={28} />}
                    {photo && (
                        <Box
                            component="img"
                            src={photo.url}
                            alt={photo.name}
                            decoding="async"
                            sx={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                objectFit: "contain",
                                transform: `rotate(${rotation}deg)`,
                                transition: "transform 0.3s",
                            }}
                        />
                    )}
                </Box>
                {photo && (
                    <Box
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 2,
                            marginTop: 2,
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            {currentIndex + 1} / {photos.length}
                            {photo.name ? ` · ${photo.name}` : ""}
                            {photo.original && (
                                <>
                                    {" · "}
                                    <Link
                                        href={photo.original}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        color="inherit"
                                        underline="hover"
                                    >
                                        View full size
                                    </Link>
                                </>
                            )}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1 }}>
                            <Button variant="outlined" onClick={prevPhoto}>Back</Button>
                            <Button variant="outlined" onClick={rotatePhoto}>Rotate</Button>
                            <Button variant="contained" onClick={nextPhoto}>Forward</Button>
                        </Box>
                    </Box>
                )}
            </Card>
        </Box>
    );
};

export default Photography;
