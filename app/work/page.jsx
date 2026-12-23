"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"

import { BsArrowUpRight, BsGithub } from "react-icons/bs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Image from "next/image"
import WorkSliderBtns from "@/components/WorkSliderBtns"
import { projects } from "@/lib/utils"

const categories = [
  { label: "All Projects", value: "all" },
  { label: "WordPress", value: "wordpress" },
  { label: "Frontend", value: "frontend" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "AI & Machine Learning", value: "ai-ml" },
]

const categoryLabels = {
  "ai-ml": "AI & Machine Learning",
  fullstack: "Full-Stack Development",
  wordpress: "WordPress Development",
  frontend: "Frontend Development",
}

const Work = () => {
  const [activeCategory, setActiveCategory] = useState("all")
  const [activeIndex, setActiveIndex] = useState(0)

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  const project = filteredProjects[activeIndex] || filteredProjects[0]

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setActiveIndex(0)
  }

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.activeIndex)
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: {
          delay: 0.3,
          duration: 0.4,
          ease: "easeIn"
        }
      }}
      className="min-h-[80vh] h-full flex flex-col py-12 xl:px-0"
    >
      <div className="container mx-auto">

        {/* SECTION HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Projects
          </h1>

          <p className="text-white/60 max-w-2xl">
            A collection of projects showcasing my experience in
            web development, software engineering, and machine learning.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => handleCategoryChange(category.value)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.value
                  ? "bg-accent text-black"
                  : "bg-white/5 text-white hover:bg-white/10"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* PROJECT CONTENT */}
        {project && (
          <div className="flex flex-col xl:flex-row xl:gap-[30px]">

            {/* PROJECT DETAILS */}
            <div className="w-full xl:w-[50%] flex flex-col order-2 xl:order-none">

              <div className="flex flex-col gap-6">

                {/* PROJECT NUMBER */}
                <div className="text-7xl md:text-8xl leading-none font-extrabold text-transparent text-outline">
                  {project.num}
                </div>

                {/* PROJECT CATEGORY */}
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold leading-tight text-white">
                    {categoryLabels[project.category]}
                  </h2>

                  <p className="text-white text-2xl md:text-[28px] font-semibold py-5">
                    {project.title}
                  </p>

                  {/* PROJECT DESCRIPTION */}
                  <ul className="space-y-3">
                    {project.description.map((desc, index) => (
                      <li
                        key={index}
                        className="text-white/60 list-disc ml-5 leading-relaxed"
                      >
                        {desc}
                      </li>
                    ))}
                  </ul>

                  {/* TECHNOLOGIES */}
                  <div className="flex flex-wrap gap-2 mt-8">
                    {project.stack.map((item, index) => (
                      <span
                        key={index}
                        className="text-xs md:text-sm text-accent bg-white/5 px-3 py-2 rounded-md"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DIVIDER */}
                <div className="border border-white/20"></div>

                {/* PROJECT LINKS */}
                <TooltipProvider delayDuration={100}>
                  <div className="flex items-center gap-4">

                    {project.live && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View live project"
                            className="w-[60px] h-[60px] rounded-full bg-white/5 flex justify-center items-center group hover:bg-accent transition-all"
                          >
                            <BsArrowUpRight className="text-white text-2xl group-hover:text-black" />
                          </a>
                        </TooltipTrigger>

                        <TooltipContent>
                          <p>Live project</p>
                        </TooltipContent>
                      </Tooltip>
                    )}

                    {project.github && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View GitHub repository"
                            className="w-[60px] h-[60px] rounded-full bg-white/5 flex justify-center items-center group hover:bg-accent transition-all"
                          >
                            <BsGithub className="text-white text-2xl group-hover:text-black" />
                          </a>
                        </TooltipTrigger>

                        <TooltipContent>
                          <p>GitHub repository</p>
                        </TooltipContent>
                      </Tooltip>
                    )}

                  </div>
                </TooltipProvider>

              </div>
            </div>

            {/* PROJECT IMAGE SLIDER */}
            <div className="w-full xl:w-[50%] flex self-center h-full mt-10 xl:mt-0">

              <Swiper
                key={activeCategory}
                spaceBetween={30}
                slidesPerView={1}
                className="w-full h-[350px] md:h-[450px] xl:h-[500px] mb-12"
                onSlideChange={handleSlideChange}
              >

                {filteredProjects.map((project, index) => (
                  <SwiperSlide key={project.title} className="w-full h-full">

                    <div className="h-full relative group flex justify-center items-center bg-transparent overflow-hidden rounded-lg">

                      <div className="absolute inset-0 bg-black/10 z-10"></div>

                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          width={800}
                          height={600}
                          className="object-cover w-full h-full rounded-lg"
                          alt={`${project.title} project screenshot`}
                          priority={index === 0}
                        />
                      </div>

                    </div>

                  </SwiperSlide>
                ))}

                {filteredProjects.length > 1 && (
                  <WorkSliderBtns
                    containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                    btnStyles="bg-black hover:bg-accent-hover text-white text-[22px] w-[44px] h-[44px] flex justify-center items-center rounded-[50%] transition-all"
                  />
                )}

              </Swiper>

            </div>

          </div>
        )}

      </div>
    </motion.section>
  )
}

export default Work