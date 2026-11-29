export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  demo?: string;
  github?: string;
  color: string;
  thumbnail: string;
}

export const Projects: project [] = [ 
  {
    id: "",
    title: "NigComSat Accelerator Apply Page",
    category: "Event Page",
    description:
      "Dedicated application portal for the NIGCOMSAT Accelerator program.",
    tech: ["React", "JavaScript", "Vite"],
    demo: "https://nigcomsat-accelerator.vercel.app/apply",
    github: "https://github.com/JosephOzomata/NIGCOMSAT-Accelerator",
    color: "Blue and black",
    thumbnail: "https://res.cloudinary.com/wapbiprz/image/upload/v1787837158/nigcomsat-accelerator_-_Google_Chrome_27_08_2026_14_16_26_bdbezi.png", // Replace with a Cloudinary image URL (a webpage URL won't render inside an <img> tag)
  },
  ];

