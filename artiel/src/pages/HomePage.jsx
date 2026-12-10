import { useEffect } from "react";
import Header from "../components/Header.jsx";
import Intro from "../components/Intro.jsx";
import ProfilePicture from "../components/ProfilePicture.jsx";
import Works from "../components/Works.jsx";

export default function HomePage() {
  useEffect(() => {
    document.title = "Soraya | UX/UI Designer & Front End"; 
  }, []);

  return (
    <>
      <Header />
      <Intro />
      <ProfilePicture />
      <Works />
    </>
  );
}