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

export const projects: Project [] = [ 
  {
    id: 1,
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
  {
    id: 2,
    title: "Found-it Web page",
    category: "Assisting page",
    description: " A page that helps in finding lost item in order to get a reward",
    tech: ["React", "Typescript", "tailwindcss", "Vite"],
    demo: "https://my-work-inky-mu.vercel.app/",
    github: "https://github.com/frankkator/my-work",
    color: "green and milkly color",
    thumbnail: "https://res.cloudinary.com/wapbiprz/image/upload/v1795990260/found-it_-_Google_Chrome_29_11_2026_21_49_43_vwzttb.png", 
  },
  {
    id: 3,
    title: "Nacos landing page",
    category: "Competition web student org page",
    description: "an interactive web page meant connect students in a faculty and there respective departments.",
    tech: ["Next.js", "tailwindcss", "typescript",],
    demo: "https://web-three-azure-38.vercel.app/",
    github: "https://github.com/Paul9-0/Web",
    color: "white and blue",
    thumbnail: "https://res.cloudinary.com/wapbiprz/image/upload/v1796351924/NACOS_Nile___Computing_Students_Community_-_Google_Chrome_04_12_2026_03_33_04_lzktkh.png",
  },
];

