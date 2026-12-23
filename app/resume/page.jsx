"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { education, experience, skills } from "@/lib/utils"
import { motion } from 'framer-motion'

const Resume = () => {
  return (
      <motion.div
        initial={{opacity: 0}}  
        animate={{opacity: 1, transition: {delay: 2.4, duration: 0.4, ease: "easeIn"}}}
        className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
      >
        <div className="container mx-auto">
          <Tabs defaultValue="education" className="flex flex-col xl:flex-row gap-[60px]">
            <TabsList className='flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6'>
              <TabsTrigger value='education'>Education</TabsTrigger>
              <TabsTrigger value='experience'>Experience</TabsTrigger>
              <TabsTrigger value='skills'>Skills</TabsTrigger>
              <TabsTrigger value='about'>About Me</TabsTrigger>
            </TabsList>

            <div className="min-h-[70vh] w-full">
              <TabsContent value='about' className='w-full text-center xl:text-left'>
                <div className="flex flex-col gap-[30px]">
                  <h3 className="text-4xl font-bold">About me</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 font-semibold">A brief introduction of who I am.</p>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify">
                    I am Sarah Igwe-Benson, a Full Stack Software Developer with a growing focus on Artificial Intelligence and Machine Learning. I am passionate about leveraging technology, creativity, and problem-solving to build practical solutions and meaningful digital experiences. <br/> <br/>My technical experience spans front-end and back-end development, using technologies such as React, Next.js, TypeScript, and Node.js to build responsive websites and functional applications. I have also been expanding my expertise in AI and Machine Learning through hands-on projects involving predictive modelling, data analysis, and intelligent applications, including Credit Risk Prediction and EmoTrackR. <br/> <br/>Beyond software development, I bring experience in business operations and management, media production, and writing. My background in operations has strengthened my organisational, coordination, and problem-solving abilities, while my experience with live production systems such as OBS Studio and ATEM Mini Pro has developed my technical and creative skills. My writing experience has also strengthened my ability to communicate ideas clearly and effectively. <br/> <br/>I enjoy working across different disciplines, continuously learning, and exploring how technology can address real-world challenges. My goal is to keep growing as a technology professional while bringing a versatile perspective to the projects and teams I work with.<br/> <br/><bold>Let's create something meaningful together.</bold>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value='education' className='w-full'>
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                    <h3 className="text-4xl font-bold">{education.title}</h3>
                    <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.description}</p>
                    <ScrollArea className='h-[400px]'>
                      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                        {education.items.map((item, index) => {
                          return <li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex  flex-col justify-center items-center lg:items-start gap-1">
                            <span className="text-accent">{item.duration}</span>
                            <h3 className="text-xl max-w-[260px] min-h-[68px] text-center lg:text-left">{item.course}</h3>
                            <div className="flex items-center gap-3">
                              <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                              <p className="text-white/60">{item.institution}</p>
                            </div>
                          </li>
                        })}
                      </ul>
                    </ScrollArea>
                </div>
              </TabsContent>
              
              <TabsContent value='experience' className='w-full'>
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{experience.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.description}</p>
                  <ScrollArea className='h-[400px]'>
                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                      {experience.items.map((item, index) => {
                        return <li key={index} className="bg-[#232329] h-[auto] py-6 px-10 rounded-xl flex  flex-col justify-center items-center lg:items-start gap-1">
                          <span className="text-accent">{item.duration}</span>
                          <h3 className="text-xl max-w-[260px] min-h-[68px] text-center lg:text-left">{item.position}</h3>
                          <p className="text-center lg:text-left">{item.description}</p>
                          <div className="flex items-center gap-3">
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/60">{item.company}</p>
                          </div>
                        </li>
                      })}
                    </ul>
                  </ScrollArea>
                </div>
              </TabsContent>

              <TabsContent value='skills' className='w-full h-full'>
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-wp[600px] text-white/60 mx-auto xl:mx-0">{skills.description}</p>
                </div>
                
                <ScrollArea className='h-[400px]'>
                  <h4 className="text-2xl font-bold my-[1em]">Hard Skills</h4>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                    {skills.skillList.map((skill, index) => {
                      return <li key={index}>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group" >
                              <div className="text-6xl group-hover:text-accent transition-all duration-300">    {skill.icon}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="capitalize">{skill.name}</p>
                            </TooltipContent>
                          </Tooltip>  
                        </TooltipProvider>  
                      </li>
                    })}
                  </ul>

                  <h4 className="text-2xl font-bold my-[1em]">Soft Skills</h4>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                    {skills.softSkillList.map((skill, index) => {
                      return <li key={index}>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group" >
                              <div className="text-6xl group-hover:text-accent transition-all duration-300">    {skill.icon}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="capitalize">{skill.name}</p>
                            </TooltipContent>
                          </Tooltip>  
                        </TooltipProvider>  
                      </li>
                    })}
                  </ul>
                </ScrollArea>
              </TabsContent>

            </div>
          </Tabs>
        </div>
      </motion.div>
  );
};
export default Resume