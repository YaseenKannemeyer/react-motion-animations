"use client";
import { motion } from "motion/react";
import Into from "@/components/Into";
import Button from "@/components/Button";
import AnimatedButton from "@/components/AnimatedButton";
import FeaturesList from "@/components/FeaturesList";
import DraggableCard from "@/components/DraggableCard";
import DismissableAlert from "@/components/DismissableAlert";
import StepSwitcher from "@/components/StepSwitcher";
import CollapsibleList from "@/components/CollapsibleList";
import LiveBadge from "@/components/LiveBadge";
import NavBar from "@/components/NavBar";

export default function Home() {
  return (
    <>
      <NavBar />
      <Into />

      <AnimatedButton>Get started</AnimatedButton>

      <FeaturesList />

      <DraggableCard />

      <DismissableAlert />

      <StepSwitcher />

      <CollapsibleList />

      <LiveBadge />
    </>
  );
}
