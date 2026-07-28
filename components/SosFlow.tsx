"use client";

import { useRef, useState } from "react";
import Hero from "./Hero";
import ServiceSelection from "./ServiceSelection";
import BikeModelInput from "./BikeModelInput";
import LocationSection from "./LocationSection";
import SosButton from "./SosButton";
import { SERVICE_OPTIONS } from "@/lib/services";
import { Coordinates, LocationStatus } from "@/lib/types";
import { reverseGeocode } from "@/lib/geocode";
import { buildWhatsAppLink, buildWhatsAppMessage } from "@/lib/whatsapp";

export default function SosFlow() {
  const serviceSectionRef = useRef<HTMLDivElement>(null);

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );
  const [otherDescription, setOtherDescription] = useState("");
  const [bikeModel, setBikeModel] = useState("");
  const [locationStatus, setLocationStatus] = useState<LocationStatus>("idle");
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [area, setArea] = useState("");
  const [showServiceError, setShowServiceError] = useState(false);
  const [showLocationError, setShowLocationError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleGetHelp() {
    document
      .getElementById("service-selection")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleShareLocation() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("error");
      return;
    }

    setLocationStatus("loading");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const nextCoords: Coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setCoords(nextCoords);
        setLocationStatus("success");
        setShowLocationError(false);

        const resolvedArea = await reverseGeocode(
          nextCoords.latitude,
          nextCoords.longitude
        );
        if (resolvedArea) setArea(resolvedArea);
      },
      () => {
        setLocationStatus("error");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  function handleSubmit() {
    const missingService = !selectedServiceId;
    const missingLocation = !coords;

    setShowServiceError(missingService);
    setShowLocationError(missingLocation);

    if (missingService || missingLocation) {
      const target = missingService
        ? "service-selection"
        : "location-section";
      document
        .getElementById(target)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setIsSubmitting(true);

    const serviceLabel =
      SERVICE_OPTIONS.find((service) => service.id === selectedServiceId)
        ?.label ?? "Not specified";

    const finalServiceLabel =
      selectedServiceId === "others" && otherDescription.trim()
        ? `Others — ${otherDescription.trim()}`
        : serviceLabel;

    const message = buildWhatsAppMessage({
      serviceLabel: finalServiceLabel,
      bikeModel,
      coords: coords as Coordinates,
      area,
    });

    const link = buildWhatsAppLink(message);

    window.open(link, "_blank", "noopener,noreferrer");
    window.location.href = "/success";
  }

  return (
    <>
      <div ref={serviceSectionRef}>
        <Hero onGetHelp={handleGetHelp} />
      </div>

      <ServiceSelection
        selectedId={selectedServiceId}
        onSelect={(id) => {
          setSelectedServiceId(id);
          setShowServiceError(false);
        }}
        hasError={showServiceError}
        otherDescription={otherDescription}
        onOtherDescriptionChange={setOtherDescription}
      />

      <BikeModelInput value={bikeModel} onChange={setBikeModel} />

      <LocationSection
        status={locationStatus}
        area={area}
        onShareLocation={handleShareLocation}
        hasError={showLocationError}
      />

      <div className="h-4" />

      <SosButton onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </>
  );
}
