import React from 'react';

import { Box, CssBaseline } from "@mui/material";
import Bottom from "@components/footer";

import NavbarComponent from "../components/navbar";
import ParentBox from "../components/parent_box";

export default function Home() {  
  const COORDINATORS = [
    // {
    //   name: "Aviral Gupta",
    //   imgSrc: "/assets/images/Aviral.jpeg",
    //   InstaID: "./team",
    //   linkedinLink: "https://www.linkedin.com/in/avilol",
    //   githubLink: "https://www.github.com/avi1o1",
    //   position: "Coordinator",
    // },
    {
      name: "Harry Jain",
      imgSrc: "/assets/images/Harry_Jain_Events.jpg",
      InstaID: "https://www.instagram.com/harr_yj_ain",
      linkedinLink: "https://www.linkedin.com/in/harry-jain-3119aa322",
      githubLink: "https://www.github.com/JARVISONFIRE",
      position: "Member",
    },
  ];

  const DESIGN_AND_SOCIAL_MEDIA = [
    {
      name: "Shradha Kedia",
      imgSrc: "/assets/images/shraddah.jpg",
      linkedinLink: "https://www.linkedin.com/in/shradha-kedia-b67906375",
      position: "Team Head",
    },
    {
      name: "Sarthak Sarangi",
      imgSrc: "/assets/images/Sarthak.jpg",
      linkedinLink: "https://www.linkedin.com/in/sarthak-sarangi-34738a420",
      githubLink: "https://www.github.com/sarthaks-hash",
      position: "Member",
    },
    {
      name: "Soham Gupta",
      imgSrc: "/assets/images/SohamGupta.jpg",
      InstaID: "https://www.instagram.com/sohamgp",
      position: "Member",
    },
  ];

  const LOGISTICS = [
    {
      name: "Sahejreet Singh Sethi",
      imgSrc: "/assets/images/sahejreet.jpeg",
      InstaID: "https://www.instagram.com/sahej.sethii",
      linkedinLink: "https://www.linkedin.com/in/sahejreet-singh-5a6821377",
      githubLink: "https://www.github.com/Sahej-sethi",
      position: "Team Head",
    },
    {
      name: "Vasundhara Devanur",
      imgSrc: "/assets/images/VasundharaDevanur.jpg",
      InstaID: "https://www.instagram.com/vasundharad_2009",
      linkedinLink: "https://www.linkedin.com/in/vasundhara-devanur-a07a253b3",
      position: "Member",
    },
  ]
  
  const OUTREACH = [
    {
      name: "Satyarth Gupta",
      imgSrc: "/assets/images/SACC_logo.png",
      InstaID: "https://www.instagram.com/satypatty",
      linkedinLink: "https://www.linkedin.com/in/satyarthgupta07",
      githubLink: "https://www.github.com/SatyarthGupta",
      position: "Team Head",
    },
    {
      name: "Chandralekhya Gopavarapu",
      imgSrc: "/assets/images/SACC_logo.png",
      InstaID: "https://www.instagram.com/gopavarapuramadevi",
      linkedinLink: "https://www.linkedin.com/in/chandralekhya-gopavarapu-18400a372",
      githubLink: "https://www.github.com/chan-dralekhya",
      position: "Member",
    },  
    {
      name: "Harith Yerragolam",
      imgSrc: "/assets/images/HarithY.png",
      InstaID: "https://www.instagram.com/disturbed_harshness",
      linkedinLink: "https://www.linkedin.com/in/harith-yerragolam",
      githubLink: "https://www.github.com/Harith-Y",
      position: "Member",
    },
  ];

  const TECH = [
    {
      name: "Avik Majumder",
      imgSrc: "/assets/images/avik.jpg",
      InstaID: "https://www.instagram.com/avikmjd",
      linkedinLink: "https://www.linkedin.com/in/avik-majumder-b2a235383",
      githubLink: "https://www.github.com/avikmjd2",
      position: "Team Head",
    },
    {
      name: "Abdullah Rahmani",
      imgSrc: "/assets/images/rahmani.jpg",
      linkedinLink: "https://www.linkedin.com/in/abdullah-rahmani-75b3a0373",
      githubLink: "https://www.github.com/ARahmani1870",
      position: "Member",
    },
    {
      name: "Rushil Sharma",
      imgSrc: "/assets/images/rushilSharma.jpeg",
      linkedinLink: "https://www.linkedin.com/in/rushil-sharma-b3107a361",
      githubLink: "https://www.github.com/Rushil-Sharma",
      position: "Member",
    },
  ];

  return (
    <section>
      <NavbarComponent isSticky={true} />

      <Box className="backdrop">
        <div className="title-container">
          <div className="title-content">
            <h1 className="title">Meet the Team!</h1>
            <p className="subtitle">The People Behind the Scenes</p>
          </div>
        </div>

        <ParentBox title="Coordinator" members={COORDINATORS} />
        <ParentBox title="Tech Team" members={TECH} />
        <ParentBox title="Design and Social Media Team" members={DESIGN_AND_SOCIAL_MEDIA} />
        <ParentBox title="Logistics Team" members={LOGISTICS} />
        <ParentBox title="Outreach Team" members={OUTREACH} />
      </Box>

      <div>
        <Bottom />
      </div>
    </section>
  );
}
