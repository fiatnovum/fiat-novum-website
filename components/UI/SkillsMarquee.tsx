"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useAnimationFrame, animate } from 'framer-motion';
import UiButton from "@/components/UI/UiButton";
import Icon from "@/components/UI/Icon";
import { Skill } from "@/types/skills";
import styles from "./SkillsMarquee.module.css";

interface SkillsMarqueeProps {
  skills: Skill[];
  speed?: number; // constant scroll speed in pixels per second
}

export default function SkillsMarquee({ skills, speed = 100 }: SkillsMarqueeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfWidthRef = useRef(0);
  const x = useMotionValue(0);
  const speedMultiplier = useMotionValue(1);

  // Duplicate the skills array 4 times to ensure seamless infinite looping on any screen size
  const marqueeItems = React.useMemo(() => {
    if (!skills || skills.length === 0) return [];
    return [...skills, ...skills, ...skills, ...skills];
  }, [skills]);

  // Measure half the rendered track width (2 full copies of skills) so loop speed stays constant in px/s
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateWidth = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(track);

    return () => observer.disconnect();
  }, [marqueeItems]);

  const pixelsPerSecond = speed > 0 ? speed : 50;

  // Continuous frame loop: position integration (dx = speed * dt) eliminates timeline jumps
  useAnimationFrame((_, delta) => {
    const halfWidth = halfWidthRef.current;
    if (marqueeItems.length === 0 || halfWidth <= 0) return;

    const deltaSeconds = Math.min(delta / 1000, 0.1);
    const currentMultiplier = speedMultiplier.get();

    if (currentMultiplier <= 0.0001) return;

    let nextX = x.get() - pixelsPerSecond * currentMultiplier * deltaSeconds;

    // Wrap around seamlessly after scrolling half the track width (2 full copies)
    while (nextX <= -halfWidth) {
      nextX += halfWidth;
    }

    x.set(nextX);
  });

  // Smoothly animate the speed multiplier (1 -> 0 on hover, 0 -> 1 on leave)
  useEffect(() => {
    const targetMultiplier = isHovered ? 0 : 1;

    const controls = animate(speedMultiplier, targetMultiplier, {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1.0], // smooth cubic-bezier curve for natural deceleration & acceleration
    });

    return () => controls.stop();
  }, [isHovered, speedMultiplier]);

  const xTransform = useTransform(x, (val) => `${val}px`);

  if (marqueeItems.length === 0) return null;

  return (
    <div
      className={styles.marqueeContainer}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div ref={trackRef} style={{ x: xTransform }} className={styles.marqueeTrack}>
        {marqueeItems.map((skill, index) => (
          <div key={`${skill.name}-${index}`} className={styles.marqueeItem}>
            <UiButton
              label={skill.name}
              linkTo={skill.link}
              iconStart={true}
              iconSlot={
                <Icon
                  iconName={skill.iconName}
                  size={20}
                  stroke={1.5}
                  color="var(--plasmic-token-basic-black)"
                />
              }
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
