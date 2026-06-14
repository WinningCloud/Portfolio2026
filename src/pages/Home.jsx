import React from 'react';
import Hero from '../components/Hero';
import LifeInSquares from '../components/LifeInSquares';
import WorkExperience from '../components/WorkExperience';
import Education from '../components/Education';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import BottomNav from '../components/BottomNav';
import DevsiteButton from '../components/DevsiteButton';
import { useNotification } from '../context/NotificationContext';
import useAutoScroll from '../hooks/useAutoScroll';

function Home() {
  useAutoScroll(0.3); // Starts automatically, scrolls slowly
  const { triggerNotification } = useNotification();

  React.useEffect(() => {
    // Wait a bit before showing the achievement
    const timer = setTimeout(() => {
      triggerNotification({
        heading: "Challenge Complete!",
        headingColor: "#FF55FF",
        subtext: "How Did We Get Here?",
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [triggerNotification]);

  return (
    <div className="min-h-screen relative pb-32">
      <main className="max-w-4xl mx-auto px-6 pt-24 space-y-32">
        <section id="home"><Hero /></section>
        <section id="about"><LifeInSquares /></section>
        <section id="experience"><WorkExperience /></section>
        <section id="education"><Education /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="contact"><Contact /></section>
      </main>
      <BottomNav />
      <DevsiteButton />
    </div>
  );
}

export default Home;
