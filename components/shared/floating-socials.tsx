// "use client";

// import { motion } from "framer-motion";
// import { socialLinks } from "@/data/social";
// import { getIconComponent } from "@/lib/icons";

// const floatingSocials = socialLinks.filter((s) => s.id !== "phone");

// export function FloatingSocials() {
//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 20 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ delay: 1, duration: 0.5 }}
//       className="fixed top-1/2 right-4 z-50 hidden -translate-y-1/2 flex-col gap-4 lg:flex"
//     >
//       {floatingSocials.map((social, index) => (
//         <motion.a
//           key={social.id}
//           href={social.url}
//           target="_blank"
//           rel="noopener noreferrer"
//           whileHover={{ scale: 1.1, x: -5 }}
//           whileTap={{ scale: 0.95 }}
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 1.2 + index * 0.1 }}
//           className="rounded-full border bg-background p-3 shadow-lg transition-all hover:text-primary hover:shadow-xl"
//           aria-label={social.name}
//         >
//           {getIconComponent(social.icon)}
//         </motion.a>
//       ))}

//       {/* Decorative line */}
//       <motion.div
//         initial={{ scaleY: 0 }}
//         animate={{ scaleY: 1 }}
//         transition={{ delay: 1.5, duration: 0.5 }}
//         className="mx-auto mt-4 h-20 w-px bg-border"
//         style={{ originY: 0 }}
//       />
//     </motion.div>
//   );
// }


"use client";

import Link from "next/link";
import { EggFried } from "lucide-react";

// Custom SVG Imports
import GithubIcon from "@/public/svg/GithubIcon";
import InstagramIcon from "@/public/svg/InstagramIcon";
import LinkedInIcon from "@/public/svg/LinkedInIcon";
import MediumIcon from "@/public/svg/MediumIcon";
import TwitterIcon from "@/public/svg/TwitterIcon";
import YoutubeIcon from "@/public/svg/YoutubeIcon";
import FacebookIcon from "@/public/svg/FacebookIcon";

export default function FloatingSocials() {
  return (
    <div className="relative">
      {/* Container positioned at the bottom right */}
      <div className="fixed group -right-4 hover:right-8 md:right-8 bottom-14 md:bottom-32 z-40 transition-all duration-500">
        
        {/* The Social Links - Hidden by default, shown on group hover */}
        <div className="hidden group-hover:block transition-all duration-500">
          <Link 
            href="https://github.com/ogeetech" 
            target="_blank" 
            className="absolute p-1 bg-[#d9edf9] rounded-full -top-5 left-3 z-50 hover:scale-110 transition-transform"
          >
            <GithubIcon color="black" />
          </Link>

          <Link 
            href="www.linkedin.com/in/wada-gift-b62967164" 
            target="_blank" 
            className="absolute p-1 bg-[#d9edf9] rounded-full -top-5 right-4 z-50 hover:scale-110 transition-transform"
          >
            <LinkedInIcon color="black"/>
          </Link>

          <Link 
            href="https://x.com/Ogee_tech" 
            target="_blank" 
            className="absolute p-1 bg-[#d9edf9] rounded-full top-14 -left-8 z-50 hover:scale-110 transition-transform"
          >
            <TwitterIcon color="black" />
          </Link>

          <Link 
            href="https://www.instagram.com/wadagift/" 
            target="_blank" 
            className="absolute p-1 bg-[#d9edf9] rounded-full top-14 -right-8 z-50 hover:scale-110 transition-transform"
          >
            <InstagramIcon color="black" />
          </Link>

          <Link 
            href="https://medium.com/@wgift41" 
            target="_blank" 
            className="absolute p-1 bg-[#d9edf9] rounded-full top-[130px] left-3 z-50 hover:scale-110 transition-transform"
          >
            <MediumIcon color="black" />
          </Link>

          <Link 
            href="https://www.facebook.com/wada.Gift" 
            target="_blank" 
            className="absolute p-1 bg-[#d9edf9] rounded-full top-[130px] right-4 z-50 hover:scale-110 transition-transform"
          >
            <FacebookIcon color="black" />
          </Link>
        </div>

        {/* The Central "Orb" Button */}
        <div className="md:border group-hover:border border-[#d9edf9] cursor-pointer py-2 px-10 group-hover:py-10 rounded-full group-hover:rotate-90 transition-all duration-500 group-hover:scale-125 bg-background/80 backdrop-blur-sm">
          <div className="rounded-full border border-[#d9edf9] p-2 hover:animate-spin">
            <div className="bg-black p-2 rounded-full border text-[#d9edf9] border-[#d9edf9]">
              <EggFried size={24} />
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}